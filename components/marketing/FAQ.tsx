// File: components/marketing/FAQ.tsx
// Created: 2026-02-12
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Pre-Launch FAQ Component
// CHANGES v1.2.0: Switched to relationflips-bg-coral-peach-animated CSS class (matches hero)
// Purpose: Reusable FAQ section for waitlist and launch-updates pages

'use client';

import { motion } from 'framer-motion';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Plus as PlusIcon, Minus as MinusIcon } from '@/lib/icons';
import { prelaunchFaqs } from './faqData';

export function FAQ() {
  return (
    <section id="faq" className="relative z-0 w-full overflow-hidden">
      {/* Animated Coral/Peach Background — same as HeroSection */}
      <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />

      <div className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-center mb-12">
                Frequently Asked Questions
              </h2>
            </motion.div>
            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6 divide-y divide-gray-200/60"
            >
              {prelaunchFaqs.map((faq, index) => (
                <Disclosure as="div" key={index} className="pt-6">
                  {({ open }) => (
                    <>
                      <dt>
                        <DisclosureButton className="flex w-full items-start justify-between text-left text-gray-900 hover:text-[#ff6f61] transition-colors">
                          <span className="text-base font-semibold leading-7">{faq.question}</span>
                          <span className="ml-6 flex h-7 items-center">
                            {open ? (
                              <MinusIcon className="h-6 w-6 text-[#ff6f61]" />
                            ) : (
                              <PlusIcon className="h-6 w-6 text-gray-400" />
                            )}
                          </span>
                        </DisclosureButton>
                      </dt>
                      <DisclosurePanel as="dd" className="mt-2 pr-12">
                        <p className="text-base leading-7 text-gray-600">{faq.answer}</p>
                      </DisclosurePanel>
                    </>
                  )}
                </Disclosure>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  );
}
