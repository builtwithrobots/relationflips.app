#!/usr/bin/env node

/**
 * Generate Hero Questions from Beta Collection
 *
 * Picks 1 random sandbox-curated question per foundation × vibe (36 total)
 * and writes the result to data/hero-questions.ts
 *
 * Usage: node scripts/generate-hero-questions.js
 *
 * Requires: .env.local with NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
 */

const fs = require('fs');
const path = require('path');

// Load .env.local
const envPath = path.join(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx > 0) {
        const key = trimmed.slice(0, eqIdx).trim();
        const val = trimmed.slice(eqIdx + 1).trim();
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
  }
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('❌ Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  console.error('   Make sure .env.local exists with these variables.');
  process.exit(1);
}

const FOUNDATIONS = [
  'trust', 'safety', 'boundaries', 'communication', 'respect',
  'intimacy', 'playfulness', 'humor', 'vision', 'honesty',
  'emotional_intelligence', 'integrity'
];

const FOUNDATION_DISPLAY = {
  trust: 'Trust',
  safety: 'Safety',
  boundaries: 'Boundaries',
  communication: 'Communication',
  respect: 'Respect',
  intimacy: 'Intimacy',
  playfulness: 'Playfulness',
  humor: 'Humor',
  vision: 'Vision',
  honesty: 'Honesty',
  emotional_intelligence: 'Emotional Intelligence',
  integrity: 'Integrity'
};

const VIBES = ['chill', 'bold', 'wild'];

async function main() {
  console.log('🎯 Generating hero questions from beta collection...\n');

  // Fetch all sandbox-curated, published, non-directed questions via REST API
  const params = new URLSearchParams({
    select: 'id,question_text,foundation,vibe',
    is_sandbox_curated: 'eq.true',
    content_status: 'eq.published',
    or: '(directed.is.null,directed.neq.true)',
  });

  const res = await fetch(`${SUPABASE_URL}/rest/v1/questions?${params}`, {
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
    },
  });

  if (!res.ok) {
    console.error('❌ Supabase query failed:', res.status, await res.text());
    process.exit(1);
  }

  const allQuestions = await res.json();
  console.log(`📦 Found ${allQuestions.length} sandbox-curated questions total\n`);

  // Group by foundation × vibe
  const grouped = {};
  for (const f of FOUNDATIONS) {
    grouped[f] = {};
    for (const v of VIBES) {
      grouped[f][v] = [];
    }
  }

  for (const q of allQuestions) {
    const f = (q.foundation || '').toLowerCase();
    const v = (q.vibe || '').toLowerCase();
    if (grouped[f] && grouped[f][v]) {
      grouped[f][v].push(q);
    }
  }

  // Pick 1 random per slot
  const selected = [];
  const missing = [];

  for (const f of FOUNDATIONS) {
    for (const v of VIBES) {
      const candidates = grouped[f][v];
      const display = FOUNDATION_DISPLAY[f];
      if (candidates.length === 0) {
        missing.push(`${display} × ${v}`);
        console.warn(`⚠️  No candidates for ${display} × ${v}`);
      } else {
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        selected.push({
          id: pick.id,
          question: pick.question_text,
          foundation: display,
          vibe: v
        });
        console.log(`✅ ${display} × ${v}: "${pick.question_text.slice(0, 60)}..."`);
      }
    }
  }

  console.log(`\n📊 Selected: ${selected.length}/36`);
  if (missing.length > 0) {
    console.warn(`⚠️  Missing ${missing.length} slots: ${missing.join(', ')}`);
  }

  // Generate file content
  const escapeQuote = (s) => s.replace(/'/g, "\\'");

  let content = `// File: data/hero-questions.ts
// Created: 2026-01-27
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Hero Section Demo Questions
// CHANGE v2.0.0: Sourced from curated beta collection by DB ID
// ${selected.length} questions sourced from sandbox-curated beta collection

import type { VibeLevel } from '@/components/universal-flip-card/types';

export interface HeroQuestion {
  id: string;
  question: string;
  foundation: string;
  vibe: VibeLevel;
}

export const HERO_QUESTIONS: HeroQuestion[] = [\n`;

  let currentFoundation = '';
  for (const q of selected) {
    if (q.foundation !== currentFoundation) {
      currentFoundation = q.foundation;
      content += `\n  // ================================================================\n`;
      content += `  // ${currentFoundation.toUpperCase()}\n`;
      content += `  // ================================================================\n`;
    }
    content += `  {\n`;
    content += `    id: '${q.id}',\n`;
    content += `    question: '${escapeQuote(q.question)}',\n`;
    content += `    foundation: '${q.foundation}',\n`;
    content += `    vibe: '${q.vibe}'\n`;
    content += `  },\n`;
  }

  content += `];

/**
 * Shuffle array using Fisher-Yates algorithm
 * Returns a new shuffled array without modifying the original
 */
export function shuffleQuestions(questions: HeroQuestion[]): HeroQuestion[] {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Get questions filtered by vibe
 */
export function getQuestionsByVibe(vibe: VibeLevel): HeroQuestion[] {
  return HERO_QUESTIONS.filter(q => q.vibe === vibe);
}
`;

  // Write the file
  const outPath = path.join(process.cwd(), 'data', 'hero-questions.ts');
  fs.writeFileSync(outPath, content, 'utf-8');
  console.log(`\n✨ Written to ${outPath}`);
  console.log(`   ${selected.length} questions (${FOUNDATIONS.length} foundations × ${VIBES.length} vibes)`);
}

main().catch((err) => {
  console.error('❌ Fatal error:', err);
  process.exit(1);
});
