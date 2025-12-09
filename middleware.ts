// File: middleware.ts
// Created: 2024-11-30
// Version: 1.4.0
// Last Version: 1.3.0
// RelationFlips™ - Middleware with Admin Protection
// CHANGES v1.4.0: Fixed admin check - role is directly in sessionClaims, not nested in privateMetadata

import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

// Public routes that don't require authentication
const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/features',
  '/pricing',
  '/about',
  '/api/webhooks(.*)',
]);

// Admin routes that require admin role
const isAdminRoute = createRouteMatcher([
  '/admin(.*)',
]);

export default clerkMiddleware(async (auth, request) => {
  const { userId, sessionClaims } = await auth();
  
  // Check if route is admin route
  if (isAdminRoute(request)) {
    // Require authentication
    if (!userId) {
      const signInUrl = new URL('/sign-in', request.url);
      signInUrl.searchParams.set('redirect_url', request.url);
      return NextResponse.redirect(signInUrl);
    }
    
    // Check if user is admin (privateMetadata is secure, server-side only)
    const isAdmin = (sessionClaims as { role?: string })?.role === 'admin';
    
    if (!isAdmin) {
      // Redirect non-admins away from admin routes
      return NextResponse.redirect(new URL('/', request.url));
    }
  }
  
  // Protect all non-public routes
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
