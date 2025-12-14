// File: app/pricing/page.tsx-
// Created: 2024-12-14
// Version: 1.1.4
// Last Version: 1.1.3
// RelationFlips™ - Pricing Page with Cart Integration
// CHANGES v1.1.4: Fixed addItem to use PlatformProduct type (not FlipPackItem)
// CHANGES v1.1.3: Removed billingType from addItem (not in FlipPackProduct type)
// CHANGES v1.1.2: Fixed cart product type - "platform" → "flippack"
// CHANGES v1.1.1: Fixed icon import - CheckIcon → Check
// CHANGES v1.1.0: Added "Owned" badges and "Go to Dashboard" buttons

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Check, 
  Sparkles, 
  Brain,
  X,
  Zap,
  ArrowRight,
  Plus as PlusIcon,
  Minus as MinusIcon
} from '@/lib/icons';
import { useCart } from '@/contexts/CartContext';
import { useUser } from '@clerk/nextjs';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';

// ================================================================
// PRODUCT DATA
// ================================================================

const products = [
  {
    id: 'standard',
    name: 'RelationFlips Standard',
    tagline: 'Build Your Foundation',
    price: 24.99,
    billingType: 'one-time',
    icon: Sparkles,
    gradient: 'from-coral to-peach',
    description: 'Everything you need for meaningful conversations and deeper connections.',
    features: [
      '1,500+ psychology-backed questions',
      '12 Relationship Foundations framework',
      'VibeCheck™ intensity adjustment (Chill → Spicy → Wild)',
      'Anti-stale algorithm (never repeat questions)',
      '20-question FlipSessions',
      'Foundation-specific filtering',
      'Couples, friends, and group modes',
      'Lifetime access, no subscription',
    ],
    cta: 'Get Started',
    featured: false,
  },
  {
    id: 'plus',
    name: 'RelationFlips Plus',
    tagline: 'Add AI-Powered Insights',
    price: 19.99,
    billingType: 'monthly',
    icon: Brain,
    gradient: 'from-teal to-teal/80',
    description: 'Advanced AI analysis that turns conversations into relationship intelligence.',
    features: [
      'Everything in Standard',
      'AI InsightEngine™ powered by Claude',
      'Real-time conversation analysis',
      'Voice transcription with speaker detection',
      'Relationship pattern recognition',
      'Foundation strength assessments',
      'Personalized growth recommendations',
      'Privacy-first: transcripts never stored',
    ],
    cta: 'Add AI Insights',
    featured: true,
    requiresStandard: true,
  },
];

// ================================================================
// COMPETITIVE COMPARISON DATA
// ================================================================

const competitiveFeatures = [
  {
    name: 'Questions Available',
    relationflips: '1,500+',
    competitors: '100-300',
    highlight: true,
  },
  {
    name: 'Psychology-Backed Content',
    relationflips: true,
    competitors: false,
    highlight: true,
  },
  {
    name: 'AI-Powered Insights',
    relationflips: true,
    competitors: false,
    highlight: true,
  },
  {
    name: 'Intensity Control (VibeCheck™)',
    relationflips: true,
    competitors: false,
    highlight: false,
  },
  {
    name: 'Anti-Stale Algorithm',
    relationflips: true,
    competitors: false,
    highlight: false,
  },
  {
    name: 'Foundation Framework',
    relationflips: '12 Foundations',
    competitors: 'Random categories',
    highlight: false,
  },
  {
    name: 'Voice Transcription',
    relationflips: true,
    competitors: false,
    highlight: false,
  },
  {
    name: 'Pricing Model',
    relationflips: 'One-time + Optional AI',
    competitors: 'One-time physical deck',
    highlight: false,
  },
];

// ================================================================
// FAQ DATA
// ================================================================

const faqs = [
  {
    question: 'What\'s the difference between Standard and Plus?',
    answer: 'Standard gives you lifetime access to our complete 1,500+ question library with all FlipSession features. Plus adds AI-powered InsightEngine™ that analyzes your conversations in real-time, identifies relationship patterns, and provides personalized growth recommendations. Think of Standard as the questions, Plus as the intelligence.',
  },
  {
    question: 'Do I need Standard to use Plus?',
    answer: 'Yes. RelationFlips Plus is an add-on subscription that enhances your Standard experience with AI insights. You must own Standard (one-time $24.99) before adding Plus ($19.99/month). This "land and expand" model ensures you always have access to the core questions even if you pause your Plus subscription.',
  },
  {
    question: 'How does the 30-day Plus trial work?',
    answer: 'New Standard purchases include a free 30-day trial of Plus features. Experience the full power of AI-driven relationship insights before deciding if you want to continue with the monthly subscription. No credit card required for the trial—you\'ll be prompted to subscribe when the trial ends.',
  },
  {
    question: 'What makes RelationFlips different from other conversation card games?',
    answer: 'We offer 7x more content (1,500+ vs ~200 questions), psychology-backed frameworks developed by relationship experts, anti-stale algorithms that prevent repetition, and optional AI insights that turn conversations into actionable relationship intelligence. Plus, we\'re digital—no lost cards, instant updates, and always accessible.',
  },
  {
    question: 'Can I cancel Plus anytime?',
    answer: 'Absolutely. RelationFlips Plus is a monthly subscription with no long-term commitment. Cancel anytime and you\'ll retain access through the end of your billing period. Your Standard access remains lifetime regardless of Plus status.',
  },
  {
    question: 'Is my conversation data private?',
    answer: 'Yes. Voice transcripts are processed through AssemblyAI and immediately deleted from their servers. AI analysis happens in real-time and insights are stored only in your private account. We never share, sell, or train models on your relationship data. Privacy is a core foundation (literally—it\'s one of our 12 Foundations).',
  },
];

