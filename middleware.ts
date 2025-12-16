// File: middleware.ts
// Created: 2024-11-30
// Version: 1.8.0
// Last Version: 1.7.0
// RelationFlips™ - Middleware with IP Whitelist + Admin Protection (JWT Template)
// CHANGES v1.8.0: Added IP whitelist protection for dev mode (blocks non-whitelisted IPs)

import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// ================================================================
// IP WHITELIST PROTECTION
// ================================================================

function checkIPWhitelist(request: NextRequest): NextResponse | null {
  // Only enforce in dev mode
  const devMode = process.env.NEXT_PUBLIC_DEV_MODE === 'true';
  if (!devMode) return null;

  // Allow the blocked page itself (avoid redirect loop)
  if (request.nextUrl.pathname === '/blocked') {
    return null;
  }

  // Get allowed IPs from environment
  const allowedIPs = process.env.ALLOWED_IPS?.split(',').map(ip => ip.trim()) || [];
  
  // Get visitor's real IP (Vercel provides these headers)
  const forwardedFor = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  
  // x-forwarded-for can be comma-separated, take the first one
  const visitorIP = forwardedFor 
    ? forwardedFor.split(',')[0].trim()
    : realIP || 'unknown';

  console.log('🔒 IP Check:', {
    visitorIP,
    allowedIPs,
    devMode,
    path: request.nextUrl.pathname
  });

  // Check if visitor IP is in whitelist
  if (!allowedIPs.includes(visitorIP)) {
    console.log('❌ IP blocked:', visitorIP);
    return NextResponse.redirect(new URL('/blocked', request.url));
  }

  console.log('✅ IP allowed:', visitorIP);
  return null; // Allow through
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
  '/blocked',  // Allow blocked page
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
    
    // Check admin status using JWT template (same as layout.tsx)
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
      // Redirect non-admins away from admin routes
      return NextResponse.redirect(new URL('/', request.url));
    }
    
    console.log('✅ Middleware: Admin access granted');
  }
  
  // Protect all non-public routes
  // BUT: Let 404s happen naturally instead of redirecting
  if (!isPublicRoute(request)) {
    // Only protect routes that actually exist
    // This prevents CORS issues on 404 pages
    try {
      await auth.protect();
    } catch (error) {
      // If auth fails, let Next.js handle the 404 naturally
      // instead of trying to redirect via fetch
      return NextResponse.next();
    }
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
