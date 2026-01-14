<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\JobApplication;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ApplicationController extends Controller
{
    public function index()
    {
        // Eager load job with formTemplate and applicant
        $applications = JobApplication::with(['job.formTemplate', 'applicant'])->latest()->paginate(100);
        
        return Inertia::render('Admin/Applications/Index', [
            'applications' => $applications,
        ]);
    }

    public function updateStatus(Request $request, JobApplication $application)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,reviewed,interview_scheduled,shortlisted,accepted,rejected',
            'interview_date' => 'nullable|date',
            'meeting_link' => 'nullable|string',
            'interview_type' => 'nullable|in:phone,video,onsite',
            'interview_notes' => 'nullable|string',
            'evaluation_notes' => 'nullable|string',
        ]);

        $data = [
            'status' => $validated['status'],
            'reviewed_by' => $request->user()->id,
        ];

        if ($validated['status'] === 'interview_scheduled') {
            $data['interview_date'] = $validated['interview_date'];
            $data['meeting_link'] = $validated['meeting_link'];
            $data['interview_type'] = $validated['interview_type'];
            $data['interview_notes'] = $validated['interview_notes'];
        }

        if (in_array($validated['status'], ['accepted', 'rejected']) && isset($validated['evaluation_notes'])) {
            $data['evaluation_notes'] = $validated['evaluation_notes'];
        }

        $application->update($data);
        
        // Refresh the application to get updated data
        $application->refresh();
        $application->load(['job', 'applicant']);

        // Send Notification Email
        try {
            if ($validated['status'] === 'interview_scheduled') {
                \Illuminate\Support\Facades\Mail::to($application->applicant->email)->send(new \App\Mail\InterviewScheduled($application));
                \Illuminate\Support\Facades\Log::info('Interview scheduled email sent to: ' . $application->applicant->email);
            } elseif (in_array($validated['status'], ['accepted', 'rejected'])) {
                 \Illuminate\Support\Facades\Mail::to($application->applicant->email)->send(new \App\Mail\ApplicationDecision($application));
                 \Illuminate\Support\Facades\Log::info('Decision email sent to: ' . $application->applicant->email);
            }
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Status email failed: ' . $e->getMessage());
            return back()->with('error', 'Status updated but email failed to send: ' . $e->getMessage());
        }

        return back()->with('success', 'Application status updated and notification sent.');
    }

    public function bulkUpdateStatus(Request $request)
    {
        $validated = $request->validate([
            'ids' => 'required|array|min:1',
            'ids.*' => 'exists:job_applications,id',
            'status' => 'required|in:pending,reviewed,interview_scheduled,shortlisted,accepted,rejected',
            'interview_date' => 'nullable|date',
            'meeting_link' => 'nullable|string',
            'interview_type' => 'nullable|in:phone,video,onsite',
            'interview_notes' => 'nullable|string',
            'evaluation_notes' => 'nullable|string',
        ]);

        $data = [
            'status' => $validated['status'],
            'reviewed_by' => $request->user()->id,
        ];

        // Add interview data if scheduling interviews
        if ($validated['status'] === 'interview_scheduled') {
            $data['interview_date'] = $validated['interview_date'] ?? null;
            $data['meeting_link'] = $validated['meeting_link'] ?? null;
            $data['interview_type'] = $validated['interview_type'] ?? 'video';
            $data['interview_notes'] = $validated['interview_notes'] ?? null;
        }

        // Add evaluation notes for accept/reject
        if (in_array($validated['status'], ['accepted', 'rejected']) && isset($validated['evaluation_notes'])) {
            $data['evaluation_notes'] = $validated['evaluation_notes'];
        }

        $updatedCount = JobApplication::whereIn('id', $validated['ids'])->update($data);

        return back()->with('success', "{$updatedCount} applications updated to {$validated['status']}.");
    }
}
