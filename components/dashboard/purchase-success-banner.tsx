// File: components/dashboard/purchase-success-banner.tsx
// Created: 2024-12-16
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Purchase Success Banner Component (Simplified)
// CHANGES v1.1.0: Simplified design, coral colors only, minimal animations

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  X, 
  ArrowRight,
  Heart,
  Sparkles
} from 'lucide-react';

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
      // Clear all possible cart keys
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith('rf_cart_')) {
          localStorage.removeItem(key);
        }
      });
      
      // Also clear legacy cart key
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
        icon: Sparkles,
        iconColor: 'text-purple-600',
        bgColor: 'bg-gradient-to-r from-purple-50 to-pink-50',
        borderColor: 'border-purple-200',
        title: 'Welcome to RelationFlips Complete!',
        description: 'You now have access to everything: 1,500+ questions, AI insights, and voice transcription.',
        ctaText: 'Start Your First Session',
        ctaLink: '/flip-session'
      };
    } else if (purchaseType === 'plus' || hasPlus) {
      return {
        icon: Sparkles,
        iconColor: 'text-purple-600',
        bgColor: 'bg-gradient-to-r from-purple-50 to-pink-50',
        borderColor: 'border-purple-200',
        title: 'RelationFlips Plus Activated!',
        description: 'AI-powered insights, voice transcription, and relationship intelligence unlocked.',
        ctaText: 'Explore AI Features',
        ctaLink: '/dashboard/insights'
      };
    } else {
      return {
        icon: Heart,
        iconColor: 'text-[#ff6f61]',
        bgColor: 'bg-gradient-to-r from-[#ff6f61]/10 to-[#ffd9c0]/20',
        borderColor: 'border-[#ff6f61]/30',
        title: 'Welcome to RelationFlips!',
        description: 'You now have lifetime access to 1,500+ psychology-backed questions across 12 foundations.',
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
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="mb-6"
        >
          <div className={`${content.bgColor} ${content.borderColor} border-2 rounded-2xl shadow-sm overflow-hidden`}>
            <div className="p-6">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Icon className={`w-6 h-6 ${content.iconColor}`} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <h3 className="text-lg font-semibold text-gray-900">
                        {content.title}
                      </h3>
                    </div>
                    
                    {/* Dismiss Button */}
                    <button
                      onClick={handleDismiss}
                      className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-white/50"
                      aria-label="Dismiss"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                    {content.description}
                  </p>

                  {/* CTA Button */}
                  <Link href={content.ctaLink}>
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-[#ff6f61] hover:bg-[#ff6f61]/90 text-white rounded-lg font-medium transition-colors shadow-sm">
                      {content.ctaText}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
