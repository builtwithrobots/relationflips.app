// File: app/store/page.tsx
// Created: 2024-12-22
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Store Page with Product Categories
// CHANGES v1.0.1: Added scroll-mt-24 to sections for proper anchor link positioning under sticky header

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, Crown, Heart, ArrowRight, Shield } from 'lucide-react';
import { useCart, PLATFORM_PRODUCTS } from '@/contexts/CartContext';
import { useUser } from '@clerk/nextjs';
import { ProductCard } from '@/app/pricing/_components/ProductCard';
import { LifeStagePackCard } from './_components/LifeStagePackCard';
import { GradientSeparator } from '@/components/ui/SectionSeparator';

interface UserOwnership {
  hasStandard: boolean;
  hasPlus: boolean;
  purchased_products: string[];
  subscription_status: string;
}

// Life Stage Packs Configuration
const LIFE_STAGE_PACKS = [
  {
    id: 'just-dating',
    name: 'Just Dating',
    description: 'Navigate early relationship questions',
    icon: Heart,
    gradient: 'from-pink-400 to-rose-500',
    questionCount: 96,
    price: 9.99,
    features: [
      'Getting to know each other deeply',
      'Exploring compatibility',
      'Building emotional connection',
      'Understanding expectations',
    ],
  },
  {
    id: 'engaged',
    name: 'Engaged',
    description: 'Prepare for marriage together',
    icon: Sparkles,
    gradient: 'from-purple-400 to-indigo-500',
    questionCount: 96,
    price: 9.99,
    features: [
      'Pre-marriage conversations',
      'Financial planning alignment',
      'Family dynamics exploration',
      'Life goals & vision sharing',
    ],
  },
  {
    id: 'newlywed',
    name: 'Newlywed',
    description: 'Build your foundation as partners',
    icon: Crown,
    gradient: 'from-amber-400 to-orange-500',
    questionCount: 96,
    price: 9.99,
    features: [
      'First year together insights',
      'Establishing routines & rituals',
      'Conflict resolution practice',
      'Creating shared traditions',
    ],
  },
];

export default function StorePage() {
  const router = useRouter();
  const { addItem, state: cartState } = useCart();
  const { user, isLoaded } = useUser();
  const [ownership, setOwnership] = useState<UserOwnership>({
    hasStandard: false,
    hasPlus: false,
    purchased_products: [],
    subscription_status: 'free',
  });
  const [isLoadingOwnership, setIsLoadingOwnership] = useState(true);

  // Check user ownership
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
            hasStandard: data.purchased_products?.includes('standard') || false,
            hasPlus: data.subscription_status === 'plus',
            purchased_products: data.purchased_products || [],
            subscription_status: data.subscription_status || 'free',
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

  // Button state logic (same as pricing page)
  const getButtonState = (productId: string) => {
    if (isLoadingOwnership) {
      return { text: 'Loading...', disabled: true, variant: 'disabled' as const };
    }

    const isOwned = productId === 'standard' ? ownership.hasStandard : ownership.hasPlus;
    const isInCart = cartState.items.some(item => item.product.id === productId);

    if (isOwned) {
      return { text: 'Start Session', disabled: false, variant: 'owned' as const };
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

  const handleAddToCart = (productId: string) => {
    if (!isLoaded || !user) {
      router.push('/sign-up?redirect=/store');
      return;
    }

    const isOwned = productId === 'standard' ? ownership.hasStandard : ownership.hasPlus;
    if (isOwned) return;

    const product = PLATFORM_PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    addItem(product);
  };

  const handleStartSession = () => {
    router.push('/flip-session');
  };

  // Filter out trial, get Standard and Plus
  const standardProduct = PLATFORM_PRODUCTS.find(p => p.id === 'standard');
  const plusProduct = PLATFORM_PRODUCTS.find(p => p.id === 'plus');

  return (
    <div className="bg-white">
      <main>
        {/* Hero Section */}
        <div className="relative isolate overflow-hidden bg-gradient-to-b from-peach-50 via-white to-white">
          <div className="mx-auto max-w-7xl px-6 pt-10 pb-24 sm:pb-32 lg:flex lg:px-8 lg:pt-20">
            <div className="mx-auto max-w-4xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-5xl font-black tracking-tight text-gray-900 sm:text-7xl">
                  RelationFlips Store
                </h1>
                <p className="mt-6 text-xl leading-8 text-gray-600 max-w-2xl mx-auto">
                  Choose the right tools for your relationship journey. From conversation foundations to life stage-specific question packs.
                </p>
              </motion.div>

              {/* Quick Category Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-10 flex items-center justify-center gap-x-6"
              >
                <a
                  href="#foundation-products"
                  className="text-sm font-semibold leading-6 text-gray-900 hover:text-primary-600 transition-colors"
                >
                  Foundation Products <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#life-stage-packs"
                  className="text-sm font-semibold leading-6 text-gray-900 hover:text-primary-600 transition-colors"
                >
                  Life Stage Packs <span aria-hidden="true">→</span>
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        <GradientSeparator />

        {/* Foundation Products Section */}
        <div id="foundation-products" className="scroll-mt-24 mx-auto max-w-7xl px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Foundation Products
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Build your relationship conversation foundation
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12 max-w-5xl mx-auto">
            {standardProduct && (
              <ProductCard
                product={standardProduct}
                index={0}
                isOwned={ownership.hasStandard}
                isFeatured={false}
                buttonState={getButtonState('standard')}
                onAddToCart={() => handleAddToCart('standard')}
                onStartSession={handleStartSession}
                hasStandardInCart={ownership.hasStandard || cartState.items.some(item => item.product.id === 'standard')}
              />
            )}
            {plusProduct && (
              <ProductCard
                product={plusProduct}
                index={1}
                isOwned={ownership.hasPlus}
                isFeatured={true}
                buttonState={getButtonState('plus')}
                onAddToCart={() => handleAddToCart('plus')}
                onStartSession={handleStartSession}
                hasStandardInCart={ownership.hasStandard || cartState.items.some(item => item.product.id === 'standard')}
              />
            )}
          </div>

          {/* Trust Signal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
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

        <GradientSeparator />

        {/* Life Stage Packs Section */}
        <div id="life-stage-packs" className="scroll-mt-24 mx-auto max-w-7xl px-6 lg:px-8 py-16 sm:py-20 bg-gradient-to-b from-white to-peach-50">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-semibold text-amber-700">Coming Soon</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Life Stage FlipPacks
              </h2>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Targeted question collections for your specific relationship stage. 96+ questions crafted for each life milestone.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12 max-w-6xl mx-auto">
            {LIFE_STAGE_PACKS.map((pack, index) => (
              <LifeStagePackCard
                key={pack.id}
                pack={pack}
                index={index}
              />
            ))}
          </div>

          {/* Waitlist CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-br from-coral to-peach rounded-3xl p-8 max-w-2xl mx-auto shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-4">
                Be the First to Know
              </h3>
              <p className="text-white/90 mb-6">
                Join the waitlist to get notified when Life Stage Packs launch
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 rounded-xl px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button className="bg-white text-coral font-semibold px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 shadow-lg">
                  Notify Me
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        <GradientSeparator />

        {/* Final CTA */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Ready to deepen your connection?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Start with RelationFlips Standard and upgrade to Plus for AI-powered insights
            </p>
            <div className="mt-8">
              <a
                href="#foundation-products"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-8 py-4 text-base font-semibold text-white shadow-lg hover:from-primary-600 hover:to-primary-700 transition-all"
              >
                Shop Foundation Products
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
