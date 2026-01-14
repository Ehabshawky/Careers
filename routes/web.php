<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

use App\Http\Controllers\Admin\JobController;
use App\Http\Controllers\Admin\ApplicationController;

// ...

use App\Http\Controllers\Public\JobController as PublicJobController;

// Public Routes
Route::get('/', [PublicJobController::class, 'home'])->name('home');
Route::get('/jobs', [PublicJobController::class, 'index'])->name('jobs.index');
Route::get('/jobs/{job}', [PublicJobController::class, 'show'])->name('jobs.show');
Route::get('/jobs/{job}', [PublicJobController::class, 'show'])->name('jobs.show');
Route::get('/lang/{locale}', \App\Http\Controllers\LocaleController::class)->name('lang');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        $user = auth()->user();
        $applications = [];
        $stats = [];

        if (in_array($user->role, ['admin', 'hr'])) {
            $stats = [
                'active_jobs' => \App\Models\Job::where('is_active', true)->count(),
                'total_applications' => \App\Models\JobApplication::count(),
                'shortlisted_count' => \App\Models\JobApplication::where('status', 'shortlisted')->count(),
                'accepted_count' => \App\Models\JobApplication::where('status', 'accepted')->count(),
                'status_breakdown' => [
                    'pending' => \App\Models\JobApplication::where('status', 'pending')->count(),
                    'reviewed' => \App\Models\JobApplication::where('status', 'reviewed')->count(),
                    'interview_scheduled' => \App\Models\JobApplication::where('status', 'interview_scheduled')->count(),
                    'shortlisted' => \App\Models\JobApplication::where('status', 'shortlisted')->count(),
                    'accepted' => \App\Models\JobApplication::where('status', 'accepted')->count(),
                    'rejected' => \App\Models\JobApplication::where('status', 'rejected')->count(),
                ],
                'recent_activity' => \App\Models\JobApplication::with(['job', 'applicant'])
                    ->latest()
                    ->take(5)
                    ->get()
                    ->map(function ($app) {
                        return [
                            'id' => $app->id,
                            'job_title_en' => $app->job->title_en,
                            'job_title_ar' => $app->job->title_ar,
                            'applicant_name' => $app->applicant ? $app->applicant->first_name . ' ' . $app->applicant->last_name : 'Unknown Candidate', 
                            'created_at' => $app->created_at,
                        ];
                    })
            ];
        } else {
            // Regular User Logic
            $applicant = \App\Models\Applicant::where('email', $user->email)->first();
            if ($applicant) {
                $applications = $applicant->applications()->with('job.category')->latest()->get();
            }
        }

        return Inertia::render('Dashboard', [
            'applications' => $applications,
            'stats' => $stats
        ]);
    })->name('dashboard');

    Route::post('/jobs/{job}/apply', [PublicJobController::class, 'apply'])->name('jobs.apply');

    // Admin/HR Routes (Protected by Permissions)
    Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
        
        // Jobs & Applications Management
        Route::middleware(['can:view jobs'])->group(function () {
            Route::resource('jobs', JobController::class);
            Route::get('applications', [ApplicationController::class, 'index'])->name('applications.index');
            Route::get('applications/cv/{path}', function($path) {
                $filePath = storage_path('app/public/' . $path);
                if (!file_exists($filePath)) {
                    abort(404);
                }
                return response()->file($filePath, [
                    'Content-Type' => mime_content_type($filePath),
                    'Content-Disposition' => 'inline; filename="' . basename($filePath) . '"'
                ]);
            })->where('path', '.*')->name('applications.view-cv');
            Route::patch('applications/{application}/status', [ApplicationController::class, 'updateStatus'])->name('applications.status');
            Route::patch('applications/bulk-status', [ApplicationController::class, 'bulkUpdateStatus'])->name('applications.bulk-status');
            
            Route::resource('job-types', \App\Http\Controllers\Admin\JobTypeController::class)
                ->only(['index', 'store', 'update', 'destroy']);
            Route::patch('job-types/{jobType}/toggle-status', [\App\Http\Controllers\Admin\JobTypeController::class, 'toggleStatus'])
                ->name('job-types.toggle-status');
            
            Route::resource('companies', \App\Http\Controllers\Admin\CompanyController::class);
            
            // Form Templates
            Route::resource('form-templates', \App\Http\Controllers\Admin\FormTemplateController::class)
                ->except(['show']);
        });

        // Category Management
        Route::middleware(['can:view categories'])->group(function () {
            Route::resource('categories', \App\Http\Controllers\Admin\CategoryController::class)
                ->only(['index', 'store', 'update', 'destroy']);
            Route::patch('categories/{category}/toggle-status', [\App\Http\Controllers\Admin\CategoryController::class, 'toggleStatus'])
                ->name('categories.toggle-status');
        });

        // Role Management
        Route::middleware(['can:view roles'])->group(function () {
            Route::resource('roles', \App\Http\Controllers\Admin\RoleController::class);
        });

        // User Management
        Route::middleware(['can:view users'])->group(function () {
            Route::resource('users', \App\Http\Controllers\Admin\UserController::class)
                ->only(['index', 'store', 'update', 'destroy']);
        });
    });
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
