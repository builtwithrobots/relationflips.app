// File: app/pricing/_components/PricingFAQ.tsx
// Created: 2024-12-14
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Pricing FAQ Component
// CHANGES v1.0.1: Added relative z-0 for stacking context above EliteMesh background

'use client';

import { motion } from 'framer-motion';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Plus as PlusIcon, Minus as MinusIcon } from '@/lib/icons';
import { faqs } from './pricingData';

export function PricingFAQ() {
  return (
    <div className="relative z-0 bg-gray-50 py-24">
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
            className="space-y-6 divide-y divide-gray-200"
          >
            {faqs.map((faq, index) => (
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
  );
}
