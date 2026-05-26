// File: app/onboarding/profile/page.tsx
// Created: 2026-05-26
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Onboarding Step 2 page (relationship stage)
// CHANGES v2.0.0: Phase 5c. Uses lib/onboarding/step-router for guard logic.

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import {
  nextOnboardingStep,
  type OnboardingProfile,
} from '@/lib/onboarding/step-router';
import { OnboardingProfileStep } from '../_components/OnboardingProfileStep';

export const dynamic = 'force-dynamic';

export default async function OnboardingProfilePage() {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in?redirect_url=%2Fonboarding%2Fprofile');

  const supabase = await createServerSupabaseClient();
  const { data: profile } = await supabase
    .from('profiles')
    .select(
      'onboarded_at, relationship_stage, default_vibe, preferred_foundations, partner_user_id, partner_invite_code'
    )
    .eq('id', userId)
    .single();

  // The step router will redirect anyone past step 2 to their correct page.
  // The "needs-welcome" branch sends users to /onboarding which renders Welcome.
  const next = nextOnboardingStep(profile as OnboardingProfile | null, '/onboarding/profile');
  if (next.path) redirect(next.path);

  return <OnboardingProfileStep />;
}
