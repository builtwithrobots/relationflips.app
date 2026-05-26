// File: app/join/[code]/page.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Public partner-invite claim landing (Phase 5c)
// Purpose: Public marketing page that explains "your partner invited you."
//   For signed-in users we render an Accept button that runs the server
//   action. For signed-out users we render a SignUpButton with
//   forceRedirectUrl pointing back here so post-sign-up they land in the
//   signed-in branch and claim normally.
//
// The Clerk webhook will have created the new user's profile row by the time
// they land back here (user.created fires before middleware processes the
// next request).

import { auth } from '@clerk/nextjs/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { parseCode } from '@/lib/partner-invite';
import { JoinPageClient } from './_components/JoinPageClient';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ code: string }>;
}

export const metadata: Metadata = {
  title: "You've been invited",
  description: 'Someone wants to have better conversations with you. Join them on RelationFlips.',
  robots: { index: false, follow: false }, // Don't index invite URLs.
};

export default async function JoinPage({ params }: PageProps) {
  const { code: rawCode } = await params;
  const parsedCode = parseCode(rawCode);

  // Look up the inviter to personalize the page (and detect "not_found"
  // up front so signed-out users don't sign up just to see an error).
  let inviterFirstName: string | null = null;
  let codeStatus: 'valid' | 'not_found' | 'already_claimed' = 'valid';

  if (!parsedCode) {
    codeStatus = 'not_found';
  } else {
    const supabase = await createServerSupabaseClient();
    const { data: inviter } = await supabase
      .from('profiles')
      .select('id, full_name, email, partner_user_id')
      .eq('partner_invite_code', parsedCode)
      .maybeSingle();

    if (!inviter) {
      codeStatus = 'not_found';
    } else if (inviter.partner_user_id) {
      codeStatus = 'already_claimed';
    } else {
      const firstName = (inviter.full_name ?? '').trim().split(/\s+/)[0];
      inviterFirstName = firstName && firstName.length > 0 ? firstName : null;
    }
  }

  const { userId } = await auth();
  const signedIn = !!userId;

  // Self-claim quick-exit (only meaningful if signed in and the code is theirs)
  if (signedIn && parsedCode && codeStatus === 'valid') {
    const supabase = await createServerSupabaseClient();
    const { data: me } = await supabase
      .from('profiles')
      .select('partner_invite_code')
      .eq('id', userId)
      .maybeSingle();
    if (me?.partner_invite_code === parsedCode) {
      codeStatus = 'valid';
      // Mark as self in the client so we can show a friendly "this is your
      // own code" panel instead of an Accept button.
      return (
        <JoinPageClient
          code={parsedCode}
          codeStatus="self_claim"
          inviterFirstName={null}
          signedIn={signedIn}
        />
      );
    }
  }

  return (
    <JoinPageClient
      code={parsedCode ?? rawCode}
      codeStatus={codeStatus}
      inviterFirstName={inviterFirstName}
      signedIn={signedIn}
    />
  );
}
