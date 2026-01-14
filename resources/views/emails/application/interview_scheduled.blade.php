<x-mail::message>
# Interview Invitation

Dear {{ $application->applicant->first_name }},

We are pleased to invite you for an interview for the **{{ $application->job->title_en }}** position.

**Type:** {{ ucfirst($application->interview_type) }}
**Date:** {{ $application->interview_date }}
**Link/Location:** {{ $application->meeting_link }}

**Notes:**
{{ $application->interview_notes }}

Please make sure to be available on time.

<x-mail::button :url="route('dashboard')">
View Details
</x-mail::button>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
