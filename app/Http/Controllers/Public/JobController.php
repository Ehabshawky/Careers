<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Job;
use App\Models\JobCategory;
use App\Models\JobType;
use App\Models\Company;
use Illuminate\Http\Request;
use Inertia\Inertia;

class JobController extends Controller
{
    public function home()
    {
        $featuredJobs = Job::with(['category', 'company'])
            ->where('is_active', true)
            ->latest()
            ->take(6)
            ->get();

        $categories = JobCategory::where('is_active', true)
            ->whereHas('jobs', function ($query) {
                $query->where('is_active', true);
            })
            ->withCount(['jobs' => function ($query) {
                $query->where('is_active', true);
            }])
            ->get();

        $newOpportunitiesCount = Job::where('is_active', true)
            ->where('created_at', '>=', now()->subDays(7))
            ->count();

        return Inertia::render('Public/Home', [
            'featuredJobs' => $featuredJobs,
            'categories' => $categories,
            'newOpportunitiesCount' => $newOpportunitiesCount,
        ]);
    }

    public function index(Request $request)
    {
        $query = Job::with(['category', 'company', 'jobType'])->where('is_active', true);

        if ($request->filled('search')) {
            $search = $request->get('search');
            $query->where(function ($q) use ($search) {
                $q->where('title_en', 'like', "%{$search}%")
                  ->orWhere('title_ar', 'like', "%{$search}%")
                  ->orWhere('description_en', 'like', "%{$search}%")
                  ->orWhere('description_ar', 'like', "%{$search}%");
            });
        }

        if ($request->filled('category')) {
            $query->where('category_id', $request->get('category'));
        }
        
        if ($request->filled('type')) {
             $query->where('type', $request->get('type'));
        }

        if ($request->filled('company')) {
             $query->where('company_id', $request->get('company'));
        }

        $jobs = $query->latest()->paginate(12)->withQueryString();
        $categories = JobCategory::where('is_active', true)->get();
        $types = JobType::where('is_active', true)->get();
        $companies = Company::orderBy('name')->get();

        return Inertia::render('Public/Jobs/Index', [
            'jobs' => $jobs,
            'categories' => $categories,
            'types' => $types,
            'companies' => $companies,
            'filters' => $request->only(['search', 'category', 'type', 'company']),
        ]);
    }

    public function show(Job $job)
    {
        if (!$job->is_active) {
            abort(404);
        }

        $job->load(['category', 'company', 'formTemplate']);

        // Check if user has already applied
        $hasApplied = false;
        if (auth()->check()) {
            $applicant = \App\Models\Applicant::where('email', auth()->user()->email)->first();
            if ($applicant) {
                $hasApplied = \App\Models\JobApplication::where('job_id', $job->id)
                    ->where('applicant_id', $applicant->id)
                    ->exists();
            }
        }

        return Inertia::render('Public/Jobs/Show', [
            'job' => $job,
            'hasApplied' => $hasApplied,
        ]);
    }

    public function apply(Request $request, Job $job)
    {
        if (!$job->is_active) {
            abort(404);
        }
        
        // Load template
        $job->load('formTemplate');
        $template = $job->formTemplate;
        
        // Get answers
        $answers = $request->input('answers', []);
        
        // Validate based on template fields
        if ($template && $template->fields) {
            $errors = [];
            
            foreach ($template->fields as $field) {
                if ($field['required']) {
                    $fieldId = $field['id'];
                    if (empty($answers[$fieldId])) {
                        $errors[$fieldId] = "The {$field['label']} field is required.";
                    }
                }
            }
            
            if (!empty($errors)) {
                return back()->withErrors($errors)->withInput();
            }
        }
        
        // Extract standard fields using template field labels
        $firstName = null;
        $lastName = null;
        $email = null;
        $phone = null;
        
        if ($template && $template->fields) {
            foreach ($template->fields as $field) {
                $fieldId = $field['id'];
                $fieldLabel = strtolower($field['label']);
                $fieldValue = $answers[$fieldId] ?? null;
                
                // Match by label
                if (strpos($fieldLabel, 'first') !== false && strpos($fieldLabel, 'name') !== false) {
                    $firstName = $fieldValue;
                } elseif ((strpos($fieldLabel, 'family') !== false || strpos($fieldLabel, 'last') !== false) && strpos($fieldLabel, 'name') !== false) {
                    $lastName = $fieldValue;
                } elseif (strpos($fieldLabel, 'email') !== false) {
                    $email = $fieldValue;
                } elseif (strpos($fieldLabel, 'phone') !== false || strpos($fieldLabel, 'mobile') !== false) {
                    $phone = $fieldValue;
                }
            }
        }
        
        // Handle CV Upload (main cv field)
        $cvPath = null;
        if ($request->hasFile('cv')) {
            $cvPath = $request->file('cv')->store('cvs', 'public');
        }
        
        // Handle file uploads from template fields
        if ($template && $template->fields) {
            foreach ($template->fields as $field) {
                if ($field['type'] === 'file') {
                    $fieldId = $field['id'];
                    $fieldLabel = strtolower($field['label']);
                    
                    // Check if file was uploaded for this field
                    if ($request->hasFile("files.{$fieldId}")) {
                        $uploadedFile = $request->file("files.{$fieldId}");
                        $filePath = $uploadedFile->store('cvs', 'public');
                        
                        // If this is a CV/Resume field and main cv is empty, use it
                        if ((strpos($fieldLabel, 'cv') !== false || strpos($fieldLabel, 'resume') !== false) && !$cvPath) {
                            $cvPath = $filePath;
                        }
                        
                        // Store file path in answers
                        $answers[$fieldId] = $filePath;
                    }
                }
            }
        }


        // Create or Update Applicant with ONLY essential fields
        // All other data (education, nationality, etc) will stay in answers JSON
        $applicant = null;
        if ($email) {
            $applicant = \App\Models\Applicant::updateOrCreate(
                ['email' => $email],
                [
                    'first_name' => $firstName ?? 'Applicant',
                    'last_name' => $lastName ?? 'N/A',
                    'phone' => $phone ?? 'N/A',
                ]
            );
        } else {
            // Create a temporary applicant with minimal data
            $applicant = \App\Models\Applicant::create([
                'first_name' => $firstName ?? 'Applicant',
                'last_name' => $lastName ?? uniqid(),
                'email' => 'temp_' . uniqid() . '@temp.com',
                'phone' => $phone ?? 'N/A',
            ]);
        }
        
        // Create Application
        $job->applications()->create([
            'applicant_id' => $applicant->id,
            'cv_path' => $cvPath ?? '',
            'answers' => $answers,
            'status' => 'pending',
        ]);

        return back()->with('success', 'Your application has been submitted successfully!');
    }
}
