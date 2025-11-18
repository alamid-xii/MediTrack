<?php
// app/Http/Requests/StoreAppointmentRequest.php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Carbon\Carbon;

class StoreAppointmentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Authorization handled by policy
    }

    public function rules(): array
    {
        return [
            'patient_id' => 'required_if:user_role,admin|exists:patients,id',
            'clinician_id' => 'required|exists:users,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'start_time' => 'required|date|after:now',
            'end_time' => 'required|date|after:start_time',
            'type' => 'required|in:checkup,consultation,emergency,follow_up,vaccination,other',
            'location' => 'nullable|string|max:255',
            'notes' => 'nullable|string|max:1000',
        ];
    }

    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            if ($this->start_time && $this->end_time) {
                $start = Carbon::parse($this->start_time);
                $end = Carbon::parse($this->end_time);
                
                // Check if appointment is at least 15 minutes
                if ($end->diffInMinutes($start) < 15) {
                    $validator->errors()->add(
                        'end_time', 
                        'Appointment must be at least 15 minutes long.'
                    );
                }
                
                // Check if appointment is within working hours (8 AM - 6 PM)
                if ($start->hour < 8 || $end->hour > 18) {
                    $validator->errors()->add(
                        'start_time', 
                        'Appointments must be scheduled between 8:00 AM and 6:00 PM.'
                    );
                }
            }
        });
    }

    public function messages(): array
    {
        return [
            'start_time.after' => 'Appointment must be scheduled for a future time.',
            'end_time.after' => 'End time must be after start time.',
        ];
    }
}