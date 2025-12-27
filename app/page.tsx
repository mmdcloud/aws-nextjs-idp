'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
    const router = useRouter();

    useEffect(() => {
        router.push('/dashboard');
    }, [router]);

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
                <h1 className="text-2xl font-semibold mb-2">Loading...</h1>
                <p className="text-gray-600 dark:text-gray-400">Redirecting to dashboard</p>
            </div>
        </div>
    );
}
