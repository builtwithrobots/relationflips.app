// File: app/onboarding/partner/_actions.ts
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding partner-invite server actions (Phase 5c)
// Purpose: Thin wrappers over lib/partner-invite. Called from the
//   OnboardingPartnerStep client component (generate, regenerate).

'use server';

import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { generateOrRefreshCodeFor } from '@/lib/partner-invite';

export type GenerateResult =
  | { ok: true; code: string }
  | { ok: false; error: string };

export async function generateInviteAction(): Promise<GenerateResult> {
  const { userId } = await auth();
  if (!userId) return { ok: false, error: 'Unauthorized' };

  try {
    const code = await generateOrRefreshCodeFor(userId);
    revalidatePath('/onboarding/partner');
    return { ok: true, code };
  } catch (err) {
    console.error('[generateInviteAction]', err);
    return { ok: false, error: 'Could not generate invite' };
  }
}
