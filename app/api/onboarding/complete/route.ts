// File: app/api/onboarding/complete/route.ts
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding completion API (Phase 5e)
// Purpose: Fires when the user makes their first deliberate card flip in the
//   onboarding launch session. Sets profiles.onboarded_at = now() so the
//   dashboard nudge stops routing them back through /onboarding. Idempotent:
//   if onboarded_at is already set, returns ok without overwriting (so the
//   originally-onboarded timestamp stays correct).

import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { data: profile, error: readError } = await supabase
    .from('profiles')
    .select('onboarded_at')
    .eq('id', userId)
    .single();

  if (readError || !profile) {
    console.error('[onboarding/complete] profile lookup failed:', readError);
    return NextResponse.json({ ok: false, error: 'Profile not found' }, { status: 404 });
  }

  if (profile.onboarded_at) {
    return NextResponse.json({ ok: true, already_onboarded: true });
  }

  const now = new Date().toISOString();
  const { error: updateError } = await supabase
    .from('profiles')
    .update({ onboarded_at: now, updated_at: now })
    .eq('id', userId)
    .is('onboarded_at', null);

  if (updateError) {
    console.error('[onboarding/complete] update failed:', updateError);
    return NextResponse.json({ ok: false, error: 'Could not complete' }, { status: 500 });
  }

  return NextResponse.json({ ok: true, onboarded_at: now });
}
