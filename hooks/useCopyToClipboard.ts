// File: hooks/useCopyToClipboard.ts
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - useCopyToClipboard hook (Phase 5c extraction)
// Purpose: Tiny reusable copy-to-clipboard hook with a 2s "copied" state
//   so consumers can render success affordances without managing timers.
//   Returns [copied, copy(text)]. Errors swallow silently (caller can fall
//   back to a Sonner toast if needed).

'use client';

import { useCallback, useState } from 'react';

export function useCopyToClipboard(resetMs = 2000): [boolean, (text: string) => Promise<boolean>] {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      if (typeof navigator === 'undefined' || !navigator.clipboard) {
        return false;
      }
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), resetMs);
        return true;
      } catch (err) {
        console.warn('[useCopyToClipboard] failed:', err);
        return false;
      }
    },
    [resetMs]
  );

  return [copied, copy];
}
