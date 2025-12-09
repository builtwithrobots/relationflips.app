// File: lib/auth-helpers.ts
// Created: 2024-12-09
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Authentication Helper Functions
// CHANGES v1.1.0: Fixed TypeScript errors with proper privateMetadata type assertions
// Secure admin role checking using Clerk privateMetadata

import { auth } from '@clerk/nextjs/server';

/**
 * Check if the current user is an admin
 * Uses privateMetadata which is server-side only (secure)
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
  return (sessionClaims?.privateMetadata as { role?: string })?.role === 'admin';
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
 * Get user role from privateMetadata
 * 
 * @returns {Promise<string | undefined>} User role or undefined
 */
export async function getUserRole(): Promise<string | undefined> {
  const { sessionClaims } = await auth();
  return (sessionClaims?.privateMetadata as { role?: string })?.role;
}
