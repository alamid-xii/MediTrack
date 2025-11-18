<?php
namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Document;
use App\Models\Patient;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;

class DocumentController extends Controller {
    public function index(Request $request, $patientId) {
        $patient = Patient::findOrFail($patientId);
        $query = $patient->documents()->with(['uploader', 'patient.user']);

        if ($request->has('search')) {
            $query->where('name', 'like', "%{$request->search}%");
        }

        $documents = $query->latest()->paginate(20);
        return response()->json($documents);
    }

    public function store(Request $request, $patientId) {
        $patient = Patient::findOrFail($patientId);
        
        $request->validate([
            'file' => 'required|file|max:10240',
            'name' => 'required|string|max:255',
        ]);

        $file = $request->file('file');
        $path = $file->store("patients/{$patient->id}/documents");

        $document = $patient->documents()->create([
            'name' => $request->name,
            'file_name' => $file->getClientOriginalName(),
            'mime_type' => $file->getMimeType(),
            'size' => $file->getSize(),
            'path' => $path,
            'uploaded_by' => $request->user()->id,
            'checksum' => md5_file($file->getRealPath()),
        ]);

        return response()->json($document->load('uploader'), Response::HTTP_CREATED);
    }

    public function download(Document $document) {
        if (!Storage::exists($document->path)) {
            return response()->json(['message' => 'File not found'], 404);
        }

        return Storage::download($document->path, $document->file_name);
    }

    public function destroy(Document $document) {
        $document->delete();
        return response()->json(null, Response::HTTP_NO_CONTENT);
    }
}