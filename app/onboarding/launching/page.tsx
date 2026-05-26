// File: app/onboarding/launching/page.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding Step 5 page (first session handoff)
// Purpose: Server guard via the canonical step router. Renders the launching
//   client which calls /api/onboarding/launch then drops the user into a real
//   StandardActiveSession. The first card tap fires /api/onboarding/complete.

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import {
  nextOnboardingStep,
  type OnboardingProfile,
} from '@/lib/onboarding/step-router';
import { OnboardingLaunch } from './_components/OnboardingLaunch';

export const dynamic = 'force-dynamic';

export default async function OnboardingLaunchingPage() {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in?redirect_url=%2Fonboarding%2Flaunching');

  const supabase = await createServerSupabaseClient();
  const { data: profile } = await supabase
    .from('profiles')
    .select(
      'onboarded_at, relationship_stage, default_vibe, preferred_foundations, partner_user_id, partner_invite_code'
    )
    .eq('id', userId)
    .single();

  const next = nextOnboardingStep(profile as OnboardingProfile | null, '/onboarding/launching');
  if (next.path) redirect(next.path);

  return <OnboardingLaunch />;
}
