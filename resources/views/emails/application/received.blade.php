<x-mail::message>
# Application Received

Dear {{ $user->name }},

Thank you for applying to **{{ $job->title_en }}**. We have received your application and our team will review it shortly.

You can track the status of your application in your dashboard.

<x-mail::button :url="route('dashboard')">
View Application
</x-mail::button>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
