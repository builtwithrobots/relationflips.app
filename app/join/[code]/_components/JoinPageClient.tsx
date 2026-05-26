// File: app/join/[code]/_components/JoinPageClient.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Claim flow UI (Phase 5c)
// Purpose: Render the public claim experience. Branches:
//   - codeStatus 'not_found' / 'already_claimed' → friendly explainer + escape
//   - codeStatus 'self_claim' → "this is your own link, here's how to share it"
//   - codeStatus 'valid' + signed-out → SignUpButton with forceRedirectUrl back here
//   - codeStatus 'valid' + signed-in → Accept button → claimInviteAction → result switch

'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { SignUpButton, SignInButton } from '@clerk/nextjs';
import { Heart, AlertCircle } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { track } from '@/lib/telemetry/events';
import type { ClaimFailureReason } from '@/lib/partner-invite';
import { claimInviteAction } from '../_actions';

type CodeStatus = 'valid' | 'not_found' | 'already_claimed' | 'self_claim';

interface JoinPageClientProps {
  code: string;
  codeStatus: CodeStatus;
  inviterFirstName: string | null;
  signedIn: boolean;
}

const FAILURE_COPY: Record<ClaimFailureReason, { title: string; body: string }> = {
  not_found: {
    title: 'This link is no longer active',
    body: "The invite link may have been replaced or never existed. Ask your partner to send you a fresh one.",
  },
  already_claimed: {
    title: 'This invite has been claimed',
    body: "Someone has already accepted this invite. Ask your partner for a new link if this was a mistake.",
  },
  self_claim: {
    title: "This is your own link",
    body: "You can't claim your own invite — but you can copy it and send it to your partner.",
  },
  claimer_partnered: {
    title: "You're already linked",
    body: "Your account is already partnered with someone. If you need to change that, email us at hello@relationflips.app.",
  },
  unknown: {
    title: 'Something went wrong',
    body: 'We couldn\'t link you right now. Try again in a moment — or sign up and we\'ll help from there.',
  },
};

export function JoinPageClient({
  code,
  codeStatus,
  inviterFirstName,
  signedIn,
}: JoinPageClientProps) {
  const router = useRouter();
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    track('partner_join_viewed', { signed_in: signedIn });
  }, [signedIn]);

  const handleClaim = async () => {
    if (claiming) return;
    setClaiming(true);
    track('partner_join_claim_attempted', {});

    const result = await claimInviteAction(code);

    if (result.ok) {
      track('partner_join_claim_succeeded', { partner_id: result.partnerId });
      toast.success("You're linked! Welcome in.");
      router.push('/dashboard?skip_onboarding=1&partnered=1');
      return;
    }

    track('partner_join_claim_failed', { reason: result.reason });
    setClaiming(false);
    // Surface the reason. The "self_claim" branch is unreachable here (we
    // route to a friendly panel on the server), but the type system insists.
    const copy = FAILURE_COPY[result.reason];
    toast.error(copy.title, { description: copy.body });
  };

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-coral-50 via-peach-50 to-white">
      <header className="px-6 py-6 max-w-5xl mx-auto w-full">
        <Link href="/" className="inline-block">
          <Logo size={28} className="text-coral-500" />
        </Link>
      </header>

      <section className="flex-1 flex items-center justify-center px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="max-w-md w-full"
        >
          {codeStatus === 'valid' ? (
            <ValidInviteCard
              inviterFirstName={inviterFirstName}
              signedIn={signedIn}
              claiming={claiming}
              onAccept={handleClaim}
              code={code}
            />
          ) : (
            <ErrorCard
              status={codeStatus}
              codeForOwner={codeStatus === 'self_claim' ? code : null}
            />
          )}
        </motion.div>
      </section>
    </main>
  );
}

function ValidInviteCard({
  inviterFirstName,
  signedIn,
  claiming,
  onAccept,
  code,
}: {
  inviterFirstName: string | null;
  signedIn: boolean;
  claiming: boolean;
  onAccept: () => void;
  code: string;
}) {
  const heading = inviterFirstName
    ? `${inviterFirstName} wants to have better conversations`
    : 'You\'ve been invited';

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-7 shadow-sm text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-coral-500 rounded-2xl mb-5">
        <Heart className="w-6 h-6 text-white" />
      </div>
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 mb-3">
        {heading}
      </h1>
      <p className="text-base text-gray-600 mb-7">
        RelationFlips is a card-based way to have the conversations that
        actually matter. Accepting this invite links the two of you.
      </p>

      {signedIn ? (
        <button
          type="button"
          onClick={onAccept}
          disabled={claiming}
          className="w-full min-h-[56px] px-6 py-3.5 rounded-xl bg-gray-900 text-white text-base font-semibold hover:bg-gray-800 transition-colors duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral-200 disabled:opacity-60 inline-flex items-center justify-center gap-2"
        >
          {claiming ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Linking…
            </>
          ) : (
            'Accept invite'
          )}
        </button>
      ) : (
        <div className="space-y-3">
          <SignUpButton mode="modal" forceRedirectUrl={`/join/${code}`} signInForceRedirectUrl={`/join/${code}`}>
            <button
              type="button"
              className="w-full min-h-[56px] px-6 py-3.5 rounded-xl bg-gray-900 text-white text-base font-semibold hover:bg-gray-800 transition-colors duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral-200"
            >
              Sign up to join
            </button>
          </SignUpButton>
          <SignInButton mode="modal" forceRedirectUrl={`/join/${code}`} signUpForceRedirectUrl={`/join/${code}`}>
            <button
              type="button"
              className="w-full min-h-[44px] px-6 py-2.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              Already have an account? Sign in
            </button>
          </SignInButton>
        </div>
      )}
    </div>
  );
}

function ErrorCard({
  status,
  codeForOwner,
}: {
  status: Exclude<CodeStatus, 'valid'>;
  codeForOwner: string | null;
}) {
  const reason: ClaimFailureReason = status; // CodeStatus minus 'valid' is a subset
  const copy = FAILURE_COPY[reason];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-7 shadow-sm text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-2xl mb-5">
        <AlertCircle className="w-6 h-6 text-gray-600" />
      </div>
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 mb-3">
        {copy.title}
      </h1>
      <p className="text-base text-gray-600 mb-7">{copy.body}</p>

      {codeForOwner ? (
        <Link
          href="/onboarding/partner"
          className="inline-flex items-center justify-center w-full min-h-[56px] px-6 py-3.5 rounded-xl bg-gray-900 text-white text-base font-semibold hover:bg-gray-800 transition-colors"
        >
          Go to your invite link
        </Link>
      ) : (
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center w-full min-h-[56px] px-6 py-3.5 rounded-xl bg-gray-900 text-white text-base font-semibold hover:bg-gray-800 transition-colors"
          >
            Visit RelationFlips
          </Link>
          <Link
            href="/sign-up"
            className="block w-full min-h-[44px] px-6 py-2.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            Sign up on your own instead
          </Link>
        </div>
      )}
    </div>
  );
}
