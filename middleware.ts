// File: middleware.ts
// Created: 2024-11-30
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Clerk Authentication + Temporary Password Protection
// CHANGES v1.1.0: Added site-wide password gate (remove before launch)

import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from 'next/server';

const PASSWORD = process.env.SITE_PASSWORD || 'relationflips2025';

const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/about',
  '/pricing',
  '/privacy-policy',
  '/terms-of-service',
  '/cookie-policy',
  '/contact',
  '/api/stripe/webhook',
  '/api/gdpr/consent',
  '/site-login',
  '/api/site-auth',
]);

export default clerkMiddleware(async (auth, req) => {
  // Check site password first
  const authCookie = req.cookies.get('site-auth');
  if (authCookie?.value !== PASSWORD && !req.nextUrl.pathname.startsWith('/site-login') && !req.nextUrl.pathname.startsWith('/api/site-auth')) {
    return NextResponse.redirect(new URL('/site-login', req.url));
  }

  // Public routes accessible without Clerk auth
  if (isPublicRoute(req)) {
    return;
  }

  // All other routes require Clerk authentication
  await auth.protect();
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
