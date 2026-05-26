// File: app/api/onboarding/profile/route.ts
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding profile API
// Purpose: Step 2 writes profiles.relationship_stage. Authenticated route; gated by
//   middleware. Validates the input against the small allowlist used by the UI tiles
//   so we never store unknown values.

import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const ALLOWED_STAGES = ['partner', 'friend', 'family', 'solo', 'group'] as const;
type Stage = (typeof ALLOWED_STAGES)[number];

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const stage = (body as { relationship_stage?: string } | null)?.relationship_stage;
  if (typeof stage !== 'string' || !ALLOWED_STAGES.includes(stage as Stage)) {
    return NextResponse.json(
      { error: 'relationship_stage must be one of: ' + ALLOWED_STAGES.join(', ') },
      { status: 400 }
    );
  }

  const { error } = await supabase
    .from('profiles')
    .update({
      relationship_stage: stage,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId);

  if (error) {
    console.error('[onboarding/profile] update failed:', error);
    return NextResponse.json({ error: 'Could not save profile' }, { status: 500 });
  }

  return NextResponse.json({ ok: true, relationship_stage: stage });
}
