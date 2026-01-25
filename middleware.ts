// File: middleware.ts
// Created: 2024-12-16
// Version: 1.9.1
// Last Version: 1.9.0
// RelationFlips™ - Middleware with IP Whitelist + Admin Protection + Webhook Exclusion
// CHANGES v1.9.1: Exclude /api/webhooks/* from IP whitelist (Stripe/Clerk use signature verification)

import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// ================================================================
// IP WHITELIST PROTECTION
// ================================================================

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
// CLERK AUTHENTICATION
// ================================================================

// Public routes that don't require authentication
const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/features',
  '/pricing',
  '/about',
  '/api/webhooks(.*)',
  '/api/auth/ip-check', // IP whitelist check API (must be public - called before auth)
  '/blocked',
  // These pages don't exist yet, but links reference them
  '/docs',
  '/community',
  '/terms-of-service',
  '/contact',
  '/faq',
  '/help',
  '/privacy-policy',
]);

// Admin routes that require admin role
const isAdminRoute = createRouteMatcher([
  '/admin(.*)',
  '/rfadmin(.*)',
]);

export default clerkMiddleware(async (auth, request) => {
  // FIRST: Check IP whitelist (before any Clerk auth)
  const ipCheck = checkIPWhitelist(request);
  if (ipCheck) return ipCheck;

  // THEN: Continue with Clerk authentication
  const { userId, getToken } = await auth();
  
  // Check if route is admin route
  if (isAdminRoute(request)) {
    // Require authentication
    if (!userId) {
      const signInUrl = new URL('/sign-in', request.url);
      signInUrl.searchParams.set('redirect_url', request.url);
      return NextResponse.redirect(signInUrl);
    }
    
    // Check admin status using JWT template
    let isAdmin = false;
    
    try {
      // Get JWT token using our custom template
      const token = await getToken({ template: 'rf-defaultv2' });
      
      if (token) {
        // Decode the JWT to get the claims
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
          Buffer.from(base64, 'base64')
            .toString('utf-8')
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
        
        const claims = JSON.parse(jsonPayload);
        isAdmin = claims.role === 'admin';
        
        console.log('🔍 Middleware Admin Check:', {
          userId,
          role: claims.role,
          isAdmin,
          requestPath: request.nextUrl.pathname
        });
      }
    } catch (error) {
      console.error('❌ Middleware JWT decode error:', error);
    }
    
    if (!isAdmin) {
      console.log('❌ Middleware: Access denied - not admin');
      return NextResponse.redirect(new URL('/', request.url));
    }
    
    console.log('✅ Middleware: Admin access granted');
  }
  
  // Protect all non-public routes
  if (!isPublicRoute(request)) {
    // ✅ FIXED: Let auth.protect() handle authentication properly
    // Don't catch errors - let Clerk redirect to sign-in if needed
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
