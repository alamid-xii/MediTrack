<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create Roles
        $adminRole = Role::create(['name' => 'admin']);
        $clinicianRole = Role::create(['name' => 'clinician']);
        $patientRole = Role::create(['name' => 'patient']);

        // Create Admin User
        $admin = User::create([
            'name' => 'System Admin',
            'email' => 'admin@msu.edu.ph',
            'password' => bcrypt('admin123'),
            'email_verified_at' => now(),
        ]);
        $admin->assignRole('admin');

        // Create Sample Clinician
        $clinician = User::create([
            'name' => 'Dr. Maria Santos',
            'email' => 'nurse@msu.edu.ph',
            'password' => bcrypt('nurse123'),
            'email_verified_at' => now(),
        ]);
        $clinician->assignRole('clinician');

        $this->command->info('Default roles and users created!');
        $this->command->info('Admin: admin@msu.edu.ph / admin123');
        $this->command->info('Clinician: nurse@msu.edu.ph / nurse123');
    }
}