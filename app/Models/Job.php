<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Job extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id',
        'category_id',
        'company_id',
        'title_en',
        'title_ar',
        'description_en',
        'description_ar',
        'location',
        'type',
        'is_active',
        'form_settings',
        'form_template_id',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'form_settings' => 'array',
    ];

    // Accessors
    public function getCompanyLogoUrlAttribute()
    {
        return $this->company ? $this->company->logo_url : null; 
    }

    public function getCompanyNameAttribute()
    {
        return $this->company ? $this->company->name : null;
    }

    // Relationships
    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function jobType()
    {
        return $this->belongsTo(JobType::class, 'type', 'slug');
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(JobCategory::class);
    }

    public function applications()
    {
        return $this->hasMany(JobApplication::class);
    }

    public function formTemplate()
    {
        return $this->belongsTo(FormTemplate::class, 'form_template_id');
    }
}
