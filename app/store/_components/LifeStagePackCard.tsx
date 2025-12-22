// File: app/store/_components/LifeStagePackCard.tsx
// Created: 2024-12-22
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Life Stage Pack Card Component
// CHANGES v1.0.0: Initial component for coming soon life stage packs

'use client';

import { motion } from 'framer-motion';
import { Check, LucideIcon, Mail } from 'lucide-react';
import { useState } from 'react';

interface LifeStagePack {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  questionCount: number;
  price: number;
  features: string[];
}

interface LifeStagePackCardProps {
  pack: LifeStagePack;
  index: number;
}

export function LifeStagePackCard({ pack, index }: LifeStagePackCardProps) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const Icon = pack.icon;

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);

    // TODO: Implement waitlist API endpoint
    // For now, just simulate submission
    setTimeout(() => {
      setIsSubmitted(true);
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative rounded-3xl bg-white shadow-2xl ring-1 ring-gray-200 p-6 sm:p-8 flex flex-col"
    >
      {/* Coming Soon Badge */}
      <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
        <div className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-1.5 text-sm font-semibold text-white shadow-lg">
          Coming Soon
        </div>
      </div>

      {/* Icon */}
      <div className="flex justify-center mb-4 mt-2 sm:mt-0">
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${pack.gradient} flex items-center justify-center shadow-lg`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>

      {/* Title */}
      <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-2">
        {pack.name}
      </h3>

      {/* Description */}
      <p className="text-gray-600 mb-4 text-center text-sm sm:text-base">
        {pack.description}
      </p>

      {/* Question Count Badge */}
      <div className="flex justify-center mb-4">
        <div className="inline-flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
          <span className="text-xs font-medium text-gray-700">
            {pack.questionCount}+ Questions
          </span>
        </div>
      </div>

      {/* Price (Grayed out) */}
      <div className="mb-6">
        <div className="flex items-baseline gap-x-2 justify-center opacity-50">
          <span className="text-4xl font-bold tracking-tight text-gray-900">
            ${pack.price}
          </span>
          <span className="text-base font-semibold text-gray-600">
            one-time
          </span>
        </div>
      </div>

      {/* Features */}
      <ul role="list" className="space-y-3 text-sm leading-6 mb-6 flex-1">
        {pack.features.map((feature) => (
          <li key={feature} className="flex gap-x-3 items-start opacity-70">
            <Check className="h-5 w-5 flex-none text-[#2d7d7d] mt-0.5" />
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Waitlist Form */}
      <div className="mt-auto">
        {isSubmitted ? (
          <div className="mb-6 block w-full rounded-xl px-6 py-4 text-center bg-green-50 border-2 border-green-200">
            <div className="flex items-center justify-center gap-2 text-green-700">
              <Check className="w-5 h-5" />
              <span className="font-semibold">You're on the list!</span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleWaitlistSubmit} className="space-y-3">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#ff6f61] focus:ring-0 transition-colors text-gray-900 placeholder:text-gray-400"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`
                w-full rounded-xl px-6 py-3.5 text-center text-sm sm:text-base font-semibold
                bg-gradient-to-r ${pack.gradient} text-white
                shadow-lg hover:shadow-xl
                transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-offset-2
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
            >
              {isSubmitting ? 'Joining...' : 'Join Waitlist'}
            </button>
          </form>
        )}
      </div>
    </motion.div>
  );
}
