// File: lib/telemetry/events.ts
// Created: 2026-05-26
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Typed telemetry layer
// CHANGES v1.2.0: Phase 5e. Added launch + first-flip + completion events.
// CHANGES v1.1.0: Phase 5d. Added vibe + foundation preference events.
// Purpose: Centralized, type-safe wrapper over posthog-js so call sites
//   reference named events with typed properties instead of magic strings.
//   Future phases add to the `Events` map; misnamed events fail typecheck.
//
// Usage (client component):
//   import { track } from '@/lib/telemetry/events';
//   track('partner_invite_copied', {});
//
// Server-side capture lives separately in lib/posthog-server.ts (singleton).

'use client';

import posthog from 'posthog-js';
import type { ClaimFailureReason } from '@/lib/partner-invite';

export type Events = {
  // Onboarding step 1 (Welcome) — added by future PR
  onboarding_welcome_card_flipped: Record<string, never>;

  // Onboarding step 2 (Profile) — added by future PR
  onboarding_profile_selected: { relationship_stage: string };

  // Onboarding step 3 (Partner invite) — this PR
  onboarding_partner_invite_viewed: { regenerated_already: boolean };
  onboarding_partner_invite_generated: { regenerated: boolean };
  onboarding_partner_invite_copied: Record<string, never>;
  onboarding_partner_invite_sms_opened: Record<string, never>;
  onboarding_partner_invite_regenerated: Record<string, never>;
  onboarding_partner_invite_skipped: Record<string, never>;

  // Claim flow (public /join/[code])
  partner_join_viewed: { signed_in: boolean };
  partner_join_claim_attempted: Record<string, never>;
  partner_join_claim_succeeded: { partner_id: string };
  partner_join_claim_failed: { reason: ClaimFailureReason };

  // Onboarding step 4 (Preferences — vibe + foundations) — Phase 5d
  onboarding_preferences_viewed: Record<string, never>;
  onboarding_vibe_selected: { vibe: 'chill' | 'bold' | 'wild' };
  onboarding_foundation_toggled: {
    foundation: string;
    action: 'add' | 'remove';
    selected_count: number;
  };
  onboarding_preferences_completed: {
    vibe: 'chill' | 'bold' | 'wild';
    foundations: string[];
  };

  // Onboarding step 5 (Launching — first session handoff) — Phase 5e
  onboarding_launching_viewed: Record<string, never>;
  onboarding_session_created: { session_id: string };
  onboarding_launch_failed: {
    reason:
      | 'unauthorized'
      | 'profile_missing'
      | 'already_onboarded'
      | 'preferences_incomplete'
      | 'session_create_failed';
  };
  onboarding_first_card_flipped: Record<string, never>;
};

/**
 * Fire a PostHog event. Safe to call before PostHog has initialized — the
 * `posthog.capture` function buffers internally.
 */
export function track<K extends keyof Events>(name: K, properties: Events[K]): void {
  if (typeof window === 'undefined') return;
  try {
    posthog.capture(name, properties as Record<string, unknown>);
  } catch (err) {
    // Telemetry failures should never break the UI.
    console.warn('[telemetry] capture failed:', name, err);
  }
}
