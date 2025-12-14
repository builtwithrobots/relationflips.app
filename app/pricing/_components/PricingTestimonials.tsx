// File: app/pricing/_components/PricingTestimonials.tsx
// Created: 2024-12-14
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Pricing Testimonials Component
// CHANGES v1.0.1: Added relative z-0 for stacking context above EliteMesh background

'use client';

import { motion } from 'framer-motion';
import { Heart, Star } from '@/lib/icons';
import { testimonials } from './pricingData';

export function PricingTestimonials() {
  return (
    <div className="relative z-0 bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Loved by Couples Everywhere
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            See what others are saying about RelationFlips
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 text-lg mb-6 italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <Heart className="w-10 h-10 text-[#ff6f61]" />
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.author}</div>
                  <div className="text-sm text-gray-600">{testimonial.relationship}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
