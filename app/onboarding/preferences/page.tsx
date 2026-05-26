// File: app/onboarding/preferences/page.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding Step 4 page (vibe + foundations)
// Purpose: Server guard + render. Delegates step routing to lib/onboarding/step-router
//   so users who haven't completed earlier steps get sent back, and users who've
//   already filled preferences advance to step 5.

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import {
  nextOnboardingStep,
  type OnboardingProfile,
} from '@/lib/onboarding/step-router';
import { OnboardingPreferencesStep } from '../_components/OnboardingPreferencesStep';

export const dynamic = 'force-dynamic';

export default async function OnboardingPreferencesPage() {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in?redirect_url=%2Fonboarding%2Fpreferences');

  const supabase = await createServerSupabaseClient();
  const { data: profile } = await supabase
    .from('profiles')
    .select(
      'onboarded_at, relationship_stage, default_vibe, preferred_foundations, partner_user_id, partner_invite_code'
    )
    .eq('id', userId)
    .single();

  const next = nextOnboardingStep(profile as OnboardingProfile | null, '/onboarding/preferences');
  if (next.path) redirect(next.path);

  return (
    <OnboardingPreferencesStep
      initialVibe={(profile?.default_vibe as 'chill' | 'bold' | 'wild' | null) ?? null}
      initialFoundations={profile?.preferred_foundations ?? []}
    />
  );
}
