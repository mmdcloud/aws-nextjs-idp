'use client';

import { signOut } from 'next-auth/react';
import { useState } from 'react';
import { Button } from './Button';

interface LogoutButtonProps {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export function LogoutButton({ variant = 'ghost', size = 'sm', className }: LogoutButtonProps) {
    const [isLoading, setIsLoading] = useState(false);

    const handleLogout = async () => {
        setIsLoading(true);
        try {
            await signOut({ callbackUrl: '/auth/signin' });
        } catch (error) {
            console.error('Error signing out:', error);
            setIsLoading(false);
        }
    };

    return (
        <Button
            onClick={handleLogout}
            variant={variant}
            size={size}
            isLoading={isLoading}
            disabled={isLoading}
            className={className}
        >
            {!isLoading && (
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
            )}
            {isLoading ? 'Signing out...' : 'Sign Out'}
        </Button>
    );
}
