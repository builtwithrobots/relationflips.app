// File: app/(features)/flip-session/components/intake/TierSelector.tsx
// Created: 2025-09-24
// Version: 7.0.0
// Last Version: 6.0.0
// RelationFlips™ - Added FlipJournal as third tier option
// CHANGES: Added 'journal' tier, ownership checking, and FlipJournal card UI

'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  Crown, 
  Sparkles, 
  Check,
  Clock,
  Calendar,
  CheckCircle2,
  Shield,
  BookOpen
} from 'lucide-react';
import { AnimatedBackground } from '@/components/backgrounds/AnimatedBackground';
import { useAuth, useUser } from '@clerk/nextjs';

interface TierSelectorProps {
  selectedTier: 'trial' | 'standard' | 'plus' | 'journal' | null;
  onSelectTier: (tier: 'trial' | 'standard' | 'plus' | 'journal') => void;
  onContinue: () => void;
}

interface UserOwnership {
  has_standard: boolean;
  has_plus: boolean;
  has_journal: boolean; // NEW
  subscription_status: string;
  purchased_products: string[];
  trial_ends_at: string | null;
  plus_trial_ends_at: string | null;
  journal_trial_ends_at: string | null; // NEW
}

export const TierSelector: React.FC<TierSelectorProps> = ({
  selectedTier,
  onSelectTier,
  onContinue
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
            has_journal: data.purchased_products?.includes('journal') || false,
            subscription_status: data.subscription_status || 'free',
            purchased_products: data.purchased_products || [],
            trial_ends_at: data.trial_ends_at,
            plus_trial_ends_at: data.plus_trial_ends_at,
            journal_trial_ends_at: data.journal_trial_ends_at
          });
          
          // Auto-select if user has access
          if (data.subscription_status === 'plus') {
            onSelectTier('plus');
          } else if (data.purchased_products?.includes('standard')) {
            onSelectTier('standard');
          } else if (data.purchased_products?.includes('journal')) {
            onSelectTier('journal');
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
  
  // Standard trial calculations
  const standardTrialActive = ownership?.trial_ends_at 
    ? new Date(ownership.trial_ends_at) > now
    : false;
  const standardTrialExpired = ownership?.trial_ends_at 
    ? new Date(ownership.trial_ends_at) < now
    : false;
  const standardTrialDaysRemaining = ownership?.trial_ends_at && standardTrialActive
    ? Math.ceil((new Date(ownership.trial_ends_at).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    : 0;
    
  // Plus trial calculations
  const plusTrialActive = ownership?.plus_trial_ends_at 
    ? new Date(ownership.plus_trial_ends_at) > now
    : false;
  const plusTrialExpired = ownership?.plus_trial_ends_at 
    ? new Date(ownership.plus_trial_ends_at) < now
    : false;
  const plusTrialDaysRemaining = ownership?.plus_trial_ends_at && plusTrialActive
    ? Math.ceil((new Date(ownership.plus_trial_ends_at).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  // Journal trial calculations (NEW)
  const journalTrialActive = ownership?.journal_trial_ends_at 
    ? new Date(ownership.journal_trial_ends_at) > now
    : false;
  const journalTrialExpired = ownership?.journal_trial_ends_at 
    ? new Date(ownership.journal_trial_ends_at) < now
    : false;
  const journalTrialDaysRemaining = ownership?.journal_trial_ends_at && journalTrialActive
    ? Math.ceil((new Date(ownership.journal_trial_ends_at).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    : 0;
  
  const formatDate = (dateString: string | null) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    });
  };
  
  // Access checks
  const standardOwned = ownership?.has_standard || false;
  const standardHasAccess = standardOwned || standardTrialActive;
  
  const plusOwned = ownership?.has_plus || false;
  const plusHasAccess = plusOwned || plusTrialActive || standardTrialActive;
  const plusRequiresStandard = !standardOwned && !standardTrialActive;
  
  const journalOwned = ownership?.has_journal || false;
  const journalHasAccess = journalOwned || journalTrialActive;
  
  const plusAccessViaStandardTrial = !plusOwned && !plusTrialActive && standardTrialActive;
  const plusAccessViaPlusTrial = !plusOwned && plusTrialActive;
  
  const showTrialCard = !standardOwned && !plusOwned && !journalOwned;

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
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Welcome to RelationFlips
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Choose your relationship exploration experience
            </p>
          </motion.div>

          <div className={`grid gap-6 lg:gap-8 mb-12 ${
            showTrialCard 
              ? 'lg:grid-cols-4 max-w-7xl mx-auto' 
              : 'lg:grid-cols-3 max-w-5xl mx-auto'
          }`}>
            
            {/* TRIAL CARD (same as before) */}
            {showTrialCard && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  relative group cursor-pointer bg-white/95 backdrop-blur-sm
                  p-6 lg:p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 
                  border-2 border-[#ffd9c0] hover:border-[#ff6f61]
                  ${standardTrialExpired ? 'opacity-60 cursor-not-allowed' : ''}
                `}
              >
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  {standardTrialActive && (
                    <span className="bg-teal text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Trial Active
                    </span>
                  )}
                  {standardTrialExpired && ownership?.trial_ends_at && (
                    <span className="bg-gray-400 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg">
                      Expired {formatDate(ownership.trial_ends_at)}
                    </span>
                  )}
                  {standardTrialActive && ownership?.trial_ends_at && (
                    <span className="text-xs font-medium text-gray-600 bg-white/80 px-2 py-1 rounded-full">
                      {standardTrialDaysRemaining}d left
                    </span>
                  )}
                </div>
                
                <div className="flex flex-col items-center text-center h-full">
                  <motion.div 
                    className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transition-shadow mt-6"
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Clock className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">
                    RelationFlips Trial
                  </h3>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed text-sm">
                    7-day free trial with full access
                  </p>
                  
                  <ul className="space-y-2 text-sm text-gray-700 mb-4 text-left w-full flex-grow">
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
                    <div className="w-full mb-4 p-3 bg-gradient-to-r from-teal/10 to-teal/5 rounded-xl border border-teal/20">
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <Calendar className="w-4 h-4 text-teal" />
                        <span className="text-sm font-semibold text-gray-800">
                          Expires {formatDate(ownership.trial_ends_at)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">
                        Choose Standard, Plus, or Journal
                      </p>
                    </div>
                  )}
                  
                  {standardTrialExpired && (
                    <div className="w-full pt-6 border-t border-gray-200">
                      <motion.button 
                        className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => router.push('/shop')}
                      >
                        Visit Store
                      </motion.button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* STANDARD CARD (same as before) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: showTrialCard ? 0.2 : 0.1 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (standardHasAccess) {
                  onSelectTier('standard');
                  onContinue();
                } else {
                  router.push('/shop');
                }
              }}
              className="relative group cursor-pointer bg-white/95 backdrop-blur-sm p-6 lg:p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-[#ffd9c0] hover:border-[#ff6f61]"
            >
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                {standardOwned && (
                  <span className="bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Owned
                  </span>
                )}
                {!standardOwned && standardTrialActive && (
                  <>
                    <span className="bg-teal text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Trial Active
                    </span>
                    <span className="text-xs font-medium text-gray-600 bg-white/80 px-2 py-1 rounded-full">
                      {standardTrialDaysRemaining}d left
                    </span>
                  </>
                )}
                {!standardOwned && standardTrialExpired && ownership?.trial_ends_at && (
                  <span className="bg-gray-400 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg">
                    Expired {formatDate(ownership.trial_ends_at)}
                  </span>
                )}
              </div>
              
              <div className="flex flex-col items-center text-center h-full">
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transition-shadow mt-6"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Crown className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-2xl font-black text-gray-900 mb-3">
                  RelationFlips Standard
                </h3>
                
                <p className="text-gray-700 mb-4 leading-relaxed text-sm">
                  Unlimited access to all foundations
                </p>
                
                <ul className="space-y-2 text-sm text-gray-700 mb-4 text-left w-full flex-grow">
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
                
                {!standardOwned && standardTrialActive && ownership?.trial_ends_at && (
                  <div className="w-full mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
                    <p className="text-xs text-amber-800 font-medium">
                      Trial expires {formatDate(ownership.trial_ends_at)}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      Purchase to keep access
                    </p>
                  </div>
                )}
                
                <div className="w-full pt-6 border-t border-gray-200">
                  <motion.button 
                    className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {standardHasAccess ? 'Start FlipSession' : 'Get Standard'}
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* PLUS CARD (same as before) */}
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
                if (plusHasAccess) {
                  onSelectTier('plus');
                  onContinue();
                } else {
                  router.push('/shop');
                }
              }}
              className={`relative group cursor-pointer bg-white/95 backdrop-blur-sm p-6 lg:p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-[#ffd9c0] hover:border-[#ff6f61] ${plusRequiresStandard ? 'opacity-75' : ''}`}
            >
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                {plusRequiresStandard ? (
                  <span className="bg-gray-400 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Requires Standard
                  </span>
                ) : plusOwned ? (
                  <span className="bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Active
                  </span>
                ) : (plusAccessViaPlusTrial || plusAccessViaStandardTrial) ? (
                  <>
                    <span className="bg-teal text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Trial Active
                    </span>
                    <span className="text-xs font-medium text-gray-600 bg-white/80 px-2 py-1 rounded-full">
                      {plusAccessViaPlusTrial ? plusTrialDaysRemaining : standardTrialDaysRemaining}d left
                    </span>
                  </>
                ) : plusTrialExpired && ownership?.plus_trial_ends_at ? (
                  <span className="bg-gray-400 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg">
                    Expired {formatDate(ownership.plus_trial_ends_at)}
                  </span>
                ) : null}
              </div>
              
              <div className="flex flex-col items-center text-center h-full">
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transition-shadow mt-6"
                  whileHover={{ rotate: -5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Sparkles className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-2xl font-black text-gray-900 mb-3">
                  RelationFlips+
                </h3>
                
                <p className="text-gray-700 mb-4 leading-relaxed text-sm">
                  AI insights for couples
                </p>
                
                <ul className="space-y-2 text-sm text-gray-700 mb-4 text-left w-full flex-grow">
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
                
                {!plusOwned && plusAccessViaPlusTrial && ownership?.plus_trial_ends_at && (
                  <div className="w-full mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
                    <p className="text-xs text-amber-800 font-medium">
                      Plus trial expires {formatDate(ownership.plus_trial_ends_at)}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      Subscribe to keep Plus features
                    </p>
                  </div>
                )}
                
                {!plusOwned && plusAccessViaStandardTrial && ownership?.trial_ends_at && (
                  <div className="w-full mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
                    <p className="text-xs text-amber-800 font-medium">
                      Trial expires {formatDate(ownership.trial_ends_at)}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      Purchase Standard or Plus to continue
                    </p>
                  </div>
                )}
                
                {plusRequiresStandard && (
                  <div className="w-full mb-4 p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <p className="text-xs text-gray-600">
                      Get Standard first to unlock Plus
                    </p>
                  </div>
                )}
                
                <div className="w-full pt-6 border-t border-gray-200">
                  <motion.button 
                    className={`w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 ${plusRequiresStandard ? 'opacity-50 cursor-not-allowed' : ''}`}
                    whileHover={plusRequiresStandard ? {} : { scale: 1.05 }}
                    whileTap={plusRequiresStandard ? {} : { scale: 0.95 }}
                  >
                    {plusRequiresStandard 
                      ? 'Get Standard First' 
                      : plusHasAccess 
                        ? 'Start FlipSession' 
                        : 'Get Plus'
                    }
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* FLIPJOURNAL CARD (NEW) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: showTrialCard ? 0.4 : 0.3 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (journalHasAccess) {
                  onSelectTier('journal');
                  onContinue();
                } else {
                  router.push('/shop');
                }
              }}
              className="relative group cursor-pointer bg-white/95 backdrop-blur-sm p-6 lg:p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-[#ffd9c0] hover:border-[#ff6f61]"
            >
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                {journalOwned && (
                  <span className="bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Owned
                  </span>
                )}
                {!journalOwned && journalTrialActive && (
                  <>
                    <span className="bg-teal text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Trial Active
                    </span>
                    <span className="text-xs font-medium text-gray-600 bg-white/80 px-2 py-1 rounded-full">
                      {journalTrialDaysRemaining}d left
                    </span>
                  </>
                )}
                {!journalOwned && journalTrialExpired && ownership?.journal_trial_ends_at && (
                  <span className="bg-gray-400 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg">
                    Expired {formatDate(ownership.journal_trial_ends_at)}
                  </span>
                )}
              </div>
              
              <div className="flex flex-col items-center text-center h-full">
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transition-shadow mt-6"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <BookOpen className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-2xl font-black text-gray-900 mb-3">
                  FlipJournal™
                </h3>
                
                <p className="text-gray-700 mb-4 leading-relaxed text-sm">
                  AI insights for self-reflection
                </p>
                
                <ul className="space-y-2 text-sm text-gray-700 mb-4 text-left w-full flex-grow">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    Solo reflection sessions
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    Personal growth insights
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    Trend analysis over time
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    Voice & text responses
                  </li>
                </ul>
                
                {!journalOwned && journalTrialActive && ownership?.journal_trial_ends_at && (
                  <div className="w-full mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
                    <p className="text-xs text-amber-800 font-medium">
                      Trial expires {formatDate(ownership.journal_trial_ends_at)}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      Purchase to keep access
                    </p>
                  </div>
                )}
                
                <div className="w-full pt-6 border-t border-gray-200">
                  <motion.button 
                    className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {journalHasAccess ? 'Start Journal' : 'Get FlipJournal'}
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
