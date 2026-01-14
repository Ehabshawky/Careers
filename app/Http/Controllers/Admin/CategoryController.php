<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\JobCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CategoryController extends Controller
{
    public function __construct()
    {
        $this->middleware('can:create categories')->only(['store']);
        $this->middleware('can:edit categories')->only(['update', 'toggleStatus']);
        $this->middleware('can:delete categories')->only('destroy');
    }

    public function index(Request $request)
    {
        $query = JobCategory::query();

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('name_en', 'like', "%{$search}%")
                  ->orWhere('name_ar', 'like', "%{$search}%");
            });
        }

        $categories = $query->withCount('jobs')
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Categories/Index', [
            'categories' => $categories,
            'filters' => $request->only(['search']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name_en' => 'required|string|max:255',
            'name_ar' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:job_categories',
            'is_active' => 'boolean',
        ]);

        JobCategory::create($validated);

        return redirect()->back()->with('success', 'Category created successfully.');
    }

    public function update(Request $request, JobCategory $category)
    {
        $validated = $request->validate([
            'name_en' => 'required|string|max:255',
            'name_ar' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:job_categories,slug,' . $category->id,
            'is_active' => 'boolean',
        ]);

        $category->update($validated);

        return redirect()->back()->with('success', 'Category updated successfully.');
    }

    public function destroy(JobCategory $category)
    {
        if ($category->jobs()->count() > 0) {
            return redirect()->back()->with('error', 'Cannot delete category with associated jobs.');
        }

        $category->delete();

        return redirect()->back()->with('success', 'Category deleted successfully.');
    }

    public function toggleStatus(JobCategory $category)
    {
        $category->update(['is_active' => !$category->is_active]);

        return redirect()->back()->with('success', 'Category status updated.');
    }
}
