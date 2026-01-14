<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JobApplication extends Model
{
    use HasFactory;

    protected $fillable = [
        'job_id',
        'applicant_id',
        'cv_path',
        'cover_letter',
        'status',
        'reviewed_by',
        'interview_date',
        'meeting_link',
        'interview_type',
        'interview_notes',
        'interview_status',
        'evaluation_notes',
        'referral_source',
        'answers',
    ];

    protected $casts = [
        'answers' => 'array',
        'interview_date' => 'datetime',
    ];

    public function job()
    {
        return $this->belongsTo(Job::class);
    }

    public function applicant()
    {
        return $this->belongsTo(Applicant::class);
    }

    public function reviewer()
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }
}
