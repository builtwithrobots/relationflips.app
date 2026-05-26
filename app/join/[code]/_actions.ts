// File: app/join/[code]/_actions.ts
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Public partner-invite claim server action (Phase 5c)
// Purpose: Called by the signed-in claim button on /join/[code]. Returns a
//   typed ClaimResult envelope so the UI can render an exhaustive switch.

'use server';

import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { claimInvite, type ClaimResult } from '@/lib/partner-invite';

export async function claimInviteAction(code: string): Promise<ClaimResult> {
  const { userId } = await auth();
  if (!userId) return { ok: false, reason: 'unknown' };

  const result = await claimInvite({ code, claimerId: userId });

  if (result.ok) {
    revalidatePath('/dashboard');
    revalidatePath('/onboarding');
  }

  return result;
}
