// File: lib/partner-invite.ts
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Partner-invite domain logic (Phase 5c)
// Purpose: Pure-ish helpers for the partner-invite flow. Code generation,
//   URL formatting, parsing, and the orchestrated claim that wraps the
//   atomic Postgres RPC `link_partners`. Server actions and route handlers
//   are thin wrappers around these.

import { customAlphabet } from 'nanoid';
import { createServerSupabaseClient } from '@/lib/supabase/server';

// Code alphabet excludes visually-ambiguous characters (0, O, 1, I, L).
// 8 chars × 32-char alphabet = 32^8 ≈ 1.1T combos. Collision odds are
// negligible even at millions of users; we still retry on unique-constraint
// violation in generateOrRefreshCodeFor() as defense-in-depth.
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const nano = customAlphabet(ALPHABET, 8);
const CODE_REGEX = /^[23456789A-HJ-NP-Z]{8}$/;

export type ClaimFailureReason =
  | 'not_found'
  | 'self_claim'
  | 'already_claimed'
  | 'claimer_partnered'
  | 'unknown';

export type ClaimResult =
  | { ok: true; partnerId: string }
  | { ok: false; reason: ClaimFailureReason };

export function generateCode(): string {
  return nano();
}

export function parseCode(raw: string): string | null {
  const trimmed = raw.trim().toUpperCase();
  return CODE_REGEX.test(trimmed) ? trimmed : null;
}

export function formatJoinUrl(code: string, origin?: string): string {
  const base = origin ?? process.env.NEXT_PUBLIC_APP_URL ?? 'https://relationflips.app';
  return `${base.replace(/\/$/, '')}/join/${code}`;
}

/**
 * Persist a fresh invite code for the given user, replacing any previous one.
 * Retries on the (extremely unlikely) unique-index collision. Returns the
 * code or throws on persistent failure.
 */
export async function generateOrRefreshCodeFor(userId: string): Promise<string> {
  const supabase = await createServerSupabaseClient();

  for (let attempt = 0; attempt < 5; attempt++) {
    const code = generateCode();
    const { error } = await supabase
      .from('profiles')
      .update({ partner_invite_code: code, updated_at: new Date().toISOString() })
      .eq('id', userId);

    if (!error) return code;

    // Postgres unique violation = code 23505. Retry with a new code.
    if (error.code === '23505') continue;

    console.error('[partner-invite] generate failed:', error);
    throw new Error('Could not generate invite code');
  }
  throw new Error('Could not generate unique invite code after retries');
}

/**
 * Orchestrate a claim. Parses the code, calls the atomic Postgres RPC, and
 * returns a typed envelope the UI consumes with an exhaustive switch.
 */
export async function claimInvite(params: {
  code: string;
  claimerId: string;
}): Promise<ClaimResult> {
  const parsed = parseCode(params.code);
  if (!parsed) return { ok: false, reason: 'not_found' };

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.rpc('link_partners', {
    p_code: parsed,
    p_claimer: params.claimerId,
  });

  if (error) {
    console.error('[partner-invite] RPC error:', error);
    return { ok: false, reason: 'unknown' };
  }

  // RPC returns the jsonb envelope directly as `data`
  const envelope = data as
    | { ok: true; partner_id: string }
    | { ok: false; code: ClaimFailureReason };

  if (envelope.ok) return { ok: true, partnerId: envelope.partner_id };
  return { ok: false, reason: envelope.code };
}
