<?php
// app/Http/Controllers/Api/V1/AuditLogController.php
namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

class AuditLogController extends Controller
{
    use AuthorizesRequests;
    public function __construct()
    {
        $this->authorizeResource(AuditLog::class, 'audit_log');
    }

    public function index(Request $request)
    {
        $query = AuditLog::with(['user', 'model']);

        // Filter by action
        if ($request->has('action')) {
            $query->where('action', $request->action);
        }

        // Filter by model type
        if ($request->has('model_type')) {
            $query->where('model_type', $request->model_type);
        }

        // Filter by user
        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        // Date range filter
        if ($request->has('start_date') && $request->has('end_date')) {
            $query->whereBetween('created_at', [
                $request->start_date,
                $request->end_date
            ]);
        }

        // Search in description
        if ($request->has('search')) {
            $query->where('description', 'like', "%{$request->search}%");
        }

        $auditLogs = $query->latest()->paginate($request->get('per_page', 20));

        return response()->json($auditLogs);
    }

    public function show(AuditLog $auditLog)
    {
        return response()->json($auditLog->load(['user', 'model']));
    }

    // We might not use store, update, destroy for audit logs since they're typically read-only
    public function store(Request $request)
    {
        return response()->json([
            'message' => 'Audit logs cannot be created manually.'
        ], Response::HTTP_METHOD_NOT_ALLOWED);
    }

    public function update(Request $request, AuditLog $auditLog)
    {
        return response()->json([
            'message' => 'Audit logs cannot be modified.'
        ], Response::HTTP_METHOD_NOT_ALLOWED);
    }

    public function destroy(Request $request, AuditLog $auditLog) // Add Request $request parameter
{
    // Only allow deletion in specific circumstances, if at all
    if (!$request->user()->hasRole('admin')) { // Now $request is defined
        return response()->json([
            'message' => 'Unauthorized to delete audit logs.'
        ], Response::HTTP_FORBIDDEN);
    }

    $auditLog->delete();

    return response()->json(null, Response::HTTP_NO_CONTENT);
}
}