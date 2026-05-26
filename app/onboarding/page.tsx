// File: app/onboarding/page.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding Entry (Step Router)
// Purpose: Read profile state, send user to the right step. New users see step 1.
//   Once onboarded_at is set, kick to /dashboard so they don't re-enter the flow.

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

  // Step 1: Welcome. Subsequent PRs (5b, 5c, 5d, 5e) wire the rest.
  return <OnboardingWelcome />;
}
