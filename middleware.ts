import { auth } from '@/auth';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export default auth((req) => {
    const isLoggedIn = !!req.auth;
    const isAuthPage = req.nextUrl.pathname.startsWith('/auth');

    // Allow access to auth pages only
    if (isAuthPage) {
        // If already logged in and trying to access auth pages, redirect to dashboard
        if (isLoggedIn && req.nextUrl.pathname.startsWith('/auth/signin')) {
            return NextResponse.redirect(new URL('/dashboard', req.url));
        }
        return NextResponse.next();
    }

    // Redirect to signin if not authenticated (enforce login on ALL routes)
    if (!isLoggedIn) {
        const signInUrl = new URL('/auth/signin', req.url);
        signInUrl.searchParams.set('callbackUrl', req.nextUrl.pathname);
        return NextResponse.redirect(signInUrl);
    }


    // Role-based access control
    const userRole = req.auth?.user?.role;
    const pathname = req.nextUrl.pathname;

    // Admin-only pages
    if (pathname.startsWith('/settings') && userRole !== 'platform-admin') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
    }

    // Security team pages
    if (pathname.startsWith('/infrastructure') && userRole === 'developer') {
        // Developers can view but approval actions are restricted in the UI
    }

    return NextResponse.next();
});

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
