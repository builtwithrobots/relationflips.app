// File: app/onboarding/partner/page.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding Step 3 page (partner invite)
// Purpose: Server guard + render. Generates an invite code on first visit
//   if one doesn't exist yet. Delegates step routing to lib/onboarding/step-router.

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { nextOnboardingStep, type OnboardingProfile } from '@/lib/onboarding/step-router';
import { generateOrRefreshCodeFor, formatJoinUrl } from '@/lib/partner-invite';
import { OnboardingPartnerStep } from '../_components/OnboardingPartnerStep';

export const dynamic = 'force-dynamic';

export default async function OnboardingPartnerPage() {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in?redirect_url=%2Fonboarding%2Fpartner');

  const supabase = await createServerSupabaseClient();
  const { data: profile } = await supabase
    .from('profiles')
    .select(
      'onboarded_at, relationship_stage, default_vibe, preferred_foundations, partner_user_id, partner_invite_code'
    )
    .eq('id', userId)
    .single();

  // Honor the canonical step router — sends elsewhere if user belongs elsewhere.
  const next = nextOnboardingStep(profile as OnboardingProfile | null, '/onboarding/partner');
  if (next.path) redirect(next.path);

  // First visit to this step → mint a code so the UI has something to show.
  let code = profile?.partner_invite_code ?? null;
  if (!code) {
    try {
      code = await generateOrRefreshCodeFor(userId);
    } catch (err) {
      console.error('[onboarding/partner] initial code gen failed:', err);
      // Render the step anyway with null — client can retry via the action.
    }
  }

  return (
    <OnboardingPartnerStep
      initialCode={code}
      initialJoinUrl={code ? formatJoinUrl(code) : null}
    />
  );
}
