// File: lib/auth-helpers.ts
// Created: 2024-12-09
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Authentication Helper Functions
// CHANGES v1.2.0: Check user_role instead of role (from session token config)

import { auth } from '@clerk/nextjs/server';

/**
 * Check if the current user is an admin
 * Uses user_role from session token (configured in Clerk Dashboard)
 * 
 * @returns {Promise<boolean>} True if user has admin role
 * 
 * @example
 * // In a Server Component
 * const isAdmin = await checkIsAdmin();
 * if (!isAdmin) redirect('/');
 */
export async function checkIsAdmin(): Promise<boolean> {
  const { sessionClaims } = await auth();
  
  // user_role is exposed in session token configuration
  // See: Clerk Dashboard → Sessions → Customize session token
  return sessionClaims?.user_role === 'admin';
}

/**
 * Require admin access - redirects if not admin
 * Throws error to trigger Next.js redirect
 * 
 * @throws {Error} Redirects to home if not admin
 * 
 * @example
 * // In a Server Component or Server Action
 * await requireAdmin();
 * // Code below only runs if user is admin
 */
export async function requireAdmin(): Promise<void> {
  const isAdmin = await checkIsAdmin();
  
  if (!isAdmin) {
    throw new Error('Admin access required');
  }
}

/**
 * Get user role from session claims
 * 
 * @returns {Promise<string | undefined>} User role or undefined
 * 
 * @example
 * const role = await getUserRole();
 * if (role === 'admin') {
 *   // Show admin features
 * }
 */
export async function getUserRole(): Promise<string | undefined> {
  const { sessionClaims } = await auth();
  return sessionClaims?.user_role as string | undefined;
}

/**
 * Get current authenticated user ID
 * 
 * @returns {Promise<string | null>} User ID or null if not authenticated
 */
export async function getCurrentUserId(): Promise<string | null> {
  const { userId } = await auth();
  return userId;
}
