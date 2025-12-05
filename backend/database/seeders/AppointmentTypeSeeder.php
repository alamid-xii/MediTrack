<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\AppointmentType;

class AppointmentTypeSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            [
                'name' => 'General Consultation',
                'description' => 'Standard medical consultation for general health concerns',
                'estimated_minutes' => 30,
                'is_active' => true,
            ],
            [
                'name' => 'Dental Checkup',
                'description' => 'Routine dental examination and cleaning',
                'estimated_minutes' => 20,
                'is_active' => true,
            ],
            [
                'name' => 'Physical Examination',
                'description' => 'Comprehensive physical health assessment',
                'estimated_minutes' => 45,
                'is_active' => true,
            ],
            [
                'name' => 'Follow-up Visit',
                'description' => 'Follow-up appointment for ongoing treatment',
                'estimated_minutes' => 15,
                'is_active' => true,
            ],
            [
                'name' => 'Medical Certificate',
                'description' => 'Consultation for medical certificate issuance',
                'estimated_minutes' => 15,
                'is_active' => true,
            ],
            [
                'name' => 'Vaccination',
                'description' => 'Immunization and vaccination services',
                'estimated_minutes' => 20,
                'is_active' => true,
            ],
        ];

        foreach ($types as $type) {
            AppointmentType::firstOrCreate(
                ['name' => $type['name']],
                $type
            );
        }

        $this->command->info('Appointment types seeded successfully!');
    }
}
