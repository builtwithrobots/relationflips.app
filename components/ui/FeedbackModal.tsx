// File: components/ui/FeedbackModal.tsx
// Created: 2026-02-14
// Version: 1.0.0
// RelationFlips™ - Feedback Modal with textarea, suggestion chips, rate limiting, and thank you state

'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { X, Send, Sparkles } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { useUser } from '@clerk/nextjs';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';

const MAX_CHARS = 500;

const FEEDBACK_SUGGESTIONS = [
  { label: 'New Feature Idea', emoji: '💡' },
  { label: 'Improve a Feature', emoji: '🔧' },
  { label: 'User Experience', emoji: '✨' },
  { label: 'Something I Love', emoji: '❤️' },
  { label: 'Something Confusing', emoji: '🤔' },
];

interface FeedbackModalProps {
  open: boolean;
  onClose: () => void;
}

export function FeedbackModal({ open, onClose }: FeedbackModalProps) {
  const { user } = useUser();
  const [message, setMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setMessage('');
      setSelectedCategory(null);
      setSending(false);
      setSent(false);
      setError(null);
    }
  }, [open]);

  const handleSuggestionClick = (label: string) => {
    if (selectedCategory === label) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(label);
    }
  };

  const handleSubmit = async () => {
    if (!message.trim() || sending) return;

    setSending(true);
    setError(null);

    try {
      const response = await fetch('/api/feedback/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: message.trim(),
          category: selectedCategory || 'General',
          userEmail: user?.primaryEmailAddress?.emailAddress,
          userName: user?.fullName || user?.firstName || user?.primaryEmailAddress?.emailAddress?.split('@')[0] || 'Anonymous',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Something went wrong. Please try again.');
        setSending(false);
        return;
      }

      setSent(true);
    } catch {
      setError('Unable to send feedback. Please check your connection and try again.');
    } finally {
      setSending(false);
    }
  };

  const charsRemaining = MAX_CHARS - message.length;
  const isOverLimit = charsRemaining < 0;
  const canSubmit = message.trim().length > 0 && !isOverLimit && !sending;

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="relative transform overflow-hidden rounded-2xl bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-closed:sm:translate-y-0 data-closed:sm:scale-95"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-500 z-10"
            >
              <X className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Header */}
                  <div className="text-center mb-5">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-coral-100 mb-3">
                      <Logo className="text-coral-600" size={24} />
                    </div>
                    <DialogTitle as="h3" className="text-lg font-bold text-gray-900">
                      Share Your Feedback
                    </DialogTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      Your voice helps shape the future of RelationFlips™
                    </p>
                  </div>

                  {/* Suggestion Chips */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      What's this about?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {FEEDBACK_SUGGESTIONS.map((suggestion) => (
                        <button
                          key={suggestion.label}
                          onClick={() => handleSuggestionClick(suggestion.label)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                            selectedCategory === suggestion.label
                              ? 'bg-coral-500 text-white shadow-sm'
                              : 'bg-gray-100 text-gray-600 hover:bg-coral-50 hover:text-coral-600'
                          }`}
                        >
                          <span>{suggestion.emoji}</span>
                          <span>{suggestion.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Textarea */}
                  <div className="mb-4">
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you think, what you'd love to see, or anything on your mind..."
                      rows={5}
                      maxLength={MAX_CHARS + 50} // Allow slight overflow for UX, enforce on submit
                      className={`w-full rounded-xl border-2 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 resize-none transition-colors focus:outline-none focus:ring-0 ${
                        isOverLimit
                          ? 'border-red-300 focus:border-red-400'
                          : 'border-gray-200 focus:border-coral-400'
                      }`}
                    />
                    <div className="flex justify-between items-center mt-1.5">
                      <p className="text-xs text-gray-400">
                        {selectedCategory && (
                          <span className="text-coral-500 font-medium">{selectedCategory}</span>
                        )}
                      </p>
                      <p className={`text-xs font-medium ${
                        isOverLimit ? 'text-red-500' : charsRemaining <= 50 ? 'text-amber-500' : 'text-gray-400'
                      }`}>
                        {charsRemaining} characters remaining
                      </p>
                    </div>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-600">{error}</p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <Button
                    onClick={handleSubmit}
                    disabled={!canSubmit}
                    color="coral"
                    className={`w-full gap-2 ${!canSubmit ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {sending ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Feedback
                      </>
                    )}
                  </Button>

                  <p className="text-[11px] text-gray-400 text-center mt-3">
                    Feedback is sent to our team at support@relationflips.com
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="thankyou"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-center py-4"
                >
                  {/* Success Icon */}
                  <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-coral-100 to-peach-100 mb-4">
                    <Sparkles className="size-8 text-coral-500" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Thank You for Helping Shape the Future of RelationFlips™!
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed mb-6 max-w-sm mx-auto">
                    Your feedback has been added to our review panel and is now in
                    the hands of our team. You may just see your recommendations
                    come to life in a future version. Together, we're building
                    something special.
                  </p>

                  <Button
                    onClick={onClose}
                    color="coral"
                    className="w-full"
                  >
                    Back to Launch Updates
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
