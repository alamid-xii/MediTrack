<?php
// routes/api.php
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\PatientController;
use App\Http\Controllers\Api\V1\DocumentController;
use App\Http\Controllers\Api\V1\AppointmentController;
use App\Http\Controllers\Api\V1\MedCertController;
use App\Http\Controllers\Api\V1\AuditLogController;
use App\Http\Controllers\Api\V1\NotificationController;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;


// Public routes
Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/auth/reset-password', [AuthController::class, 'resetPassword']);
Route::get('/med-certs/{hash}/verify', [MedCertController::class, 'publicVerify']);

// Protected routes
Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/auth/user', [AuthController::class, 'user']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    
    // Patients
    Route::apiResource('patients', PatientController::class);
    
    // Appointments
    Route::apiResource('appointments', AppointmentController::class);
    Route::get('/appointments/calendar', [AppointmentController::class, 'calendar']);
    Route::post('/appointments/{appointment}/cancel', [AppointmentController::class, 'cancel']);
    
    // Medical Certificates
    Route::apiResource('med-certs', MedCertController::class);
    Route::post('/med-certs/{med_cert}/approve', [MedCertController::class, 'approve']);
    
    // Documents
    Route::get('/patients/{patient}/documents', [DocumentController::class, 'index']);
    Route::post('/patients/{patient}/documents', [DocumentController::class, 'store']);
    
    // Role-based routes
    Route::middleware(['role:admin'])->group(function () {
        Route::get('/audit-logs', [AuditLogController::class, 'index']);
        //Route::get('/dashboard/stats', [DashboardController::class, 'adminStats']);
    });
    
    Route::middleware(['role:clinician'])->group(function () {
        //Route::get('/clinician/dashboard', [DashboardController::class, 'clinicianStats']);
    });
});