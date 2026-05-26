// File: app/onboarding/page.tsx
// Created: 2026-05-26
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Onboarding Entry (Step Router)
// CHANGES v3.0.0: Phase 5c. Delegates step routing to lib/onboarding/step-router
//   so the partner step (and future 5d/5e steps) live in one place. Welcome is
//   still the only step rendered inline here — every other step has its own page.
// CHANGES v2.0.0: Phase 5b. Resume routing inline (now extracted).

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import {
  nextOnboardingStep,
  type OnboardingProfile,
} from '@/lib/onboarding/step-router';
import { OnboardingWelcome } from './_components/OnboardingWelcome';

export const dynamic = 'force-dynamic';

export default async function OnboardingPage() {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in?redirect_url=%2Fonboarding');

  const supabase = await createServerSupabaseClient();
  const { data: profile } = await supabase
    .from('profiles')
    .select(
      'onboarded_at, relationship_stage, default_vibe, preferred_foundations, partner_user_id, partner_invite_code'
    )
    .eq('id', userId)
    .single();

  const next = nextOnboardingStep(profile as OnboardingProfile | null, '/onboarding');
  if (next.path) redirect(next.path);

  return <OnboardingWelcome />;
}
