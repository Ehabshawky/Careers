<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Applicant extends Model
{
    use HasFactory;

    protected $fillable = [
        'first_name', 
        'last_name', 
        'middle_name',
        'email', 
        'phone',
        'education_level',
        'residence_area',
        'birth_date',
        'nationality',
        'marital_status',
        'military_status',
    ];

    public function applications()
    {
        return $this->hasMany(JobApplication::class);
    }
}
