<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\FormTemplate;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FormTemplateController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $templates = FormTemplate::with('creator')->latest()->paginate(20);
        
        return Inertia::render('Admin/FormTemplates/Index', [
            'templates' => $templates,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/FormTemplates/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'fields' => 'required|array|min:1',
            'fields.*.id' => 'required|string',
            'fields.*.label' => 'required|string',
            'fields.*.type' => 'required|in:text,textarea,number,date,select,file',
            'fields.*.required' => 'required|boolean',
            'fields.*.options' => 'nullable|array',
        ]);

        $validated['created_by'] = $request->user()->id;

        FormTemplate::create($validated);

        return redirect()->route('admin.form-templates.index')
            ->with('success', 'Form template created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(FormTemplate $formTemplate)
    {
        return Inertia::render('Admin/FormTemplates/Edit', [
            'template' => $formTemplate,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, FormTemplate $formTemplate)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'fields' => 'required|array|min:1',
            'fields.*.id' => 'required|string',
            'fields.*.label' => 'required|string',
            'fields.*.type' => 'required|in:text,textarea,number,date,select,file',
            'fields.*.required' => 'required|boolean',
            'fields.*.options' => 'nullable|array',
        ]);

        $formTemplate->update($validated);

        return redirect()->route('admin.form-templates.index')
            ->with('success', 'Form template updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(FormTemplate $formTemplate)
    {
        $formTemplate->delete();

        return redirect()->route('admin.form-templates.index')
            ->with('success', 'Form template deleted successfully.');
    }
}
