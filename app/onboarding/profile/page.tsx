// File: app/onboarding/profile/page.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding Step 2 page
// Purpose: Server page guards auth + already-onboarded state, then renders the
//   relationship-stage tap-tiles. The selection writes to DB via
//   /api/onboarding/profile and advances.

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { OnboardingProfileStep } from '../_components/OnboardingProfileStep';

export const dynamic = 'force-dynamic';

export default async function OnboardingProfilePage() {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in?redirect_url=%2Fonboarding%2Fprofile');

  const supabase = await createServerSupabaseClient();
  const { data: profile } = await supabase
    .from('profiles')
    .select('onboarded_at')
    .eq('id', userId)
    .single();

  if (profile?.onboarded_at) {
    redirect('/dashboard');
  }

  return <OnboardingProfileStep />;
}
