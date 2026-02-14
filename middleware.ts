// File: middleware.ts
// Created: 2024-12-16
// Version: 2.4.0
// Last Version: 2.3.0
// RelationFlips™ - Pre-Release Admin-Only Middleware
// CHANGES v2.4.0: Use Clerk session claims for admin check (fast), Supabase as fallback
// CHANGES v2.3.0: Allow authenticated users to access early adopter routes (/flipsession-beta)
// CHANGES v2.2.0: Allow authenticated users to access user API routes (/api/user/*, /api/checkout/*, /api/trial/*)
// CHANGES v2.1.0: Fixed admin check to use Supabase instead of broken Clerk JWT template
// CHANGES v2.0.0: Restrict all routes to admin-only except landing, waitlist, and auth pages

import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// ================================================================
// SUPABASE CLIENT FOR ROLE CHECKING
// ================================================================

const getSupabase = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.error('❌ Middleware: Missing Supabase credentials');
    return null;
  }

  return createClient(url, key);
};

// Check if user is admin - uses Clerk session claims first (fast), Supabase as fallback
async function checkIsAdmin(userId: string, sessionClaims?: Record<string, unknown> | null): Promise<boolean> {
  // 1. Check Clerk session claims first (no DB round-trip, matches auth-helpers.ts)
  if (sessionClaims?.user_role === 'admin') {
    console.log('✅ Middleware: Admin confirmed via session claims');
    return true;
  }

  // 2. Fallback to Supabase profiles table
  try {
    const supabase = getSupabase();
    if (!supabase) return false;

    const { data: user, error } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();

    if (error || !user) {
      console.log('⚠️ Middleware: User not found in database:', userId);
      return false;
    }

    if (user.role === 'admin') {
      console.log('✅ Middleware: Admin confirmed via Supabase fallback');
      return true;
    }

    return false;
  } catch (error) {
    console.error('❌ Middleware: Error checking admin status:', error);
    return false;
  }
}

// ================================================================
// IP WHITELIST PROTECTION
// ================================================================

// Get IP from request headers (works with proxies/load balancers)
function getClientIp(request: NextRequest): string {
  // Check X-Forwarded-For first (Cloudflare, proxies, load balancers)
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    // X-Forwarded-For can be a comma-separated list; take the first one
    return forwardedFor.split(',')[0].trim();
  }

  // Check X-Real-IP (some proxies use this)
  const realIp = request.headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }

  // Fallback (Vercel always provides X-Forwarded-For)
  return 'unknown';
}

function checkIPWhitelist(request: NextRequest): NextResponse | null {
  // ================================================================
  // IP BLOCKING DISABLED
  // ================================================================
  // Old system redirected all non-whitelisted IPs to /blocked page
  //
  // NEW APPROACH:
  // - Everyone can access the site and see the pre-release landing page
  // - Users sign up via Clerk and join the waitlist
  // - Optional: Whitelisted IPs can click the logo to bypass landing page
  //   (See /app/api/auth/ip-check/route.ts and PreReleaseHeader.tsx)
  //
  // To re-enable IP blocking:
  // 1. Uncomment the code in git history (commit before this change)
  // 2. Set NEXT_PUBLIC_DEV_MODE=true in environment variables
  // 3. Set ALLOWED_IPS=ip1,ip2,ip3 in environment variables
  // ================================================================

  return null; // Allow all traffic through
}

// ================================================================
// CLERK AUTHENTICATION & PRE-RELEASE RESTRICTIONS
// ================================================================

// Routes accessible without authentication (public to all)
const isPublicRoute = createRouteMatcher([
  '/',
  '/waitlist', // Public marketing landing page
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/webhooks(.*)',
  '/api/auth/ip-check', // IP whitelist check API (must be public - called before auth)
  '/api/questions/landing', // Public API for hero component questions
  '/api/animation-theme/config/(.*)', // Public API for animation configs
]);

// Routes accessible to authenticated non-admin users (pre-release holding area)
const isLaunchUpdatesRoute = createRouteMatcher([
  '/launch-updates',
]);

// Routes accessible to early adopters (requires authentication + early adopter status check in page)
const isEarlyAdopterRoute = createRouteMatcher([
  '/flipsession-beta(.*)',
]);

