<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JobCategory extends Model
{
    use HasFactory;

    protected $fillable = ['name_en', 'name_ar', 'slug', 'is_active'];

    public function jobs()
    {
        return $this->hasMany(Job::class, 'category_id');
    }
}
