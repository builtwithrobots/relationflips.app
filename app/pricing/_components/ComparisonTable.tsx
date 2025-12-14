// File: app/pricing/_components/ComparisonTable.tsx
// Created: 2024-12-14
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Comparison Table Component
// CHANGES v1.0.1: Added relative z-0 for stacking context above EliteMesh background

'use client';

import { motion } from 'framer-motion';
import { Check, X, Zap } from '@/lib/icons';
import { competitiveFeatures } from './pricingData';

export function ComparisonTable() {
  return (
    <div className="relative z-0 mx-auto max-w-7xl px-6 lg:px-8 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why Choose RelationFlips?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            See how we compare to traditional conversation card games
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="overflow-hidden rounded-2xl shadow-xl ring-1 ring-gray-200"
        >
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="py-4 pl-6 pr-3 text-left text-sm font-semibold text-gray-900">
                  Feature
                </th>
                <th scope="col" className="px-3 py-4 text-center text-sm font-semibold text-[#ff6f61]">
                  RelationFlips
                </th>
                <th scope="col" className="py-4 pl-3 pr-6 text-center text-sm font-semibold text-gray-500">
                  Traditional Cards
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {competitiveFeatures.map((feature) => (
                <tr key={feature.name} className={feature.highlight ? 'bg-[#ff6f61]/5' : ''}>
                  <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-gray-900">
                    {feature.name}
                    {feature.highlight && (
                      <Zap className="inline-block w-4 h-4 ml-1 text-[#ff6f61]" />
                    )}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-center text-sm">
                    {typeof feature.relationflips === 'boolean' ? (
                      feature.relationflips ? (
                        <Check className="w-5 h-5 text-[#ff6f61] mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300 mx-auto" />
                      )
                    ) : (
                      <span className="font-semibold text-[#ff6f61]">{feature.relationflips}</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap py-4 pl-3 pr-6 text-center text-sm">
                    {typeof feature.competitors === 'boolean' ? (
                      feature.competitors ? (
                        <Check className="w-5 h-5 text-gray-400 mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300 mx-auto" />
                      )
                    ) : (
                      <span className="text-gray-600">{feature.competitors}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </div>
  );
}
