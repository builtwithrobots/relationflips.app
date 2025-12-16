// File: components/dashboard/purchase-success-banner.tsx
// Created: 2024-12-16
// Version: 1.0.0
// RelationFlips™ - Purchase Success Banner Component
// Shows celebration banner after successful purchase and clears cart

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, 
  Sparkles, 
  X, 
  ArrowRight,
  Heart,
  Brain
} from 'lucide-react';
import { Button } from '@/components/dashboard/button';

interface PurchaseSuccessBannerProps {
  purchaseType: string;
  hasStandard: boolean;
  hasPlus: boolean;
}

export function PurchaseSuccessBanner({ 
  purchaseType, 
  hasStandard, 
  hasPlus 
}: PurchaseSuccessBannerProps) {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(true);

  // Clear cart on mount
  useEffect(() => {
    try {
      // Clear cart from localStorage
      localStorage.removeItem('relationflips_cart');
      
      // Trigger a storage event to update CartContext
      window.dispatchEvent(new Event('storage'));
    } catch (error) {
      console.error('Failed to clear cart:', error);
    }
  }, []);

  // Auto-dismiss after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      handleDismiss();
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    // Clean up URL params after animation
    setTimeout(() => {
      router.replace('/dashboard', { scroll: false });
    }, 300);
  };

  // Determine banner content based on purchase type
  const getBannerContent = () => {
    if (purchaseType === 'bundle' || (hasStandard && hasPlus)) {
      return {
        title: '🎉 Welcome to RelationFlips Complete!',
        description: 'You now have access to everything: 1,500+ questions, AI insights, and voice transcription.',
        gradient: 'from-purple-500 via-pink-500 to-orange-500',
        icon: Brain,
        ctaText: 'Start Your First Session',
        ctaLink: '/flip-session'
      };
    } else if (purchaseType === 'plus' || hasPlus) {
      return {
        title: '✨ RelationFlips Plus Activated!',
        description: 'Unlock AI-powered insights, voice transcription, and relationship intelligence.',
        gradient: 'from-purple-500 to-pink-500',
        icon: Brain,
        ctaText: 'Explore AI Features',
        ctaLink: '/dashboard/insights'
      };
    } else {
      return {
        title: '💝 Welcome to RelationFlips!',
        description: 'You now have lifetime access to 1,500+ psychology-backed questions across 12 foundations.',
        gradient: 'from-[#ff6f61] to-[#ffd9c0]',
        icon: Heart,
        ctaText: 'Start Your First Session',
        ctaLink: '/flip-session'
      };
    }
  };

  const content = getBannerContent();
  const Icon = content.icon;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative"
        >
          <div className={`bg-gradient-to-r ${content.gradient} rounded-2xl shadow-xl overflow-hidden`}>
            {/* Animated background particles */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse delay-75" />
            </div>

            {/* Content */}
            <div className="relative p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.2,
                      type: 'spring',
                      stiffness: 200
                    }}
                    className="flex-shrink-0"
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                  </motion.div>

                  {/* Text Content */}
                  <div className="flex-1 min-w-0">
                    <motion.h2
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      className="text-xl sm:text-2xl font-bold text-white mb-2"
                    >
                      {content.title}
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 }}
                      className="text-sm sm:text-base text-white/90 mb-4"
                    >
                      {content.description}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 }}
                      className="flex flex-col sm:flex-row gap-3"
                    >
                      <Link href={content.ctaLink}>
                        <Button
                          className="bg-white text-gray-900 hover:bg-white/90 shadow-lg"
                        >
                          {content.ctaText}
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Link href="/dashboard/billing">
                        <Button
                          variant="ghost"
                          className="text-white border-white/30 hover:bg-white/10"
                        >
                          View Receipt
                        </Button>
                      </Link>
                    </motion.div>
                  </div>
                </div>

                {/* Dismiss Button */}
                <button
                  onClick={handleDismiss}
                  className="flex-shrink-0 text-white/80 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
                  aria-label="Dismiss"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Success Checkmark Animation */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ 
                  duration: 0.5,
                  delay: 0.1,
                  type: 'spring',
                  stiffness: 200
                }}
                className="absolute top-4 right-4 hidden lg:block"
              >
                <div className="relative">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                    className="absolute inset-0 w-16 h-16 bg-white/30 rounded-full"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
