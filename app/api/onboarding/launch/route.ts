// File: app/api/onboarding/launch/route.ts
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding launch API (Phase 5e)
// Purpose: Creates the user's first FlipSession row from their onboarding
//   picks (default_vibe, preferred_foundations, relationship_stage) so the
//   client can drop straight into the real Standard session. The launching
//   page calls this once and forwards everything to StandardActiveSession.
//   Idempotent in spirit: a refresh just mints a fresh session row — onboarding
//   happens once and a stray empty session row is harmless. Hard-refuses
//   already-onboarded users and missing-preference users with explicit reasons
//   so the client can route them correctly.

import { NextResponse } from 'next/server';
import { auth, clerkClient } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

export type LaunchFailureReason =
  | 'unauthorized'
  | 'profile_missing'
  | 'already_onboarded'
  | 'preferences_incomplete'
  | 'session_create_failed';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

function namesForStage(stage: string | null, firstName: string): string[] {
  switch (stage) {
    case 'solo':
      return [firstName || 'You'];
    case 'partner':
    case 'dating':
    case 'married_partnered':
      return [firstName || 'You', 'Your partner'];
    case 'friend':
      return [firstName || 'You', 'Your friend'];
    case 'family':
      return [firstName || 'You', 'Family'];
    case 'group':
      return [firstName || 'You', 'Friend'];
    default:
      return [firstName || 'You', 'Partner'];
  }
}

export async function POST() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json(
      { ok: false, reason: 'unauthorized' satisfies LaunchFailureReason },
      { status: 401 }
    );
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select(
      'onboarded_at, relationship_stage, default_vibe, preferred_foundations, full_name'
    )
    .eq('id', userId)
    .single();

  if (profileError || !profile) {
    console.error('[onboarding/launch] profile lookup failed:', profileError);
    return NextResponse.json(
      { ok: false, reason: 'profile_missing' satisfies LaunchFailureReason },
      { status: 404 }
    );
  }

  if (profile.onboarded_at) {
    return NextResponse.json(
      { ok: false, reason: 'already_onboarded' satisfies LaunchFailureReason },
      { status: 409 }
    );
  }

  const foundations: string[] = Array.isArray(profile.preferred_foundations)
    ? profile.preferred_foundations
    : [];
  const vibe = profile.default_vibe as 'chill' | 'bold' | 'wild' | null;

  if (!vibe || foundations.length === 0) {
    return NextResponse.json(
      { ok: false, reason: 'preferences_incomplete' satisfies LaunchFailureReason },
      { status: 412 }
    );
  }

  // Derive a friendly first name from Clerk when the profile.full_name is empty
  // (older accounts may not have a name stored on the profile row).
  let firstName = '';
  if (typeof profile.full_name === 'string' && profile.full_name.trim()) {
    firstName = profile.full_name.trim().split(/\s+/)[0];
  } else {
    try {
      const client = await clerkClient();
      const clerkUser = await client.users.getUser(userId);
      firstName = clerkUser.firstName || clerkUser.fullName?.split(/\s+/)[0] || 'You';
    } catch {
      firstName = 'You';
    }
  }

  const participantNames = namesForStage(profile.relationship_stage, firstName);
  const participantCount = participantNames.length;

  const { data: session, error: insertError } = await supabase
    .from('user_sessions')
    .insert({
      user_id: userId,
      session_name: `${participantNames.join(', ')} FlipSession`,
      context_type: 'standard',
      group_size: participantCount,
      participants: { names: participantNames },
      selected_foundations: foundations,
      current_vibe_level: vibe,
      questions_answered: 0,
      questions_loved: 0,
      questions_skipped: 0,
      completed: false,
      session_status: 'active',
      session_start: new Date().toISOString(),
    })
    .select('id')
    .single();

  if (insertError || !session) {
    console.error('[onboarding/launch] session insert failed:', insertError);
    return NextResponse.json(
      { ok: false, reason: 'session_create_failed' satisfies LaunchFailureReason },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    sessionId: session.id as string,
    foundations,
    vibe,
    participantNames,
    participantCount,
  });
}
