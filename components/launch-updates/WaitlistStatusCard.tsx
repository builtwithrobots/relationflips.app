// File: components/launch-updates/WaitlistStatusCard.tsx
// Created: 2026-01-30
// Version: 1.0.0
// RelationFlips™ - Waitlist Status Card
// Purpose: Show user position and referral link

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Sparkles, Gift, Bell, Copy, Check } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  borderColor: string;
  iconBgColor: string;
}

export interface WaitlistStatusCardProps {
  userPosition: number;
  totalWaitlist: number;
  referralCode: string;
  benefits: Benefit[];
}

export function WaitlistStatusCard({
  userPosition,
  totalWaitlist,
  referralCode,
  benefits,
}: WaitlistStatusCardProps) {
  const [copied, setCopied] = useState(false);
  const referralUrl = `https://relationflips.app/join/${referralCode}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white rounded-2xl shadow-xl border-2 border-coral-200 overflow-hidden mb-8"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-coral-500 to-coral-600 p-6">
        <h2 className="text-2xl font-bold text-white text-center">
          Your Waitlist Status
        </h2>
      </div>

      <div className="p-8">
        {/* Position */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-3 bg-coral-50 rounded-full px-8 py-4 mb-4">
            <Users className="w-6 h-6 text-coral-600" />
            <div className="text-left">
              <p className="text-sm text-gray-600 font-medium">Your Position</p>
              <p className="text-2xl font-bold text-coral-600">#{userPosition}</p>
            </div>
          </div>
          <p className="text-gray-600">
            {totalWaitlist.toLocaleString()}+ couples already waiting • First 100 get founder benefits
          </p>
        </motion.div>

        {/* Founder Benefits */}
        <div className="space-y-4 mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">
            Your Founder Benefits
          </h3>

          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                className={`flex items-start gap-4 p-4 ${benefit.gradient} border-2 ${benefit.borderColor} rounded-xl`}
              >
                <div className={`flex-shrink-0 w-10 h-10 ${benefit.iconBgColor} rounded-full flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">{benefit.title}</h4>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Referral Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="border-t-2 border-gray-200 pt-8"
        >
          <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">
            Move Up the List Faster
          </h3>
          <p className="text-gray-600 text-center mb-6">
            Refer friends and move up 10 spots for each person who joins!
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              readOnly
              value={referralUrl}
              className="flex-1 px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg text-gray-600 text-sm"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCopyLink}
              className="px-6 py-3 bg-gradient-to-r from-coral-500 to-coral-600 text-white font-semibold rounded-lg hover:from-coral-600 hover:to-coral-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  Copy Link
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
