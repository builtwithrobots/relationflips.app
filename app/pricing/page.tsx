// File: app/pricing/page.tsx
// Created: 2024-12-14
// Version: 2.1.0
// Last Version: 2.0.4
// RelationFlips™ - Pricing Page (Componentized)
// CHANGES v2.1.0: Added section separators (Gradient, Wave, Glow, Decorative) for visual depth

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield } from '@/lib/icons';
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
  WaveSeparator,
  DecorativeSeparator,
  GlowSeparator
} from '@/components/ui/SectionSeparator';

export default function PricingPage() {
  const { addItem, state: cartState } = useCart();
  const { user, isLoaded } = useUser();
  const [ownership, setOwnership] = useState<{
    hasStandard: boolean;
    hasPlus: boolean;
  }>({ hasStandard: false, hasPlus: false });
  const [isLoadingOwnership, setIsLoadingOwnership] = useState(true);

  // ================================================================
  // OWNERSHIP CHECKING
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
  // BUTTON STATE LOGIC
  // ================================================================

  const getButtonState = (productId: string) => {
    if (isLoadingOwnership) {
      return { text: 'Loading...', disabled: true, variant: 'disabled' as const };
    }

    const isOwned = productId === 'standard' ? ownership.hasStandard : ownership.hasPlus;
    const isInCart = cartState.items.some(item => item.product.id === productId);

    if (isOwned) {
      return { text: 'Go to Dashboard', disabled: false, variant: 'owned' as const };
    }

    if (isInCart) {
      return { text: 'In Cart', disabled: false, variant: 'inCart' as const };
    }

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
    const product = PLATFORM_PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    addItem(product);
  };

  // ================================================================
  // RENDER
  // ================================================================

  return (
    <div className="bg-white">
      <main>
        {/* Hero Section */}
        <PricingHero />

        {/* ✨ SEPARATOR: Hero → Product Cards (Subtle transition) */}
        <GradientSeparator />

        {/* Product Cards Section */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 sm:py-20">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Choose Your Plan
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Start with our foundation, upgrade for AI insights
            </p>
          </div>

          {/* Product Cards Grid - MOBILE SPACING FIXED */}
          <div className="grid grid-cols-1 gap-16 sm:gap-12 lg:grid-cols-2 lg:gap-8 max-w-5xl mx-auto">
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
                  buttonState={buttonState}
                  onAddToCart={() => handleAddToCart(product.id)}
                  hasStandardInCart={hasStandardInCart}
                />
              );
            })}
          </div>

          {/* Bundle Savings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 max-w-5xl mx-auto text-center"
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
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-2 text-gray-600">
              <Shield className="w-5 h-5 text-[#2d7d7d]" />
              <span className="text-sm font-medium">
                30-Day Money-Back Guarantee • Cancel Anytime
              </span>
            </div>
          </motion.div>
        </div>

        {/* ✨ SEPARATOR: Product Cards → Testimonials (Major transition) */}
        <WaveSeparator />

        {/* Testimonials */}
        <PricingTestimonials />

        {/* ✨ SEPARATOR: Testimonials → Comparison (Soft glow) */}
        <GlowSeparator />

        {/* Competitive Comparison */}
        <ComparisonTable />

        {/* ✨ SEPARATOR: Comparison → FAQ (Decorative with heart) */}
        <DecorativeSeparator />

        {/* FAQ Section */}
        <PricingFAQ />

        {/* ✨ SEPARATOR: FAQ → Final CTA (Clean finish) */}
        <GradientSeparator />

        {/* Final CTA */}
        <PricingCTA />
      </main>
    </div>
  );
}
