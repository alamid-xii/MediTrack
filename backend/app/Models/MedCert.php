<?php
// app/Models/MedCert.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use App\Events\MedCertApproved;
use App\Events\MedCertRejected;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class MedCert extends Model
{
    use HasFactory;

    protected $fillable = [
        'patient_id',
        'requested_by',
        'approved_by',
        'certificate_number',
        'type',
        'start_date',
        'end_date',
        'duration_days',
        'medical_reason',
        'recommendations',
        'status',
        'rejection_reason',
        'approved_at',
        'revoked_at',
        'pdf_path',
        'verification_hash',
        'qr_code_path',
        'is_verified',
        'verified_at',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'approved_at' => 'datetime',
        'revoked_at' => 'datetime',
        'verified_at' => 'datetime',
        'is_verified' => 'boolean',
    ];

    // Relationships
    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }

    public function requester()
    {
        return $this->belongsTo(User::class, 'requested_by');
    }

    public function approver()
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    // Accessors
    public function getIsActiveAttribute()
    {
        return $this->status === 'approved' && 
               $this->start_date <= today() && 
               $this->end_date >= today();
    }

    public function getIsExpiredAttribute()
    {
        return $this->end_date->isPast();
    }

    public function getVerificationUrlAttribute()
    {
        return url("/api/v1/med-certs/{$this->verification_hash}/verify");
    }

    // Methods
    public function generateCertificateNumber()
    {
        $year = now()->year;
        $sequence = self::whereYear('created_at', $year)->count() + 1;
        return "MC-{$year}-" . str_pad($sequence, 6, '0', STR_PAD_LEFT);
    }

    public function generateVerificationHash()
    {
        return Str::uuid()->toString();
    }

    public function approve(User $approver, array $data = [])
    {
        $this->update([
            'status' => 'approved',
            'approved_by' => $approver->id,
            'approved_at' => now(),
            'recommendations' => $data['recommendations'] ?? $this->recommendations,
            'verification_hash' => $this->generateVerificationHash(),
        ]);

        $this->generatePdf();
        $this->generateQrCode();

        // Trigger approval notification
        event(new MedCertApproved($this));
    }

    public function reject($reason)
    {
        $this->update([
            'status' => 'rejected',
            'rejection_reason' => $reason,
        ]);

        // Trigger rejection notification
        event(new MedCertRejected($this));
    }

    protected function generatePdf()
    {
        $pdf = app('dompdf.wrapper');
        $pdf->loadView('med-certs.pdf', ['medCert' => $this]);

        $filename = "med-certs/{$this->id}/certificate-{$this->certificate_number}.pdf";
        Storage::put($filename, $pdf->output());

        $this->update(['pdf_path' => $filename]);
    }

    protected function generateQrCode()
    {
        // Implementation for QR code generation
        // You can use a package like simplesoftwareio/simple-qrcode
        $qrCode = QrCode::format('png')
                         ->size(200)
                         ->generate($this->verification_url);

        $filename = "med-certs/{$this->id}/qr-{$this->certificate_number}.png";
        Storage::put($filename, $qrCode);

        $this->update(['qr_code_path' => $filename]);
    }

    // Scopes
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    public function scopeApproved($query)
    {
        return $query->where('status', 'approved');
    }

    public function scopeActive($query)
    {
        return $query->approved()
                    ->where('start_date', '<=', today())
                    ->where('end_date', '>=', today());
    }
}