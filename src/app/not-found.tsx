'use client';

import Link from 'next/link';

export default function NotFound() {
    // We can use the theme context here to ensure it looks right
    // The RootLayout wraps this, so Providers are available

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
            <h1 className="text-9xl font-bold text-gray-200 dark:text-gray-800">404</h1>

            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-10">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                    Page Not Found
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>

                <Link
                    href="/dashboard"
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shadow-lg hover:shadow-xl"
                >
                    Back to Dashboard
                </Link>
            </div>
        </div>
    );
}
