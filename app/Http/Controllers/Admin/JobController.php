<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\Job;
use App\Models\JobCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class JobController extends Controller
{
    public function __construct()
    {
        $this->middleware('can:create jobs')->only(['create', 'store']);
        $this->middleware('can:edit jobs')->only(['edit', 'update']);
        $this->middleware('can:delete jobs')->only('destroy');
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $jobs = Job::with('category', 'user', 'company')
            ->withCount('applications')
            ->latest()
            ->paginate(100);
            
        return Inertia::render('Admin/Jobs/Index', [
            'jobs' => $jobs,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = JobCategory::where('is_active', true)->get();
        $companies = Company::all();
        $templates = \App\Models\FormTemplate::all();
        
        return Inertia::render('Admin/Jobs/Create', [
            'categories' => $categories,
            'companies' => $companies,
            'templates' => $templates,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title_en' => 'required|string|max:255',
            'title_ar' => 'required|string|max:255',
            'description_en' => 'required|string',
            'description_ar' => 'required|string',
            'category_id' => 'required|exists:job_categories,id',
            'company_id' => 'nullable|exists:companies,id',
            'location' => 'required|string|max:255',
            'type' => 'required|in:full-time,part-time,remote,contract,freelance',
            'is_active' => 'boolean',
            'form_settings' => 'nullable|array',
            'form_template_id' => 'nullable|exists:form_templates,id',
        ]);

        // Convert empty string to null for form_template_id
        if (empty($validated['form_template_id'])) {
            $validated['form_template_id'] = null;
        }

        $validated['user_id'] = auth()->id();

        Job::create($validated);

        return redirect()->route('admin.jobs.index')->with('success', 'Job created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Job $job)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Job $job)
    {
        $categories = JobCategory::all();
        $companies = Company::all();
        $templates = \App\Models\FormTemplate::all();
        
        return Inertia::render('Admin/Jobs/Edit', [
            'job' => $job,
            'categories' => $categories,
            'companies' => $companies,
            'templates' => $templates,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Job $job)
    {
        $validated = $request->validate([
            'title_en' => 'required|string|max:255',
            'title_ar' => 'required|string|max:255',
            'description_en' => 'required|string',
            'description_ar' => 'required|string',
            'category_id' => 'required|exists:job_categories,id',
            'company_id' => 'nullable|exists:companies,id',
            'location' => 'required|string|max:255',
            'type' => 'required|in:full-time,part-time,remote,contract,freelance',
            'is_active' => 'boolean',
            'form_settings' => 'nullable|array',
            'form_settings.*.id' => 'required|string',
            'form_settings.*.label' => 'required|string',
            'form_settings.*.type' => 'required|string|in:text,textarea,number,date,select,file',
            'form_settings.*.required' => 'boolean',
            'form_settings.*.options' => 'nullable|array',
            'form_template_id' => 'nullable|exists:form_templates,id',
        ]);

        // Convert empty string to null for form_template_id
        if (empty($validated['form_template_id'])) {
            $validated['form_template_id'] = null;
        }

        $job->update($validated);

        return redirect()->route('admin.jobs.index')->with('success', 'Job updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Job $job)
    {
        $job->delete();
        return redirect()->route('admin.jobs.index')->with('success', 'Job deleted successfully.');
    }
}
