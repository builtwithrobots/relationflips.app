// File: middleware.ts
// Created: 2024-11-30
// Version: 1.0.0
// RelationFlips™ - Clerk Authentication Middleware

import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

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
]);

export default clerkMiddleware(async (auth, req) => {
  // Public routes accessible without auth
  if (isPublicRoute(req)) {
    return;
  }

  // All other routes require authentication
  await auth.protect();
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
