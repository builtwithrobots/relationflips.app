// File: app/pricing/page.tsx
// Created: 2024-12-16
// Version: 3.0.6
// Last Version: 3.0.5
// RelationFlips™ - Pricing Page with Ownership Display & Purchase Prevention
// CHANGES v3.0.6: Standard button shows "Get RelationFlips Standard" when trial expired

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Zap, Shield, Lightbulb } from 'lucide-react';
import { useCart, PLATFORM_PRODUCTS } from '@/contexts/CartContext';
import { useUser } from '@clerk/nextjs';
import { PricingHero } from './_components/PricingHero';
import { ProductCard } from './_components/ProductCard';
import { PricingTestimonials } from './_components/PricingTestimonials';
import { ComparisonTable } from './_components/ComparisonTable';
import { PricingFAQ } from './_components/PricingFAQ';
import { PricingCTA } from './_components/PricingCTA';

// ✨ Section Separators for visual depth
import { 
  GradientSeparator,
  HandshakeSeparator
} from '@/components/ui/SectionSeparator';

interface TrialStatus {
  isActive: boolean;
  daysRemaining: number;
  hasUsed: boolean;
}

interface UserOwnership {
  hasStandard: boolean;
  hasPlus: boolean;
  purchased_products: string[];
  subscription_status: string;
  trialStatus: TrialStatus;
  plusTrialStatus: {
    isActive: boolean;
    daysRemaining: number;
  };
}

