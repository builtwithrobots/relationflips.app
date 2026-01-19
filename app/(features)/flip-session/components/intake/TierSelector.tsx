// File: app/(features)/flip-session/components/intake/TierSelector.tsx
// Created: 2025-09-24
// Version: 8.0.0
// Last Version: 7.1.4
// RelationFlips™ - Tier selector for Standard and Plus
// CHANGES v8.0.0: Added elegant header with progress dots

'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  Check,
  Clock,
  Calendar,
  CheckCircle2,
  Shield
} from 'lucide-react';
import { AnimatedBackground } from '@/components/backgrounds/AnimatedBackground';
import { useAuth, useUser } from '@clerk/nextjs';
import { IntakeHeader } from '@/components/navigation';

interface TierSelectorProps {
  selectedTier: 'trial' | 'standard' | 'plus' | 'journal' | null;
  onSelectTier: (tier: 'trial' | 'standard' | 'plus' | 'journal') => void;
  onContinue: () => void;
  currentStep?: number;
  totalSteps?: number;
}

interface UserOwnership {
  has_standard: boolean;
  has_plus: boolean;
  subscription_status: string;
  purchased_products: string[];
  trial_ends_at: string | null;
  plus_trial_ends_at: string | null;
}

export const TierSelector: React.FC<TierSelectorProps> = ({
  selectedTier,
  onSelectTier,
  onContinue,
  currentStep = 0,
  totalSteps = 5
}) => {
  
  const { user } = useUser();
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [ownership, setOwnership] = useState<UserOwnership | null>(null);
  
  useEffect(() => {
    async function checkOwnership() {
      if (!isSignedIn || !user) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('/api/user/status');
        if (response.ok) {
          const data = await response.json();
          setOwnership({
            has_standard: data.purchased_products?.includes('standard') || false,
            has_plus: data.subscription_status === 'plus',
            subscription_status: data.subscription_status || 'free',
            purchased_products: data.purchased_products || [],
            trial_ends_at: data.trial_ends_at,
            plus_trial_ends_at: data.plus_trial_ends_at
          });
          
          if (data.subscription_status === 'plus') {
            onSelectTier('plus');
          } else if (data.purchased_products?.includes('standard')) {
            onSelectTier('standard');
          }
        }
      } catch (error) {
        console.error('Failed to check ownership:', error);
      } finally {
        setLoading(false);
      }
    }

    if (isLoaded) {
      checkOwnership();
    }
  }, [isLoaded, isSignedIn, user, onSelectTier]);
  
  const now = new Date();
  
  const standardTrialActive = ownership?.trial_ends_at 
    ? new Date(ownership.trial_ends_at) > now
    : false;
  const standardTrialExpired = ownership?.trial_ends_at 
    ? new Date(ownership.trial_ends_at) < now
    : false;
  const standardTrialDaysRemaining = ownership?.trial_ends_at && standardTrialActive
    ? Math.ceil((new Date(ownership.trial_ends_at).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    : 0;
    
  const plusTrialActive = ownership?.plus_trial_ends_at 
    ? new Date(ownership.plus_trial_ends_at) > now
    : false;
  const plusTrialExpired = ownership?.plus_trial_ends_at 
    ? new Date(ownership.plus_trial_ends_at) < now
    : false;
  const plusTrialDaysRemaining = ownership?.plus_trial_ends_at && plusTrialActive
    ? Math.ceil((new Date(ownership.plus_trial_ends_at).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    : 0;
  
  const formatDate = (dateString: string | null) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    });
  };
  
  const standardOwned = ownership?.has_standard || false;
  const plusOwned = ownership?.has_plus || false;
  const plusRequiresStandard = !standardOwned && !standardTrialActive;
  const showTrialCard = !standardOwned && !plusOwned;

  if (loading) {
    return (
      <AnimatedBackground variant="coral-peach" intensity="moderate" particles="subtle">
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ff6f61] mx-auto mb-4"></div>
            <p className="text-gray-600">Checking your account...</p>
          </div>
        </div>
      </AnimatedBackground>
    );
  }

  return (
    <AnimatedBackground
      variant="coral-peach"
      intensity="moderate"
      particles="subtle"
      enableParallax={true}
    >
      {/* Header with progress dots - no back button on first step */}
      <IntakeHeader
        currentStep={currentStep}
        totalSteps={totalSteps}
        showBack={false}
      />

      <div className="min-h-screen flex items-center justify-center pt-20 pb-6 sm:pt-24 sm:pb-12 px-4">
        <div className="w-full max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-6 sm:mb-12"
          >
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-gray-900">
              Choose Your FlipSession Experience
            </h1>
          </motion.div>

          <div className={`grid gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-12 ${
            showTrialCard
              ? 'lg:grid-cols-3 max-w-5xl mx-auto'
              : 'lg:grid-cols-2 max-w-4xl mx-auto'
          }`}>
            
            {/* TRIAL CARD */}
            {showTrialCard && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  relative group cursor-pointer bg-white/95 backdrop-blur-sm
                  p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300
                  border-2 border-[#ffd9c0] hover:border-[#ff6f61]
                  ${standardTrialExpired ? 'opacity-60 cursor-not-allowed' : ''}
                `}
              >
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between z-10">
                  {standardTrialActive && (
                    <span className="bg-emerald-500 text-white text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Trial Active
                    </span>
                  )}
                  {standardTrialExpired && ownership?.trial_ends_at && (
                    <span className="bg-gray-400 text-white text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-1 rounded-full shadow-lg">
                      Expired {formatDate(ownership.trial_ends_at)}
                    </span>
                  )}
                  {standardTrialActive && ownership?.trial_ends_at && (
                    <span className="text-[10px] sm:text-xs font-medium text-gray-600 bg-white/80 px-2 py-1 rounded-full">
                      {standardTrialDaysRemaining}d left
                    </span>
                  )}
                </div>

                <div className="flex flex-col items-center text-center h-full pt-6 sm:pt-8">
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-2 sm:mb-3">
                    RelationFlips Trial
                  </h3>

                  <p className="text-gray-700 mb-3 sm:mb-4 leading-relaxed text-xs sm:text-sm">
                    7-day free trial with full access
                  </p>

                  <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-700 mb-3 sm:mb-4 text-left w-full flex-grow">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                      All 12 foundations
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                      Quick sessions
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      7-day trial
                    </li>
                  </ul>

                  {standardTrialActive && ownership?.trial_ends_at && (
                    <div className="w-full mb-3 sm:mb-4 p-2 sm:p-3 bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 rounded-xl border border-emerald-500/20">
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <Calendar className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs sm:text-sm font-semibold text-gray-800">
                          Expires {formatDate(ownership.trial_ends_at)}
                        </span>
                      </div>
                      <p className="text-[10px] sm:text-xs text-gray-600">
                        Choose Standard or Plus
                      </p>
                    </div>
                  )}

                  {standardTrialExpired && (
                    <div className="w-full pt-3 sm:pt-6 border-t border-gray-200">
                      <motion.button
                        className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-2.5 sm:py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 text-sm sm:text-base"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => router.push('/pricing')}
                      >
                        View Pricing
                      </motion.button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* STANDARD CARD */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: showTrialCard ? 0.2 : 0.1 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (standardOwned || standardTrialActive) {
                  onSelectTier('standard');
                  onContinue();
                } else {
                  router.push('/pricing');
                }
              }}
              className="relative group cursor-pointer bg-white/95 backdrop-blur-sm p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-[#ffd9c0] hover:border-[#ff6f61]"
            >
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between z-10">
                {standardOwned && (
                  <span className="bg-emerald-500 text-white text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Owned
                  </span>
                )}
                {!standardOwned && standardTrialActive && (
                  <>
                    <span className="bg-emerald-500 text-white text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Trial Active
                    </span>
                    <span className="text-[10px] sm:text-xs font-medium text-gray-600 bg-white/80 px-2 py-1 rounded-full">
                      {standardTrialDaysRemaining}d left
                    </span>
                  </>
                )}
                {!standardOwned && standardTrialExpired && ownership?.trial_ends_at && (
                  <span className="bg-gray-400 text-white text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-1 rounded-full shadow-lg">
                    Expired {formatDate(ownership.trial_ends_at)}
                  </span>
                )}
              </div>

              <div className="flex flex-col items-center text-center h-full pt-6 sm:pt-8">
                <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-2 sm:mb-3">
                  RelationFlips Standard
                </h3>

                <p className="text-gray-700 mb-3 sm:mb-4 leading-relaxed text-xs sm:text-sm">
                  Unlimited access to all foundations
                </p>

                <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-700 mb-3 sm:mb-4 text-left w-full flex-grow">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    Unlimited sessions
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    All 12 foundations
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    Quick & custom sessions
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    FlipPack collections
                  </li>
                </ul>

                <div className="w-full pt-3 sm:pt-6 border-t border-gray-200 mt-auto">
                  <motion.button
                    className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-2.5 sm:py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 text-sm sm:text-base"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {(standardOwned || standardTrialActive) ? 'Start FlipSession' : 'Get RelationFlips Standard'}
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* PLUS CARD */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: showTrialCard ? 0.3 : 0.2 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (plusRequiresStandard) {
                  alert('RelationFlips Standard is required before using Plus features');
                  return;
                }
                if (plusOwned || plusTrialActive || standardTrialActive) {
                  onSelectTier('plus');
                  onContinue();
                } else {
                  router.push('/pricing');
                }
              }}
              className={`relative group cursor-pointer bg-white/95 backdrop-blur-sm p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-[#ffd9c0] hover:border-[#ff6f61] ${plusRequiresStandard ? 'opacity-75' : ''}`}
            >
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between z-10">
                {plusRequiresStandard ? (
                  <span className="bg-gray-400 text-white text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Requires Standard
                  </span>
                ) : plusOwned ? (
                  <span className="bg-emerald-500 text-white text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Active
                  </span>
                ) : (plusTrialActive || standardTrialActive) ? (
                  <>
                    <span className="bg-emerald-500 text-white text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Trial Active
                    </span>
                    <span className="text-[10px] sm:text-xs font-medium text-gray-600 bg-white/80 px-2 py-1 rounded-full">
                      {plusTrialActive ? plusTrialDaysRemaining : standardTrialDaysRemaining}d left
                    </span>
                  </>
                ) : plusTrialExpired && ownership?.plus_trial_ends_at ? (
                  <span className="bg-gray-400 text-white text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-1 rounded-full shadow-lg">
                    Expired {formatDate(ownership.plus_trial_ends_at)}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-col items-center text-center h-full pt-6 sm:pt-8">
                <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-2 sm:mb-3">
                  RelationFlips Plus
                </h3>

                <p className="text-gray-700 mb-3 sm:mb-4 leading-relaxed text-xs sm:text-sm">
                  AI insights for couples
                </p>

                <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-700 mb-3 sm:mb-4 text-left w-full flex-grow">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    Everything in Standard
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    AI conversation analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    Voice recording
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    Insights dashboard
                  </li>
                </ul>

                <div className="w-full pt-3 sm:pt-6 border-t border-gray-200 mt-auto">
                  <motion.button
                    className={`w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-2.5 sm:py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 text-sm sm:text-base ${plusRequiresStandard ? 'opacity-50 cursor-not-allowed' : ''}`}
                    whileHover={plusRequiresStandard ? {} : { scale: 1.05 }}
                    whileTap={plusRequiresStandard ? {} : { scale: 0.95 }}
                  >
                    {plusRequiresStandard
                      ? 'Get Standard First'
                      : (plusOwned || plusTrialActive || standardTrialActive)
                        ? 'Start FlipSession'
                        : 'Get Plus'
                    }
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatedBackground>
  );
};
