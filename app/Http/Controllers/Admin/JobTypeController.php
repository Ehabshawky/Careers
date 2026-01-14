<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\JobType;
use Inertia\Inertia;

class JobTypeController extends Controller
{
    public function __construct()
    {
        $this->middleware('can:create job_types')->only(['store']);
        $this->middleware('can:edit job_types')->only(['update', 'toggleStatus']);
        $this->middleware('can:delete job_types')->only('destroy');
    }

    public function index(Request $request)
    {
        $types = JobType::query()
            ->when($request->search, function ($query, $search) {
                $query->where('name_en', 'like', "%{$search}%")
                      ->orWhere('name_ar', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/JobTypes/Index', [
            'types' => $types,
            'filters' => $request->only(['search']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name_en' => 'required|string|max:255',
            'name_ar' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:job_types',
            'is_active' => 'boolean',
        ]);

        JobType::create($validated);

        return redirect()->back()->with('success', 'Job Type created successfully.');
    }

    public function update(Request $request, JobType $jobType)
    {
        $validated = $request->validate([
            'name_en' => 'required|string|max:255',
            'name_ar' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:job_types,slug,' . $jobType->id,
            'is_active' => 'boolean',
        ]);

        $jobType->update($validated);

        return redirect()->back()->with('success', 'Job Type updated successfully.');
    }

    public function destroy(JobType $jobType)
    {
        // Ideally check for related jobs before deleting, but keeping simple for now as per categories logic
        $jobType->delete();

        return redirect()->back()->with('success', 'Job Type deleted successfully.');
    }

    public function toggleStatus(JobType $jobType)
    {
        $jobType->update(['is_active' => !$jobType->is_active]);

        return redirect()->back()->with('success', 'Status updated.');
    }
}
