// File: lib/onboarding/step-router.ts
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding step router (Phase 5c extraction)
// Purpose: Single source of truth for where a user belongs in the onboarding
//   flow given their profile state. Replaces duplicated decision logic in
//   app/onboarding/page.tsx and per-step page.tsx guards. Future phases
//   (5d vibe+foundations, 5e first-session) each add one branch here.

export interface OnboardingProfile {
  onboarded_at: string | null;
  relationship_stage: string | null;
  default_vibe: string | null;
  preferred_foundations: string[] | null;
  partner_user_id: string | null;
  partner_invite_code: string | null;
}

export type NextStep = {
  /** URL to redirect to, or `null` if the user belongs on the page they're already on. */
  path: string | null;
  /** Short tag for telemetry / debug logs. */
  reason: string;
};

/**
 * Decide where the user should be in onboarding. `currentPath` lets a page
 * call this in its server guard and only redirect if the answer is different
 * from the current location.
 *
 * Solo users skip step 3 (partner invite) since there's nobody to invite.
 * Step 4 (vibe + foundations) lands in PR 5d; until then both solo and
 * partner paths hand off to /dashboard with the skip flag.
 */
export function nextOnboardingStep(
  profile: OnboardingProfile | null,
  currentPath?: string
): NextStep {
  // No profile row (very edge case — Clerk webhook hasn't created it yet)
  // → send to /onboarding and let it create on first read of /api/user/status.
  if (!profile) {
    return decide('/onboarding', 'no-profile', currentPath);
  }

  if (profile.onboarded_at) {
    return decide('/dashboard', 'onboarded', currentPath);
  }

  // Step 1: Welcome — not satisfied until Step 2 commits relationship_stage
  if (!profile.relationship_stage) {
    return decide('/onboarding', 'needs-welcome', currentPath);
  }

  // Step 3: partner invite. Solo users skip. After 5d lands this branch will
  // forward to /onboarding/preferences instead of /dashboard.
  const partnerStepDone = !!profile.partner_user_id;
  const partnerStepSkippable = profile.relationship_stage === 'solo';

  if (!partnerStepDone && !partnerStepSkippable) {
    return decide('/onboarding/partner', 'needs-partner', currentPath);
  }

  // Step 4 (vibe + foundations) lands in 5d. Until then, dashboard with skip
  // flag so the dashboard nudge doesn't loop the user back to /onboarding.
  return decide('/dashboard?skip_onboarding=1', 'awaiting-5d', currentPath);
}

function decide(path: string, reason: string, currentPath?: string): NextStep {
  if (currentPath && stripQuery(path) === stripQuery(currentPath)) {
    return { path: null, reason: `${reason}-stay` };
  }
  return { path, reason };
}

function stripQuery(p: string): string {
  const i = p.indexOf('?');
  return i === -1 ? p : p.slice(0, i);
}
