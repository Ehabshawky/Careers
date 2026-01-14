<x-mail::message>
# New Application Alert

A new candidate, **{{ $applicant->first_name }} {{ $applicant->last_name }}**, has applied for **{{ $job->title_en }}**.

**Email:** {{ $applicant->email }}
**Phone:** {{ $applicant->phone }}

<x-mail::button :url="route('admin.applications.index')">
View Application
</x-mail::button>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