export default function PricingPage() {
  const router = useRouter();
  const { addItem, state: cartState } = useCart();
  const { user, isLoaded } = useUser();
  const [ownership, setOwnership] = useState<UserOwnership>({
    hasStandard: false,
    hasPlus: false,
    purchased_products: [],
    subscription_status: 'free',
    trialStatus: {
      isActive: false,
      daysRemaining: 0,
      hasUsed: false
    },
    plusTrialStatus: {
      isActive: false,
      daysRemaining: 0
    }
  });
  const [isLoadingOwnership, setIsLoadingOwnership] = useState(true);
  const [startingTrial, setStartingTrial] = useState(false);

  // ================================================================
  // OWNERSHIP & TRIAL STATUS CHECKING
  // ================================================================

  useEffect(() => {
    async function checkOwnership() {
      if (!isLoaded || !user) {
        setIsLoadingOwnership(false);
        return;
      }

      try {
        const response = await fetch('/api/user/status');
        if (response.ok) {
          const data = await response.json();
          
          setOwnership({
            hasStandard: data.hasStandard || false,
            hasPlus: data.hasPlus || false,
            purchased_products: data.purchased_products || [],
            subscription_status: data.subscription_status || 'free',
            trialStatus: {
              isActive: data.trial_active || false,
              daysRemaining: data.trial_days_left || 0,
              hasUsed: !!data.trial_ends_at
            },
            plusTrialStatus: {
              isActive: data.plus_trial_active || false,
              daysRemaining: data.plus_trial_days_left || 0
            }
          });
        }
      } catch (error) {
        console.error('Error checking ownership:', error);
      } finally {
        setIsLoadingOwnership(false);
      }
    }

    checkOwnership();
  }, [isLoaded, user]);

  // ================================================================
  // TRIAL START HANDLER
  // ================================================================

  const handleStartTrial = async () => {
    if (!isLoaded || !user) {
      router.push('/sign-up?redirect=/pricing');
      return;
    }

    if (ownership.trialStatus.hasUsed) {
      return; // Already used trial
    }

    setStartingTrial(true);
    try {
      const response = await fetch('/api/trial/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Failed to start trial');
        setStartingTrial(false);
        return;
      }

      // Trial started successfully - redirect to flip-session
      router.push('/flip-session?trial=started');
    } catch (error) {
      console.error('Trial start error:', error);
      alert('Failed to start trial. Please try again.');
      setStartingTrial(false);
    }
  };

  // ================================================================
  // BUTTON STATE LOGIC
  // ================================================================

  const getButtonState = (productId: string) => {
    if (isLoadingOwnership) {
      return { text: 'Loading...', disabled: true, variant: 'disabled' as const };
    }

    // Trial-specific logic
    if (productId === 'trial') {
      // ✅ If user owns Standard or Plus, trial is unavailable
      if (ownership.hasStandard || ownership.hasPlus) {
        return { text: 'Unavailable', disabled: true, variant: 'disabled' as const };
      }
      if (ownership.trialStatus.isActive) {
        return { text: 'Continue Trial', disabled: false, variant: 'trial' as const };
      }
      if (ownership.trialStatus.hasUsed && !ownership.trialStatus.isActive) {
        return { text: 'Trial Used', disabled: true, variant: 'disabled' as const };
      }
      if (startingTrial) {
        return { text: 'Starting...', disabled: true, variant: 'disabled' as const };
      }
      return { text: 'Start Free Trial', disabled: false, variant: 'trial' as const };
    }

    // Standard/Plus logic
    const isOwned = productId === 'standard' ? ownership.hasStandard : ownership.hasPlus;
    const isInCart = cartState.items.some(item => item.product.id === productId);

    // ✅ OWNED - Show "Start Session" button
    if (isOwned) {
      return { text: 'Start Session', disabled: false, variant: 'owned' as const };
    }

    // In cart
    if (isInCart) {
      return { text: 'In Cart', disabled: false, variant: 'inCart' as const };
    }

    // ✅ TRIAL ACTIVE OR EXPIRED + STANDARD NOT OWNED - Show upgrade path
    if (productId === 'standard' && ownership.trialStatus.hasUsed && !ownership.hasStandard) {
      return { text: 'Get RelationFlips Standard', disabled: false, variant: 'default' as const };
    }

    // Plus requires Standard
    if (productId === 'plus' && !ownership.hasStandard && !cartState.items.some(item => item.product.id === 'standard')) {
      return { text: 'Requires Standard', disabled: true, variant: 'requires' as const };
    }

    const product = PLATFORM_PRODUCTS.find(p => p.id === productId);
    return { text: product?.tagline || 'Add to Cart', disabled: false, variant: 'default' as const };
  };

  // ================================================================
  // ADD TO CART HANDLER
  // ================================================================

  const handleAddToCart = (productId: string) => {
    if (!isLoaded || !user) {
      router.push('/sign-up?redirect=/pricing');
      return;
    }

    // ✅ PREVENT DUPLICATE PURCHASES
    const isOwned = productId === 'standard' ? ownership.hasStandard : ownership.hasPlus;
    if (isOwned) {
      console.log('❌ Product already owned:', productId);
      return;
    }

    const product = PLATFORM_PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    addItem(product);
  };

  // ================================================================
  // START SESSION HANDLER (for owned products)
  // ================================================================

  const handleStartSession = () => {
    router.push('/flip-session');
  };

  // ================================================================
  // RENDER
  // ================================================================

  return (
    <div className="bg-white">
      <main>
        {/* Hero Section */}
        <PricingHero />

        {/* ✨ SEPARATOR: Hero → Product Cards */}
        <GradientSeparator />

        {/* Product Cards Section */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 sm:py-20">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Choose Your Plan
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Start with a free trial, upgrade for lifetime access, get relationship intelligence
            </p>
          </div>

          {/* Product Cards Grid - 3 COLUMNS with Trial first */}
          <div className="grid grid-cols-1 gap-16 sm:gap-12 lg:grid-cols-3 lg:gap-8 max-w-7xl mx-auto mb-16">
            {PLATFORM_PRODUCTS.map((product, index) => {
              const buttonState = getButtonState(product.id);
              const isOwned = (product.id === 'standard' && ownership.hasStandard) || (product.id === 'plus' && ownership.hasPlus);
              const isFeatured = product.id === 'plus';
              const hasStandardInCart = ownership.hasStandard || cartState.items.some(item => item.product.id === 'standard');

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  isOwned={isOwned}
                  isFeatured={isFeatured}
                  trialStatus={product.id === 'trial' ? ownership.trialStatus : undefined}
                  buttonState={buttonState}
                  onAddToCart={() => handleAddToCart(product.id)}
                  onStartSession={handleStartSession}
                  onStartTrial={product.id === 'trial' ? handleStartTrial : undefined}
                  hasStandardInCart={hasStandardInCart}
                />
              );
            })}
          </div>

          {/* Trial Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-7xl mx-auto mb-8"
          >
            <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-peach-50 rounded-2xl p-6 text-center border border-amber-200">
              <div className="flex items-center justify-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-600" />
                <p className="text-sm sm:text-base text-gray-700">
                  <span className="font-semibold text-amber-700">Pro Tip:</span> Start with the free trial to experience all Standard features risk-free for 7 days.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bundle Savings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-4 max-w-7xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-green-50 px-6 py-3 rounded-full ring-1 ring-green-200">
              <Zap className="w-5 h-5 text-green-600" />
              <span className="text-sm font-semibold text-green-700">
                Bundle & Save: Get both for $39.99 first month (save $5)
              </span>
            </div>
          </motion.div>

          {/* Money-Back Guarantee */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center gap-2 text-gray-600">
              <Shield className="w-5 h-5 text-[#2d7d7d]" />
              <span className="text-sm font-medium">
                30-Day Money-Back Guarantee • Cancel Anytime
              </span>
            </div>
          </motion.div>
        </div>

        {/* ✨ SEPARATOR: Product Cards → Testimonials */}
        <GradientSeparator />

        {/* Testimonials */}
        <PricingTestimonials />

        {/* ✨ SEPARATOR: Testimonials → Comparison */}
        <GradientSeparator />

        {/* Competitive Comparison */}
        <ComparisonTable />

        {/* ✨ SEPARATOR: Comparison → FAQ (Connection theme) */}
        <HandshakeSeparator />

        {/* FAQ Section */}
        <PricingFAQ />

        {/* ✨ SEPARATOR: FAQ → Final CTA */}
        <GradientSeparator />

        {/* Final CTA */}
        <PricingCTA />
      </main>
    </div>
  );
}
