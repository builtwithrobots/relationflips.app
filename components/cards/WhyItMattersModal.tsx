// File: components/cards/WhyItMattersModal.tsx
// Created: 2026-01-17
// Version: 1.0.0
// RelationFlips™ - Why It Matters Modal for Question Cards
// Purpose: Shows the deeper meaning/purpose behind a question

'use client';

import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Lightbulb } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';

interface WhyItMattersModalProps {
  isOpen: boolean;
  onClose: () => void;
  foundation: string;
  vibe: string;
  whyItMatters: string | null;
  foundationColor?: string;
}

export function WhyItMattersModal({
  isOpen,
  onClose,
  foundation,
  vibe,
  whyItMatters,
  foundationColor = '#ff6f61'
}: WhyItMattersModalProps) {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-[9999]" onClose={onClose}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
        </Transition.Child>

        {/* Modal Container */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95 translate-y-4"
              enterTo="opacity-100 scale-100 translate-y-0"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100 translate-y-0"
              leaveTo="opacity-0 scale-95 translate-y-4"
            >
              <Dialog.Panel className="w-full max-w-sm transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-3 right-3 z-10 rounded-full bg-gray-100 p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-coral-500/50"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header */}
                <div
                  className="px-5 pt-5 pb-4 border-b"
                  style={{
                    background: `linear-gradient(135deg, ${foundationColor}10, ${foundationColor}05)`,
                    borderColor: `${foundationColor}20`
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${foundationColor}15` }}
                    >
                      <Lightbulb className="w-5 h-5" style={{ color: foundationColor }} />
                    </div>
                    <div>
                      <Dialog.Title className="text-base font-bold text-gray-900">
                        Why It Matters
                      </Dialog.Title>
                      <p className="text-xs text-gray-500 mt-0.5">
                        <span style={{ color: foundationColor }} className="font-medium">{foundation.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</span>
                        {' · '}
                        <span className="capitalize">{vibe}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  {whyItMatters ? (
                    <p className="text-base text-gray-700 leading-relaxed">
                      {whyItMatters}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-500 italic">
                      This question helps build deeper connection by exploring meaningful topics together.
                    </p>
                  )}

                  {/* Branding footer */}
                  <div className="mt-5 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-center gap-1.5">
                      <Logo className="text-coral-500" size={18} />
                      <span className="text-sm font-semibold text-gray-700">RelationFlips&trade;</span>
                    </div>
                    <p className="text-xs text-gray-400 text-center mt-1">
                      Curated for Relationship Intelligence
                    </p>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
