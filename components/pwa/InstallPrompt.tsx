// File: components/pwa/InstallPrompt.tsx
// Created: 2026-05-26
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - PWA install prompt (Phase 5.5 Block 4)
// Purpose: Soft bottom-sheet "Add to Home Screen" affordance. Listens for the
//   beforeinstallprompt event on supported browsers (Chrome/Edge/Android).
//   Renders an iOS Safari fallback that walks the user through Share → Add to
//   Home Screen on devices where the event isn't available. Self-throttled via
//   localStorage: shows at most once every 14 days, only after the user has
//   completed >=2 sessions, never inside the FlipSession active screen.

'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Share, Plus, X } from 'lucide-react';

const SESSION_COUNT_KEY = 'rf_completed_sessions';
const LAST_DISMISSED_KEY = 'rf_install_prompt_dismissed_at';
const COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
const MIN_SESSIONS_BEFORE_PROMPT = 2;

// Routes where the prompt would intrude on the experience.
const SUPPRESSED_PREFIXES = ['/flip-session', '/onboarding/launching'];

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  // iOS uses navigator.standalone; everyone else uses the display-mode media query.
  const navStandalone = (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  const matchStandalone =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches;
  return navStandalone || matchStandalone;
}

function isIOS(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  // Modern iPad reports as Mac; touch points disambiguate it.
  return /iPad|iPhone|iPod/.test(ua) || (ua.includes('Mac') && 'ontouchend' in document);
}

function readSessionCount(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(SESSION_COUNT_KEY);
    return raw ? Math.max(0, parseInt(raw, 10) || 0) : 0;
  } catch {
    return 0;
  }
}

function withinCooldown(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(LAST_DISMISSED_KEY);
    if (!raw) return false;
    const last = parseInt(raw, 10);
    if (!Number.isFinite(last)) return false;
    return Date.now() - last < COOLDOWN_MS;
  } catch {
    return false;
  }
}

function recordDismissal(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LAST_DISMISSED_KEY, String(Date.now()));
  } catch {
    // Storage may be unavailable in private mode — fail silent; we just won't
    // throttle on this device.
  }
}

/** Public helper consumers can call when a session completes. Bumps the
 *  install-prompt readiness counter without coupling to this component. */
export function recordSessionCompletion(): void {
  if (typeof window === 'undefined') return;
  try {
    const next = readSessionCount() + 1;
    window.localStorage.setItem(SESSION_COUNT_KEY, String(next));
  } catch {
    // ignore
  }
}

export function InstallPrompt() {
  const pathname = usePathname();
  const [deferredEvent, setDeferredEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosHint, setShowIosHint] = useState(false);
  const [visible, setVisible] = useState(false);

  // Capture the install event on supported browsers.
  useEffect(() => {
    const handler = (event: Event) => {
      event.preventDefault();
      setDeferredEvent(event as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Decide whether to surface the prompt for this pathname + state.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isStandalone()) return; // Already installed.
    if (SUPPRESSED_PREFIXES.some(prefix => pathname?.startsWith(prefix))) return;
    if (readSessionCount() < MIN_SESSIONS_BEFORE_PROMPT) return;
    if (withinCooldown()) return;

    if (deferredEvent) {
      setVisible(true);
    } else if (isIOS()) {
      setShowIosHint(true);
      setVisible(true);
    }
  }, [pathname, deferredEvent]);

  const handleInstall = useCallback(async () => {
    if (!deferredEvent) return;
    try {
      await deferredEvent.prompt();
      await deferredEvent.userChoice;
    } catch {
      // ignore — either the user dismissed or the browser handled it.
    } finally {
      recordDismissal();
      setDeferredEvent(null);
      setVisible(false);
    }
  }, [deferredEvent]);

  const handleClose = useCallback(() => {
    recordDismissal();
    setVisible(false);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 z-[80] flex justify-center px-4 pointer-events-none"
      style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 16px)' }}
      role="dialog"
      aria-label="Install RelationFlips"
    >
      <div className="pointer-events-auto w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-200 px-5 py-4">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-coral-100 flex items-center justify-center">
            <Plus className="w-5 h-5 text-coral-500" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900">Add RelationFlips to your home screen</p>
            {showIosHint ? (
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                Tap <Share className="inline w-3.5 h-3.5 -mt-0.5 mx-0.5 text-gray-500" /> in Safari, then choose "Add to Home Screen".
              </p>
            ) : (
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                Open RelationFlips instantly from your home screen — full-screen, no browser bars.
              </p>
            )}
            {!showIosHint && (
              <button
                onClick={handleInstall}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-coral-500 text-white text-sm font-semibold px-4 transition-colors duration-150 hover:bg-coral-600 active:scale-[0.98]"
              >
                Install app
              </button>
            )}
          </div>
          <button
            onClick={handleClose}
            aria-label="Dismiss install prompt"
            className="flex-shrink-0 min-w-[36px] min-h-[36px] flex items-center justify-center text-gray-400 hover:text-gray-700 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default InstallPrompt;