// ================================================================
// MAIN COMPONENT
// ================================================================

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
    const isInCart = cartState.items.some(item => item.id === productId);

    if (isOwned) {
      return { text: 'Go to Dashboard', disabled: false, variant: 'owned' as const };
    }

    if (isInCart) {
      return { text: 'In Cart', disabled: false, variant: 'inCart' as const };
    }

    // Plus requires Standard
    if (productId === 'plus' && !ownership.hasStandard && !cartState.items.some(item => item.id === 'standard')) {
      return { text: 'Requires Standard', disabled: true, variant: 'requires' as const };
    }

    return { text: products.find(p => p.id === productId)?.cta || 'Add to Cart', disabled: false, variant: 'default' as const };
  };

  // ================================================================
  // ADD TO CART HANDLER
  // ================================================================

  const handleAddToCart = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    addItem({
      id: productId,
      type: 'platform',
      name: product.name,
      description: product.tagline,
      price: product.price,
      billingType: product.billingType as 'one-time' | 'monthly',
      features: product.features,
      stripePriceId: productId === 'standard' 
        ? 'price_1S6yaqRFg79lxVdwa7YSyFfG' 
        : 'price_standard_plus',
      requires: productId === 'plus' ? 'standard' : undefined
    });
  };

  // ================================================================
  // RENDER
  // ================================================================

  return (
    <div className="bg-white">
      <main>
        {/* Hero Section */}
        <div className="relative isolate overflow-hidden bg-gradient-to-br from-coral via-peach to-coral/80">
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
                  Simple Pricing.<br />
                  Powerful Connections.
                </h1>
                <p className="mt-6 text-lg leading-8 text-white/90 max-w-2xl mx-auto">
                  Start with our complete question library, then supercharge your conversations with AI-powered insights. No hidden fees, no surprises.
                </p>
              </motion.div>
            </div>
          </div>
          
          {/* Gradient decorations */}
          <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl xl:-top-6" aria-hidden="true">
            <div
              className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-peach to-coral opacity-30"
              style={{
                clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
              }}
            />
          </div>
        </div>

        {/* Product Cards */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 -mt-16 relative z-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-8 max-w-5xl mx-auto">
            {products.map((product, index) => {
              const buttonState = getButtonState(product.id);
              const Icon = product.icon;
              const isOwned = (product.id === 'standard' && ownership.hasStandard) || (product.id === 'plus' && ownership.hasPlus);

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`
                    relative rounded-3xl bg-white p-8 shadow-2xl ring-1
                    ${product.featured 
                      ? 'ring-2 ring-teal' 
                      : 'ring-gray-200'
                    }
                  `}
                >
                  {/* Featured Badge OR Owned Badge */}
                  {isOwned ? (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="rounded-full bg-green-500 px-4 py-1.5 text-sm font-semibold text-white shadow-lg flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        Owned
                      </div>
                    </div>
                  ) : product.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="rounded-full bg-teal px-4 py-1.5 text-sm font-semibold text-white shadow-lg">
                        Most Popular
                      </div>
                    </div>
                  )}

                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-5`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Header */}
                  <div className="flex items-center justify-between gap-x-4">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {product.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">{product.tagline}</p>

                  {/* Price */}
                  <p className="mt-6 flex items-baseline gap-x-1">
                    <span className="text-5xl font-bold tracking-tight text-gray-900">
                      ${product.price}
                    </span>
                    <span className="text-sm font-semibold text-gray-600">
                      {product.billingType === 'one-time' ? 'one-time' : '/month'}
                    </span>
                  </p>

                  {/* Description */}
                  <p className="mt-6 text-sm leading-6 text-gray-600">
                    {product.description}
                  </p>

                  {/* CTA Button */}
                  {buttonState.variant === 'owned' ? (
                    <Link
                      href="/dashboard"
                      className="
                        mt-8 block w-full rounded-lg px-4 py-3 text-center text-sm font-semibold
                        bg-green-600 hover:bg-green-700 text-white
                        shadow-lg hover:shadow-xl
                        transition-all duration-200
                        focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
                        flex items-center justify-center gap-2
                      "
                    >
                      {buttonState.text}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <button
                      onClick={() => buttonState.variant === 'default' && handleAddToCart(product.id)}
                      disabled={buttonState.disabled}
                      className={`
                        mt-8 block w-full rounded-lg px-4 py-3 text-center text-sm font-semibold
                        transition-all duration-200
                        focus:outline-none focus:ring-2 focus:ring-offset-2
                        ${buttonState.variant === 'default' && !product.featured
                          ? 'bg-coral hover:bg-coral/90 text-white focus:ring-coral shadow-lg hover:shadow-xl'
                          : ''
                        }
                        ${buttonState.variant === 'default' && product.featured
                          ? 'bg-teal hover:bg-teal/90 text-white focus:ring-teal shadow-lg hover:shadow-xl'
                          : ''
                        }
                        ${buttonState.variant === 'inCart'
                          ? 'bg-gray-100 text-gray-600 ring-2 ring-gray-300 cursor-pointer hover:bg-gray-200'
                          : ''
                        }
                        ${buttonState.variant === 'requires'
                          ? 'bg-gray-50 text-gray-400 ring-2 ring-gray-200 cursor-not-allowed'
                          : ''
                        }
                        ${buttonState.variant === 'disabled'
                          ? 'bg-gray-100 text-gray-400 cursor-wait'
                          : ''
                        }
                      `}
                    >
                      {buttonState.text}
                    </button>
                  )}

                  {/* Dependency Warning */}
                  {product.requiresStandard && !ownership.hasStandard && !cartState.items.some(item => item.id === 'standard') && (
                    <p className="mt-3 text-xs text-gray-500 text-center">
                      💡 Add Standard first to unlock Plus
                    </p>
                  )}

                  {/* Features */}
                  <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex gap-x-3">
                        <Check className="h-6 w-5 flex-none text-teal" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* Bundle Savings Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 max-w-5xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full ring-1 ring-green-200">
              <Zap className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">
                Bundle & Save: Get both for $39.99 first month (save $5)
              </span>
            </div>
          </motion.div>
        </div>

        {/* Competitive Comparison Matrix */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-32">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Choose RelationFlips?
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                See how we compare to traditional conversation card games
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="overflow-hidden rounded-2xl shadow-xl ring-1 ring-gray-200"
            >
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="py-4 pl-6 pr-3 text-left text-sm font-semibold text-gray-900">
                      Feature
                    </th>
                    <th scope="col" className="px-3 py-4 text-center text-sm font-semibold text-coral">
                      RelationFlips
                    </th>
                    <th scope="col" className="py-4 pl-3 pr-6 text-center text-sm font-semibold text-gray-500">
                      Traditional Cards
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {competitiveFeatures.map((feature) => (
                    <tr key={feature.name} className={feature.highlight ? 'bg-coral/5' : ''}>
                      <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-gray-900">
                        {feature.name}
                        {feature.highlight && (
                          <Zap className="inline-block w-4 h-4 ml-1 text-coral" />
                        )}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-center text-sm">
                        {typeof feature.relationflips === 'boolean' ? (
                          feature.relationflips ? (
                            <Check className="w-5 h-5 text-coral mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className="font-semibold text-coral">{feature.relationflips}</span>
                        )}
                      </td>
                      <td className="whitespace-nowrap py-4 pl-3 pr-6 text-center text-sm">
                        {typeof feature.competitors === 'boolean' ? (
                          feature.competitors ? (
                            <Check className="w-5 h-5 text-gray-400 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className="text-gray-600">{feature.competitors}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-center mb-12">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6 divide-y divide-gray-200"
            >
              {faqs.map((faq, index) => (
                <Disclosure as="div" key={index} className="pt-6">
                  {({ open }) => (
                    <>
                      <dt>
                        <DisclosureButton className="flex w-full items-start justify-between text-left text-gray-900">
                          <span className="text-base font-semibold leading-7">{faq.question}</span>
                          <span className="ml-6 flex h-7 items-center">
                            {open ? (
                              <MinusIcon className="h-6 w-6 text-coral" aria-hidden="true" />
                            ) : (
                              <PlusIcon className="h-6 w-6 text-gray-400" aria-hidden="true" />
                            )}
                          </span>
                        </DisclosureButton>
                      </dt>
                      <DisclosurePanel as="dd" className="mt-2 pr-12">
                        <p className="text-base leading-7 text-gray-600">{faq.answer}</p>
                      </DisclosurePanel>
                    </>
                  )}
                </Disclosure>
              ))}
            </motion.dl>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-coral via-peach to-coral/80">
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-2xl text-center"
            >
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Transform Your Conversations?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/90">
                Join thousands of couples and friends having deeper, more meaningful conversations with RelationFlips.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-coral shadow-lg hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all duration-200"
                >
                  View Pricing
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