// API routes that authenticated users can access (not admin-only)
const isUserApiRoute = createRouteMatcher([
  '/api/user/status',
  '/api/checkout/(.*)',
  '/api/trial/(.*)',
  '/api/feedback/submit', // User feedback submission
  '/api/admin/fix-early-adopter', // Temporary fix for webhook failures
  '/api/sessions/create-standard', // Sandbox session creation for early adopters
  '/api/questions/sandbox', // Sandbox question loading for early adopters
  '/api/newsletter/subscribe', // Newsletter opt-in from /launch-updates
]);

// All other routes require admin access during pre-release
// (After launch, remove this restriction and use isPublicRoute for marketing pages)

export default clerkMiddleware(async (auth, request) => {
  // FIRST: Check IP whitelist (before any Clerk auth)
  const ipCheck = checkIPWhitelist(request);
  if (ipCheck) return ipCheck;

  // THEN: Continue with Clerk authentication
  const { userId, sessionClaims } = await auth();
  const pathname = request.nextUrl.pathname;

  // Allow public routes (no auth required)
  if (isPublicRoute(request)) {
    // Special case: Redirect non-admins visiting / to /waitlist
    if (pathname === '/') {
      if (!userId) {
        // Not authenticated → redirect to /waitlist
        return NextResponse.redirect(new URL('/waitlist', request.url));
      }

      // Check if user is admin (session claims first, Supabase fallback)
      const isAdmin = await checkIsAdmin(userId, sessionClaims);

      // Non-admin authenticated user → redirect to /waitlist
      if (!isAdmin) {
        return NextResponse.redirect(new URL('/waitlist', request.url));
      }
    }

    return NextResponse.next();
  }

  // Special handling for user API routes: allow any authenticated user
  if (isUserApiRoute(request)) {
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    // Authenticated user → allow access to user API routes
    console.log('✅ Middleware: Authenticated user accessing user API:', pathname);
    return NextResponse.next();
  }

  // Special handling for launch-updates: allow whitelisted IPs even without auth
  if (isLaunchUpdatesRoute(request)) {
    if (!userId) {
      // Check if IP is whitelisted
      const clientIp = getClientIp(request);
      const whitelist = process.env.IP_WHITELIST?.split(',').map(ip => ip.trim()) || [];
      const isWhitelisted = whitelist.includes(clientIp) ||
                           whitelist.includes('*') ||
                           clientIp === '127.0.0.1' ||
                           clientIp === '::1';

      if (isWhitelisted) {
        console.log('✅ Middleware: Whitelisted IP accessing /launch-updates without auth:', clientIp);
        return NextResponse.next();
      }

      // Not whitelisted and not authenticated → redirect to sign-in
      const signInUrl = new URL('/sign-in', request.url);
      signInUrl.searchParams.set('redirect_url', pathname);
      return NextResponse.redirect(signInUrl);
    }

    // User is authenticated → allow access to launch-updates
    return NextResponse.next();
  }

  // Special handling for early adopter routes: allow authenticated users (page will check early adopter status)
  if (isEarlyAdopterRoute(request)) {
    if (!userId) {
      // Not authenticated → redirect to sign-in
      const signInUrl = new URL('/sign-in', request.url);
      signInUrl.searchParams.set('redirect_url', pathname);
      return NextResponse.redirect(signInUrl);
    }

    // User is authenticated → allow access (page will verify early adopter status)
    console.log('✅ Middleware: Authenticated user accessing early adopter route:', pathname);
    return NextResponse.next();
  }

  // All other routes require authentication
  if (!userId) {
    // Redirect to sign-in for unauthenticated users
    const signInUrl = new URL('/sign-in', request.url);
    signInUrl.searchParams.set('redirect_url', pathname);
    return NextResponse.redirect(signInUrl);
  }

  // For all other routes, check if user is admin (session claims first, Supabase fallback)
  const isAdmin = await checkIsAdmin(userId, sessionClaims);

  console.log('🔍 Middleware Admin Check:', {
    userId,
    isAdmin,
    requestPath: pathname
  });

  // PRE-RELEASE RESTRICTION: Only admins can access routes beyond public routes
  if (!isAdmin) {
    console.log('❌ Middleware: Non-admin user attempting to access:', pathname);
    console.log('   Redirecting to /launch-updates');
    return NextResponse.redirect(new URL('/launch-updates', request.url));
  }

  console.log('✅ Middleware: Admin access granted to:', pathname);
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
