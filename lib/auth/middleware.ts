import { getServerSession } from 'next-auth';
import { authOptions } from './authOptions';
import { redirect } from 'next/navigation';

/**
 * Get current user session
 */
export async function getCurrentUser() {
    const session = await getServerSession(authOptions);
    return session?.user || null;
}

/**
 * Require authentication - redirect to sign-in if not authenticated
 */
export async function requireAuth() {
    const user = await getCurrentUser();
    if (!user) {
        redirect('/auth/signin');
    }
    return user;
}

/**
 * Require specific role - redirect if unauthorized
 */
export async function requireRole(allowedRoles: string[]) {
    const user = await requireAuth();

    if (!allowedRoles.includes(user.role)) {
        redirect('/unauthorized');
    }

    return user;
}

/**
 * Require student role
 */
export async function requireStudent() {
    return requireRole(['student']);
}

/**
 * Require canteen role
 */
export async function requireCanteen() {
    const user = await requireRole(['canteen']);

    // Check if canteen is approved
    if (!user.isApproved) {
        redirect('/pending-approval');
    }

    return user;
}

/**
 * Require admin role
 */
export async function requireAdmin() {
    return requireRole(['admin']);
}

/**
 * Check if user has any of the allowed roles (without redirect)
 */
export async function hasRole(allowedRoles: string[]): Promise<boolean> {
    const user = await getCurrentUser();
    if (!user) return false;
    return allowedRoles.includes(user.role);
}
