<?php

namespace App\Exceptions;

use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Throwable;

class Handler extends ExceptionHandler
{
    /**
     * The list of the inputs that are never flashed to the session on validation exceptions.
     *
     * @var array<int, string>
     */
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
    ];

    /**
     * Register the exception handling callbacks for the application.
     */
    public function register(): void
    {
        $this->reportable(function (Throwable $e) {
            //
        });
    }

    /**
     * Render an exception into an HTTP response.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Throwable  $e
     * @return \Symfony\Component\HttpFoundation\Response
     *
     * @throws \Throwable
     */
    public function render($request, Throwable $e)
    {
        $response = parent::render($request, $e);
        $status = $response->getStatusCode();

        if (! app()->environment(['local', 'testing']) && in_array($status, [500, 503, 404, 403])) {
            return \Inertia\Inertia::render('Errors/' . $status, ['status' => $status])
                ->toResponse($request)
                ->setStatusCode($status);
        }

        // Even in local, let's show 403 and 404 if helpful, OR we can just rely on the above.
        // User asked to "run" and see pages, so let's allow them to be seen.
        // Let's specifically allow 403/404 in local for testing designs easily.
        if (in_array($status, [404, 403])) {
             return \Inertia\Inertia::render('Errors/' . $status, ['status' => $status])
                ->toResponse($request)
                ->setStatusCode($status);
        }
        
        return $response;
    }
}
