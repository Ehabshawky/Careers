import { Head, Link } from '@inertiajs/react';

export default function Error500() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center px-4">
            <Head title="500 - Server Error" />
            
            <div className="max-w-2xl w-full text-center">
                {/* Illustration */}
                <div className="mb-8">
                    <img 
                        src="/images/error-500.png" 
                        alt="500 Error" 
                        className="w-full max-w-md mx-auto"
                    />
                </div>

                {/* Error Code */}
                <h1 className="text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 mb-4">
                    500
                </h1>

                {/* Title */}
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">
                    Something Went Wrong
                </h2>

                {/* Description */}
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-lg mx-auto">
                    Our robot mechanic is working hard to fix the issue. 
                    Please try again in a few moments.
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => window.location.reload()}
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-black rounded-2xl hover:scale-105 transition-all shadow-lg hover:shadow-xl"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Try Again
                    </button>
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black rounded-2xl hover:scale-105 transition-all shadow-lg hover:shadow-xl border-2 border-slate-200 dark:border-slate-700"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        Back to Home
                    </Link>
                </div>

                {/* Additional Info */}
                <div className="mt-12 p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-700">
                    <p className="text-sm font-bold text-slate-600 dark:text-slate-400">
                        Error persisting? Contact our support team at{' '}
                        <a href="mailto:support@careers.com" className="text-blue-600 hover:text-blue-700 underline">
                            support@careers.com
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}
