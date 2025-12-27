import NextAuth from 'next-auth';
import type { NextAuthConfig } from 'next-auth';
import { JWT } from 'next-auth/jwt';
import Credentials from 'next-auth/providers/credentials';

// Extend the built-in session types
declare module 'next-auth' {
    interface Session {
        user: {
            id: string;
            name: string;
            email: string;
            role: 'developer' | 'platform-admin' | 'security';
            avatar?: string;
        };
    }

    interface User {
        id: string;
        name: string;
        email: string;
        role: 'developer' | 'platform-admin' | 'security';
        avatar?: string;
    }
}

declare module 'next-auth/jwt' {
    interface JWT {
        role?: 'developer' | 'platform-admin' | 'security';
    }
}

export const authConfig: NextAuthConfig = {
    providers: [
        Credentials({
            name: 'Credentials',
            credentials: {
                email: {
                    label: 'Email',
                    type: 'email',
                    placeholder: 'user@example.com'
                },
                password: {
                    label: 'Password',
                    type: 'password'
                },
            },
            async authorize(credentials) {
                // For demo/development purposes, accept any credentials
                // In production, validate against your database
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                // Mock user creation - in production, verify credentials against DB
                return {
                    id: credentials.email as string,
                    email: credentials.email as string,
                    name: (credentials.email as string).split('@')[0],
                    role: 'developer' as const,
                };
            },
        }),
        ...(process.env.OIDC_ISSUER && process.env.OIDC_CLIENT_ID && process.env.OIDC_CLIENT_SECRET ? [{
            id: 'keycloak',
            name: 'Keycloak',
            type: 'oidc' as const,
            issuer: process.env.OIDC_ISSUER,
            clientId: process.env.OIDC_CLIENT_ID,
            clientSecret: process.env.OIDC_CLIENT_SECRET,
            authorization: {
                params: {
                    scope: 'openid email profile',
                },
            },
            profile(profile: any) {
                return {
                    id: profile.sub,
                    name: profile.name ?? profile.preferred_username,
                    email: profile.email,
                    role: (profile.realm_access?.roles?.includes('platform-admin')
                        ? 'platform-admin'
                        : profile.realm_access?.roles?.includes('security')
                            ? 'security'
                            : 'developer') as 'developer' | 'platform-admin' | 'security',
                    avatar: profile.picture,
                };
            },
        }] : []),
    ],
    callbacks: {
        async jwt({ token, user, account }) {
            if (user) {
                token.role = user.role;
                token.id = user.id;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string;
                session.user.role = token.role ?? 'developer';
            }
            return session;
        },
    },
    pages: {
        signIn: '/auth/signin',
        error: '/auth/error',
    },
    session: {
        strategy: 'jwt',
    },
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
