// File: lib/posthog-server.ts
// Created: 2026-01-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - PostHog Node.js Server Singleton
// PURPOSE: Server-side error tracking and analytics

import { PostHog } from 'posthog-node';

let posthogInstance: PostHog | null = null;

export function getPostHogServer(): PostHog {
  if (!posthogInstance) {
    posthogInstance = new PostHog(
      process.env.NEXT_PUBLIC_POSTHOG_KEY!,
      {
        host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
        flushAt: 1,
        flushInterval: 0,
      }
    );
  }

  return posthogInstance;
}
