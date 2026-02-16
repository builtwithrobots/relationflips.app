// File: app/api/admin/questions/hero-candidates/route.ts
// Created: 2026-02-16
// Version: 1.0.0
// RelationFlips™ - Hero Question Candidates API
// Purpose: Browse sandbox-curated questions grouped by foundation × vibe for hero selection

import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { auth, currentUser } from '@clerk/nextjs/server';

const FOUNDATIONS = [
  'trust', 'communication', 'intimacy', 'safety', 'boundaries',
  'respect', 'playfulness', 'vision', 'honesty', 'humor',
  'emotional_intelligence', 'integrity'
];

const FOUNDATION_DISPLAY: Record<string, string> = {
  trust: 'Trust',
  communication: 'Communication',
  intimacy: 'Intimacy',
  safety: 'Safety',
  boundaries: 'Boundaries',
  respect: 'Respect',
  playfulness: 'Playfulness',
  vision: 'Vision',
  honesty: 'Honesty',
  humor: 'Humor',
  emotional_intelligence: 'Emotional Intelligence',
  integrity: 'Integrity'
};

const VIBES = ['chill', 'bold', 'wild'] as const;

export async function GET() {
  try {
    // Admin auth check
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Fetch all sandbox-curated, published, non-directed questions
    const { data, error } = await supabase
      .from('questions')
      .select('id, question_text, foundation, vibe, character_count, combo_key, created_at')
      .eq('is_sandbox_curated', true)
      .eq('content_status', 'published')
      .or('directed.is.null,directed.neq.true')
      .order('foundation')
      .order('vibe');

    if (error) {
      console.error('Hero candidates fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch questions' }, { status: 500 });
    }

    // Group by foundation × vibe
    const grouped: Record<string, Record<string, Array<{
      id: string;
      question_text: string;
      character_count: number;
      combo_key: string | null;
      created_at: string;
    }>>> = {};

    for (const foundation of FOUNDATIONS) {
      grouped[foundation] = {};
      for (const vibe of VIBES) {
        grouped[foundation][vibe] = [];
      }
    }

    for (const q of data || []) {
      const f = q.foundation?.toLowerCase();
      const v = q.vibe?.toLowerCase();
      if (grouped[f] && grouped[f][v]) {
        grouped[f][v].push({
          id: q.id,
          question_text: q.question_text,
          character_count: q.character_count,
          combo_key: q.combo_key,
          created_at: q.created_at
        });
      }
    }

    // Build summary: how many candidates per slot
    const coverage: Array<{
      foundation: string;
      foundationDisplay: string;
      vibe: string;
      count: number;
    }> = [];

    for (const foundation of FOUNDATIONS) {
      for (const vibe of VIBES) {
        coverage.push({
          foundation,
          foundationDisplay: FOUNDATION_DISPLAY[foundation],
          vibe,
          count: grouped[foundation][vibe].length
        });
      }
    }

    const totalCandidates = (data || []).length;
    const filledSlots = coverage.filter(c => c.count > 0).length;
    const totalSlots = FOUNDATIONS.length * VIBES.length; // 36

    return NextResponse.json({
      summary: {
        totalCandidates,
        totalSlots,
        filledSlots,
        missingSlots: coverage.filter(c => c.count === 0).map(c => `${c.foundationDisplay} × ${c.vibe}`)
      },
      coverage,
      candidates: grouped
    });

  } catch (error) {
    console.error('Hero candidates error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
