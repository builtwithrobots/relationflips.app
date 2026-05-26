// File: app/api/onboarding/preferences/route.ts
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding preferences API (Phase 5d)
// Purpose: Step 4 writes profiles.default_vibe and profiles.preferred_foundations.
//   Accepts either field independently so the client can save-as-you-go (vibe
//   commits on tap, foundations commit on Continue) without two endpoints.
//   Both arrive validated against canonical allowlists — anything else is rejected.

import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import { FOUNDATIONS } from '@/lib/constants/foundations';

const ALLOWED_VIBES = ['chill', 'bold', 'wild'] as const;
type Vibe = (typeof ALLOWED_VIBES)[number];

const ALLOWED_FOUNDATION_IDS = new Set(Object.keys(FOUNDATIONS));
const MAX_FOUNDATIONS = 3;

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

  const input = (body ?? {}) as {
    default_vibe?: unknown;
    preferred_foundations?: unknown;
  };

  const update: { default_vibe?: Vibe; preferred_foundations?: string[]; updated_at: string } = {
    updated_at: new Date().toISOString(),
  };

  if (input.default_vibe !== undefined) {
    if (
      typeof input.default_vibe !== 'string' ||
      !ALLOWED_VIBES.includes(input.default_vibe as Vibe)
    ) {
      return NextResponse.json(
        { error: 'default_vibe must be one of: ' + ALLOWED_VIBES.join(', ') },
        { status: 400 }
      );
    }
    update.default_vibe = input.default_vibe as Vibe;
  }

  if (input.preferred_foundations !== undefined) {
    if (!Array.isArray(input.preferred_foundations)) {
      return NextResponse.json(
        { error: 'preferred_foundations must be an array of foundation ids' },
        { status: 400 }
      );
    }
    if (input.preferred_foundations.length > MAX_FOUNDATIONS) {
      return NextResponse.json(
        { error: `preferred_foundations may contain at most ${MAX_FOUNDATIONS} entries` },
        { status: 400 }
      );
    }
    const ids: string[] = [];
    for (const id of input.preferred_foundations) {
      if (typeof id !== 'string' || !ALLOWED_FOUNDATION_IDS.has(id)) {
        return NextResponse.json(
          { error: 'preferred_foundations contains an unknown foundation id' },
          { status: 400 }
        );
      }
      if (!ids.includes(id)) ids.push(id);
    }
    update.preferred_foundations = ids;
  }

  if (update.default_vibe === undefined && update.preferred_foundations === undefined) {
    return NextResponse.json(
      { error: 'Provide default_vibe and/or preferred_foundations' },
      { status: 400 }
    );
  }

  const { error } = await supabase.from('profiles').update(update).eq('id', userId);

  if (error) {
    console.error('[onboarding/preferences] update failed:', error);
    return NextResponse.json({ error: 'Could not save preferences' }, { status: 500 });
  }

  return NextResponse.json({
    ok: true,
    default_vibe: update.default_vibe ?? null,
    preferred_foundations: update.preferred_foundations ?? null,
  });
}
