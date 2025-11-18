<?php
namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponses;
use App\Models\User;
use App\Models\Patient;
use App\Http\Requests\LoginUserRequest;
use App\Http\Requests\RegisterUserRequest;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rules;
use Illuminate\Support\Facades\DB;
use Illuminate\Auth\Events\Registered;

class AuthController extends Controller 
{
    use ApiResponses;

    public function register(RegisterUserRequest $request) 
{
    try {
        $validated = $request->validated();

        $user = DB::transaction(function () use ($validated) {
            $user = User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
                'phone' => $validated['phone'],
                'date_of_birth' => $validated['date_of_birth'],
                'address' => $validated['address'],
            ]);

            $user->assignRole('patient');

            $user->patient()->create([
                'student_number' => $validated['student_number'],
                'date_of_birth' => $validated['date_of_birth'],
                'phone' => $validated['phone'],
                'address' => $validated['address'],
                'emergency_contact' => $validated['emergency_contact'], // JSON field
                'allergies' => null,
                'medical_notes' => null,
                'blood_type' => null,
                'insurance_provider' => null,
                'insurance_number' => null,
                'is_active' => true,
            ]);

            //event(new Registered($user));

            return $user;
        });

        // Login the user after registration
        Auth::login($user);

        return $this->ok(
            'Registration successful. Please check your email for verification.',
            [
                'user' => $user->load(['patient', 'roles'])
            ]
        );

    } catch (\Exception $e) {
        return $this->error('Registration failed: ' . $e->getMessage(), 500);
    }
}
    // public function register(RegisterUserRequest $request) 
    // {
    //     try {
    //         $validated = $request->validated();

    //         $user = DB::transaction(function () use ($validated) {
    //             $user = User::create([
    //                 'name' => $validated['name'],
    //                 'email' => $validated['email'],
    //                 'password' => Hash::make($validated['password']),
    //                 'phone' => $validated['phone'],
    //                 'date_of_birth' => $validated['date_of_birth'],
    //                 'address' => $validated['address'],
    //             ]);

    //             $user->assignRole('patient');

    //             $user->patient()->create([
    //                 'student_number' => $validated['student_number'],
    //                 'date_of_birth' => $validated['date_of_birth'],
    //                 'phone' => $validated['phone'],
    //                 'address' => $validated['address'],
    //                 'emergency_contact_name' => $validated['emergency_contact']['name'],
    //                 'emergency_contact_relationship' => $validated['emergency_contact']['relationship'],
    //                 'emergency_contact_phone' => $validated['emergency_contact']['phone'],
    //             ]);

    //             event(new Registered($user));

    //             return $user;
    //         });

    //         // Login the user after registration
    //         Auth::login($user);

    //         return $this->ok(
    //             'Registration successful. Please check your email for verification.',
    //             [
    //                 'user' => $user->load(['patient', 'roles'])
    //             ]
    //         );

    //     } catch (\Exception $e) {
    //         return $this->error('Registration failed: ' . $e->getMessage(), 500);
    //     }
    // }

public function login(LoginUserRequest $request) 
{
    $request->validated($request->all());
    
    if (!Auth::attempt($request->only('email', 'password'))) {
        return $this->error('Invalid credentials', 401);
    }

    $user = Auth::user();

    // Create session
    $request->session()->regenerate();

    // Get the user's role
    $role = $user->roles()->first()->name;

    return $this->ok('Authenticated', [
        'user' => [
            'id' => $user->id, 
            'name' => $user->name, 
            'email' => $user->email,
            'role' => $role // Add the role here
        ]
    ]);
}

    public function logout(Request $request) 
{
    Auth::guard('web')->logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return $this->ok('Logged out successfully');
}

    public function user(Request $request) 
    {
        try {
            $user = Auth::user();
            
            if (!$user) {
                return $this->error('User not authenticated', 401);
            }
            
            $user->load(['patient', 'roles.permissions']);
            
            return $this->ok('User data retrieved successfully', $user);

        } catch (\Exception $e) {
            return $this->error('Failed to retrieve user data: ' . $e->getMessage(), 500);
        }
    }

    public function forgotPassword(Request $request)
    {
        try {
            $request->validate(['email' => 'required|email']);

            // Here you would typically integrate with your password reset service
            return $this->ok('Password reset link sent to your email');

        } catch (\Illuminate\Validation\ValidationException $e) {
            return $this->error('Validation failed', 422);
        } catch (\Exception $e) {
            return $this->error('Failed to send reset link: ' . $e->getMessage(), 500);
        }
    }

    public function resetPassword(Request $request)
    {
        try {
            $request->validate([
                'token' => 'required',
                'email' => 'required|email',
                'password' => ['required', 'confirmed', Rules\Password::defaults()],
            ]);

            // Here you would typically handle password reset logic
            return $this->ok('Password reset successfully');

        } catch (\Illuminate\Validation\ValidationException $e) {
            return $this->error('Validation failed', 422);
        } catch (\Exception $e) {
            return $this->error('Password reset failed: ' . $e->getMessage(), 500);
        }
    }

    /**
     * Check if user is authenticated
     */
    public function checkAuth(Request $request)
    {
        try {
            if (Auth::check()) {
                $user = Auth::user()->load(['patient', 'roles.permissions']);
                return $this->ok('User is authenticated', $user);
            }

            return $this->error('User is not authenticated', 401);

        } catch (\Exception $e) {
            return $this->error('Authentication check failed: ' . $e->getMessage(), 500);
        }
    }
}