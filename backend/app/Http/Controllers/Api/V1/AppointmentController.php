<?php
// app/Http/Controllers/Api/V1/AppointmentController.php
namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Http\Requests\StoreAppointmentRequest;
use App\Http\Requests\UpdateAppointmentRequest;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

class AppointmentController extends Controller
{
    use AuthorizesRequests;
    public function __construct()
    {
        $this->authorizeResource(Appointment::class, 'appointment');
    }

    public function index(Request $request)
    {
        $query = Appointment::with(['patient.user', 'clinician']);

        // Apply filters based on user role
        if ($request->user()->isPatient()) {
            $query->where('patient_id', $request->user()->patient->id);
        } elseif ($request->user()->isClinician() && !$request->user()->isAdmin()) {
            $query->where('clinician_id', $request->user()->id);
        }

        // Date range filter
        if ($request->has('start_date') && $request->has('end_date')) {
            $query->whereBetween('start_time', [
                Carbon::parse($request->start_date),
                Carbon::parse($request->end_date)
            ]);
        }

        // Status filter
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Type filter
        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        $appointments = $query->latest()->paginate($request->get('per_page', 15));

        return response()->json($appointments);
    }

    public function store(StoreAppointmentRequest $request)
    {
        return DB::transaction(function () use ($request) {
            $validated = $request->validated();

            // Set patient_id for patient users
            if ($request->user()->isPatient()) {
                $validated['patient_id'] = $request->user()->patient->id;
            }

            // Check for scheduling conflicts
            if ($this->hasSchedulingConflict($validated)) {
                return response()->json([
                    'message' => 'Scheduling conflict detected. Please choose a different time.'
                ], Response::HTTP_CONFLICT);
            }

            $appointment = Appointment::create($validated);

            // Audit log
            activity()
                ->causedBy($request->user())
                ->performedOn($appointment)
                ->withProperties(['ip' => $request->ip()])
                ->log('appointment_created');

            // Send notification (queued)
            // event(new AppointmentCreated($appointment));

            return response()->json($appointment->load(['patient.user', 'clinician']), Response::HTTP_CREATED);
        });
    }

    public function show(Appointment $appointment)
    {
        return response()->json($appointment->load(['patient.user', 'clinician']));
    }

    public function update(UpdateAppointmentRequest $request, Appointment $appointment)
    {
        $validated = $request->validated();

        // Check for scheduling conflicts (excluding current appointment)
        if (isset($validated['start_time']) || isset($validated['end_time'])) {
            $startTime = $validated['start_time'] ?? $appointment->start_time;
            $endTime = $validated['end_time'] ?? $appointment->end_time;
            $clinicianId = $validated['clinician_id'] ?? $appointment->clinician_id;

            if ($this->hasSchedulingConflict([
                'start_time' => $startTime,
                'end_time' => $endTime,
                'clinician_id' => $clinicianId
            ], $appointment->id)) {
                return response()->json([
                    'message' => 'Scheduling conflict detected. Please choose a different time.'
                ], Response::HTTP_CONFLICT);
            }
        }

        $appointment->update($validated);

        // Audit log
        activity()
            ->causedBy($request->user())
            ->performedOn($appointment)
            ->withProperties(['ip' => $request->ip()])
            ->log('appointment_updated');

        return response()->json($appointment->load(['patient.user', 'clinician']));
    }

    public function destroy(Appointment $appointment)
    {
        DB::transaction(function () use ($appointment) {
            // Audit log before deletion
            activity()
                ->causedBy(request()->user())
                ->performedOn($appointment)
                ->withProperties(['ip' => request()->ip()])
                ->log('appointment_deleted');

            $appointment->delete();
        });

        return response()->json(null, Response::HTTP_NO_CONTENT);
    }

    public function calendar(Request $request)
    {
        $this->authorize('viewCalendar', Appointment::class);

        $request->validate([
            'start' => 'required|date',
            'end' => 'required|date',
            'clinician_id' => 'sometimes|exists:users,id',
        ]);

        $query = Appointment::with(['patient.user', 'clinician'])
            ->whereBetween('start_time', [
                Carbon::parse($request->start),
                Carbon::parse($request->end)
            ]);

        // Filter by clinician if specified
        if ($request->has('clinician_id')) {
            $query->where('clinician_id', $request->clinician_id);
        }

        // Apply role-based filters
        if ($request->user()->isPatient()) {
            $query->where('patient_id', $request->user()->patient->id);
        } elseif ($request->user()->isClinician() && !$request->user()->isAdmin()) {
            $query->where('clinician_id', $request->user()->id);
        }

        $appointments = $query->get();

        $calendarEvents = $appointments->map(function ($appointment) {
            return [
                'id' => $appointment->id,
                'title' => $appointment->title,
                'start' => $appointment->start_time->toISOString(),
                'end' => $appointment->end_time->toISOString(),
                'status' => $appointment->status,
                'type' => $appointment->type,
                'patient' => $appointment->patient->user->name,
                'clinician' => $appointment->clinician->name,
                'backgroundColor' => $this->getStatusColor($appointment->status),
                'borderColor' => $this->getStatusColor($appointment->status),
                'extendedProps' => [
                    'description' => $appointment->description,
                    'location' => $appointment->location,
                ]
            ];
        });

        return response()->json($calendarEvents);
    }

    public function cancel(Request $request, Appointment $appointment)
    {
        $this->authorize('cancel', $appointment);

        $request->validate([
            'cancellation_reason' => 'required|string|max:500',
        ]);

        $appointment->update([
            'status' => 'cancelled',
            'cancellation_reason' => $request->cancellation_reason,
        ]);

        // Audit log
        activity()
            ->causedBy($request->user())
            ->performedOn($appointment)
            ->withProperties([
                'ip' => $request->ip(),
                'reason' => $request->cancellation_reason
            ])
            ->log('appointment_cancelled');

        // Send cancellation notification (queued)
        // event(new AppointmentCancelled($appointment));

        return response()->json($appointment->load(['patient.user', 'clinician']));
    }

    public function confirm(Request $request, Appointment $appointment)
    {
        $this->authorize('confirm', $appointment);

        $appointment->update([
            'status' => 'confirmed',
        ]);

        // Audit log
        activity()
            ->causedBy($request->user())
            ->performedOn($appointment)
            ->withProperties(['ip' => $request->ip()])
            ->log('appointment_confirmed');

        return response()->json($appointment->load(['patient.user', 'clinician']));
    }

    /**
     * Check for scheduling conflicts
     */
    private function hasSchedulingConflict(array $data, $ignoreId = null): bool
    {
        return Appointment::where('clinician_id', $data['clinician_id'])
            ->where('id', '!=', $ignoreId)
            ->where(function ($query) use ($data) {
                $query->whereBetween('start_time', [$data['start_time'], $data['end_time']])
                    ->orWhereBetween('end_time', [$data['start_time'], $data['end_time']])
                    ->orWhere(function ($q) use ($data) {
                        $q->where('start_time', '<=', $data['start_time'])
                            ->where('end_time', '>=', $data['end_time']);
                    });
            })
            ->whereIn('status', ['scheduled', 'confirmed'])
            ->exists();
    }

    /**
     * Get color for appointment status
     */
    private function getStatusColor($status): string
    {
        return match($status) {
            'scheduled' => '#3B82F6', // blue
            'confirmed' => '#10B981', // green
            'in_progress' => '#F59E0B', // amber
            'completed' => '#6B7280', // gray
            'cancelled' => '#EF4444', // red
            'no_show' => '#8B5CF6', // purple
            default => '#6B7280',
        };
    }
}