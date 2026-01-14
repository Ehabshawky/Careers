<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Company extends Model
{
    use HasFactory, SoftDeletes; // Add SoftDeletes

    protected $fillable = ['name', 'logo'];

    protected $appends = ['logo_url'];


    // Accessor for Logo URL
    public function getLogoUrlAttribute()
    {
        if (!$this->logo) {
            return null;
        }

        if (filter_var($this->logo, FILTER_VALIDATE_URL)) {
            return $this->logo;
        }

        return asset('storage/' . $this->logo);
    }

    // Relationships
    public function jobs()
    {
        return $this->hasMany(Job::class);
    }
}
