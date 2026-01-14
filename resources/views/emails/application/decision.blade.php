<x-mail::message>
# Application Update

Dear {{ $application->applicant->first_name }},

We have an update regarding your application for **{{ $application->job->title_en }}**.

@if($application->status === 'accepted')
Congratulations! We are excited to offer you the position. We will be in touch shortly with the next steps.
@else
Thank you for your interest. Unfortunately, we have decided to proceed with other candidates at this time. We wish you the best in your future endeavors.
@endif

<x-mail::button :url="route('dashboard')">
View Dashboard
</x-mail::button>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
