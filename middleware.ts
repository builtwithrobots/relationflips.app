// File: middleware.ts
// Created: 2024-12-16
// Version: 3.1.0
// Last Version: 3.0.0
// RelationFlips™ - Open Site Auth Middleware
// CHANGES v3.1.0: Phase 5c. Added /join/(.*) to isPublicRoute so partner-invite
//   claim links work for signed-out recipients.
// CHANGES v3.0.0: Phase 1 of EA wind-down refactor. Removed pre-release admin gate,
//   /waitlist redirect from /, IP whitelist, launch-updates routing, and early-adopter
//   route handling. Site is now open to all visitors. Authenticated routes still gated.
//   Admin check preserved (session claims first, Supabase fallback) for admin routes.
// CHANGES v2.4.0: Use Clerk session claims for admin check (fast), Supabase as fallback
// CHANGES v2.3.0: Allow authenticated users to access early adopter routes

import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// ================================================================
// PUBLIC, AUTHENTICATED, AND ADMIN ROUTES
// ================================================================

// Anyone can hit these without auth
const isPublicRoute = createRouteMatcher([
  '/',
  '/pricing',
  '/privacy',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/join/(.*)', // Phase 5c partner-invite claim landing
  '/api/webhooks(.*)',
  '/api/questions/landing',
  '/api/animation-theme/config/(.*)',
  '/api/newsletter/subscribe',
]);

// Require a signed-in user (any role)
const isAuthenticatedRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/library(.*)',
  '/store(.*)',
  '/checkout(.*)',
  '/flip-session(.*)',
  '/onboarding(.*)',
  '/api/user/(.*)',
  '/api/onboarding/(.*)',
  '/api/checkout/(.*)',
  '/api/trial/(.*)',
  '/api/feedback/submit',
  '/api/sessions/(.*)',
  '/api/bugs/(.*)',
]);

// Admin-only
const isAdminRoute = createRouteMatcher([
  '/admin(.*)',
  '/rfadmin(.*)',
  '/debug-jwt',
  '/api/admin/(.*)',
  '/api/protected/(.*)',
]);

// ================================================================
// ADMIN CHECK — session claims first (fast), Supabase fallback
// ================================================================

const getSupabase = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
};

async function checkIsAdmin(
  userId: string,
  sessionClaims?: Record<string, unknown> | null
): Promise<boolean> {
  if (sessionClaims?.user_role === 'admin') return true;

  try {
    const supabase = getSupabase();
    if (!supabase) return false;
    const { data, error } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();
    if (error || !data) return false;
    return data.role === 'admin';
  } catch {
    return false;
  }
}

// ================================================================
// MIDDLEWARE
// ================================================================

export default clerkMiddleware(async (auth, request) => {
  const { userId, sessionClaims } = await auth();
  const pathname = request.nextUrl.pathname;

  if (isPublicRoute(request)) {
    return NextResponse.next();
  }

  if (isAdminRoute(request)) {
    if (!userId) {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const signInUrl = new URL('/sign-in', request.url);
      signInUrl.searchParams.set('redirect_url', pathname);
      return NextResponse.redirect(signInUrl);
    }
    const isAdmin = await checkIsAdmin(userId, sessionClaims);
    if (!isAdmin) {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
      }
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
    return NextResponse.next();
  }

  if (isAuthenticatedRoute(request)) {
    if (!userId) {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const signInUrl = new URL('/sign-in', request.url);
      signInUrl.searchParams.set('redirect_url', pathname);
      return NextResponse.redirect(signInUrl);
    }
    return NextResponse.next();
  }

  // Default: treat as public. Anything that needs gating should be added to the
  // matchers above explicitly. No more global admin lockdown.
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
