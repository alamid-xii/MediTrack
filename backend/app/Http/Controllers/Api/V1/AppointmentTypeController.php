<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\AppointmentType;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class AppointmentTypeController extends Controller
{
    use ApiResponses;

    public function index(Request $request)
    {
        try {
            $query = AppointmentType::orderBy('name');

            if ($request->boolean('active_only')) {
                $query->where('is_active', true);
            }

            $types = $query->get();

            return $this->ok('Appointment types retrieved', ['appointment_types' => $types]);
        } catch (\Exception $e) {
            Log::error('Failed to list appointment types: '.$e->getMessage());
            return $this->error('Failed to list appointment types', 500);
        }
    }

    public function store(Request $request)
    {
        $data = $request->only(['name', 'estimated_minutes', 'description', 'is_active']);

        $validator = Validator::make($data, [
            'name' => 'required|string|max:191',
            'estimated_minutes' => 'required|integer|min:5',
            'description' => 'nullable|string|max:255',
            'is_active' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return $this->error('Invalid input', 422, $validator->errors()->toArray());
        }

        try {
            $type = AppointmentType::create([
                'name' => $data['name'],
                'estimated_minutes' => $data['estimated_minutes'],
                'description' => $data['description'] ?? null,
                'is_active' => $data['is_active'] ?? true,
            ]);

            return $this->ok('Appointment type created', ['appointment_type' => $type]);
        } catch (\Exception $e) {
            Log::error('Failed to create appointment type: '.$e->getMessage());
            return $this->error('Failed to create appointment type', 500);
        }
    }

    public function update(Request $request, $id)
    {
        $data = $request->only(['name', 'estimated_minutes', 'description', 'is_active']);

        $validator = Validator::make($data, [
            'name' => 'sometimes|required|string|max:191',
            'estimated_minutes' => 'sometimes|required|integer|min:5',
            'description' => 'nullable|string|max:255',
            'is_active' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return $this->error('Invalid input', 422, $validator->errors()->toArray());
        }

        try {
            $type = AppointmentType::findOrFail($id);
            $type->fill($data);
            $type->save();

            return $this->ok('Appointment type updated', ['appointment_type' => $type]);
        } catch (\Exception $e) {
            Log::error('Failed to update appointment type: '.$e->getMessage());
            return $this->error('Failed to update appointment type', 500);
        }
    }

    public function destroy($id)
    {
        try {
            $type = AppointmentType::findOrFail($id);
            $type->delete();

            return $this->ok('Appointment type removed');
        } catch (\Exception $e) {
            Log::error('Failed to delete appointment type: '.$e->getMessage());
            return $this->error('Failed to delete appointment type', 500);
        }
    }
}
