'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function AuthErrorPage() {
    const searchParams = useSearchParams();
    const error = searchParams.get('error');

    const errorMessages: Record<string, { title: string; description: string }> = {
        'Configuration': {
            title: 'Server Configuration Error',
            description: 'There is a problem with the server configuration. Please contact your administrator.',
        },
        'AccessDenied': {
            title: 'Access Denied',
            description: 'You do not have permission to sign in.',
        },
        'Verification': {
            title: 'Verification Failed',
            description: 'The verification token has expired or has already been used.',
        },
        'OAuthSignin': {
            title: 'OAuth Sign In Error',
            description: 'Error occurred while trying to sign in with the OAuth provider.',
        },
        'OAuthCallback': {
            title: 'OAuth Callback Error',
            description: 'Error occurred during the OAuth callback process.',
        },
        'OAuthCreateAccount': {
            title: 'Account Creation Failed',
            description: 'Could not create an account with the OAuth provider.',
        },
        'EmailCreateAccount': {
            title: 'Email Account Creation Failed',
            description: 'Could not create an email account.',
        },
        'Callback': {
            title: 'Callback Error',
            description: 'Error occurred during the authentication callback.',
        },
        'OAuthAccountNotLinked': {
            title: 'Account Not Linked',
            description: 'This account is already associated with another sign-in method.',
        },
        'EmailSignin': {
            title: 'Email Sign In Error',
            description: 'Could not send the sign-in email. Please try again.',
        },
        'CredentialsSignin': {
            title: 'Invalid Credentials',
            description: 'The credentials you provided are incorrect. Please try again.',
        },
        'SessionRequired': {
            title: 'Authentication Required',
            description: 'You must be signed in to access this page.',
        },
        'Default': {
            title: 'Authentication Error',
            description: 'An unexpected error occurred during authentication.',
        },
    };

    const errorInfo = errorMessages[error || 'Default'] || errorMessages['Default'];

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-orange-50 to-pink-50 dark:from-gray-900 dark:via-red-900 dark:to-orange-900">
                <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-400 dark:bg-red-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-orange-400 dark:bg-orange-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-400 dark:bg-pink-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            {/* Error card */}
            <div className="relative w-full max-w-md">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl backdrop-blur-xl bg-opacity-90 dark:bg-opacity-90 border border-gray-200 dark:border-gray-700 p-8">
                    {/* Error icon */}
                    <div className="text-center mb-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-2xl mb-4 shadow-lg">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            {errorInfo.title}
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            {errorInfo.description}
                        </p>
                    </div>

                    {/* Error code (if available) */}
                    {error && (
                        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                                Error Code: {error}
                            </p>
                        </div>
                    )}

                    {/* Action buttons */}
                    <div className="space-y-3">
                        <Link href="/auth/signin" className="block">
                            <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-[1.02]">
                                Try Again
                            </Button>
                        </Link>
                        <Link href="/" className="block">
                            <Button
                                variant="outline"
                                className="w-full border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300 font-semibold py-3 rounded-lg transition-all duration-200"
                            >
                                Go Home
                            </Button>
                        </Link>
                    </div>

                    {/* Help text */}
                    <div className="mt-6 text-center">
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            If this problem persists, please contact your administrator
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
