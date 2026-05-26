// File: app/onboarding/page.tsx
// Created: 2026-05-26
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Onboarding Entry (Step Router)
// CHANGES v2.0.0: Phase 5b. Resume routing — read profile state and forward to the
//   right step. Welcome is step 1; once relationship_stage is set we send the user
//   on to step 2 (which currently routes through /onboarding/profile, the canonical
//   URL for step 2). Future steps add to this ladder as PRs 5c–5e land.

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { OnboardingWelcome } from './_components/OnboardingWelcome';

export const dynamic = 'force-dynamic';

export default async function OnboardingPage() {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in?redirect_url=%2Fonboarding');

  const supabase = await createServerSupabaseClient();
  const { data: profile } = await supabase
    .from('profiles')
    .select('onboarded_at, relationship_stage, default_vibe, preferred_foundations')
    .eq('id', userId)
    .single();

  // Already onboarded → straight to dashboard
  if (profile?.onboarded_at) {
    redirect('/dashboard');
  }

  // Resume routing — send the user to the first incomplete step.
  // Step 1 = Welcome (this page).
  // Step 2 = /onboarding/profile (writes relationship_stage).
  // Steps 3-5 land in PRs 5c-5e and will be added here as they ship.
  if (profile?.relationship_stage) {
    // Step 2 done. Eventually: redirect('/onboarding/partner') or /preferences.
    // Until those exist, hand off to dashboard with the skip flag so the nudge
    // doesn't loop them back here.
    redirect('/dashboard?skip_onboarding=1');
  }

  return <OnboardingWelcome />;
}
