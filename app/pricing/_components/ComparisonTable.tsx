// File: app/pricing/_components/ComparisonTable.tsx
// Created: 2024-12-14
// Version: 1.1.0
// Last Version: 1.0.2
// RelationFlips™ - Comparison Table Component
// CHANGES v1.1.0: Mobile-optimized with card layout on mobile, table on desktop

'use client';

import { motion } from 'framer-motion';
import { Check, X, Zap } from '@/lib/icons';
import { competitiveFeatures } from './pricingData';

export function ComparisonTable() {
  return (
    <div className="relative z-0 mx-auto max-w-7xl px-6 lg:px-8 py-16 sm:py-20">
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

        {/* MOBILE: Card Layout (< md breakpoint) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:hidden space-y-4"
        >
          {competitiveFeatures.map((feature, index) => (
            <div
              key={feature.name}
              className={`
                rounded-xl p-4 shadow-md ring-1 ring-gray-200
                ${feature.highlight ? 'bg-[#ff6f61]/5 ring-[#ff6f61]/30' : 'bg-white'}
              `}
            >
              {/* Feature Name */}
              <div className="flex items-center gap-2 mb-3">
                <h3 className="font-semibold text-gray-900 text-sm">
                  {feature.name}
                </h3>
                {feature.highlight && (
                  <Zap className="w-4 h-4 text-[#ff6f61] flex-shrink-0" />
                )}
              </div>

              {/* Comparison */}
              <div className="grid grid-cols-2 gap-3">
                {/* RelationFlips */}
                <div className="text-center p-3 bg-[#ff6f61]/10 rounded-lg">
                  <div className="text-xs font-medium text-gray-600 mb-2">RelationFlips</div>
                  <div className="flex items-center justify-center">
                    {typeof feature.relationflips === 'boolean' ? (
                      feature.relationflips ? (
                        <Check className="w-6 h-6 text-[#ff6f61]" />
                      ) : (
                        <X className="w-6 h-6 text-gray-300" />
                      )
                    ) : (
                      <span className="font-semibold text-[#ff6f61] text-sm">
                        {feature.relationflips}
                      </span>
                    )}
                  </div>
                </div>

                {/* Traditional Cards */}
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-xs font-medium text-gray-600 mb-2">Traditional</div>
                  <div className="flex items-center justify-center">
                    {typeof feature.competitors === 'boolean' ? (
                      feature.competitors ? (
                        <Check className="w-6 h-6 text-gray-400" />
                      ) : (
                        <X className="w-6 h-6 text-gray-300" />
                      )
                    ) : (
                      <span className="text-gray-600 text-sm">
                        {feature.competitors}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* DESKTOP: Table Layout (>= md breakpoint) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden md:block overflow-hidden rounded-2xl shadow-xl ring-1 ring-gray-200"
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
                  <td className="py-4 pl-6 pr-3 text-sm font-medium text-gray-900">
                    <div className="flex items-center gap-2">
                      {feature.name}
                      {feature.highlight && (
                        <Zap className="w-4 h-4 text-[#ff6f61]" />
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-4 text-center text-sm">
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
                  <td className="py-4 pl-3 pr-6 text-center text-sm">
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
