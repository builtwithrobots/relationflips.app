// File: app/pricing/page.tsx
// Created: 2024-12-14
// Version: 1.3.3
// Last Version: 1.3.2
// RelationFlips™ - Enhanced Pricing Page
// CHANGES v1.3.3: Fixed gradient rendering - using explicit hex values instead of custom color names for Tailwind v4 compatibility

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
  Minus as MinusIcon,
  Users,
  Heart,
  Shield,
  Star
} from '@/lib/icons';
import { useCart, PLATFORM_PRODUCTS } from '@/contexts/CartContext';
import { useUser } from '@clerk/nextjs';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';

// ================================================================
// SOCIAL PROOF DATA
// ================================================================

const stats = [
  { label: 'Active Couples', value: '10,000+', icon: Users },
  { label: 'Questions Asked', value: '2.5M+', icon: Heart },
  { label: 'Avg. Rating', value: '4.9/5', icon: Star },
];

const testimonials = [
  {
    quote: "RelationFlips transformed how we communicate. We've never felt closer.",
    author: "Sarah & Mike",
    relationship: "Together 8 years",
    rating: 5,
  },
  {
    quote: "The AI insights showed us patterns we never noticed. Game-changer for our relationship.",
    author: "Jessica & David",
    relationship: "Married 3 years",
    rating: 5,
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
  // GET ICON COMPONENT
  // ================================================================

  const getIcon = (iconName: string) => {
    if (iconName === 'Sparkles') return Sparkles;
    if (iconName === 'Brain') return Brain;
    return Sparkles; // fallback
  };

  // ================================================================
  // RENDER
  // ================================================================

  return (
    <div className="bg-white">
      <main>
        {/* Hero Section */}
        <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#ff6f61] via-[#ffd9c0] to-[#ff6f61]/80">
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Trust Badge */}
                <div className="mb-6 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Shield className="w-4 h-4 text-white" />
                  <span className="text-sm font-medium text-white">
                    Trusted by 10,000+ couples worldwide
                  </span>
                </div>

                <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
                  Transform Your<br />
                  <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                    Relationship Today
                  </span>
                </h1>
                
                <p className="mt-6 text-xl leading-8 text-white/90 max-w-2xl mx-auto">
                  Join thousands of couples having deeper, more meaningful conversations with psychology-backed questions and AI-powered insights.
                </p>

                {/* Stats */}
                <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                        className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                      >
                        <Icon className="w-8 h-8 text-white mx-auto mb-2" />
                        <div className="text-3xl font-bold text-white">{stat.value}</div>
                        <div className="text-sm text-white/80">{stat.label}</div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Gradient decorations */}
          <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl xl:-top-6" aria-hidden="true">
            <div
              className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-[#ffd9c0] to-[#ff6f61] opacity-30"
              style={{
                clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
              }}
            />
          </div>
        </div>

        {/* Product Cards */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 -mt-16 relative z-10 pb-24">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Choose Your Plan
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Start with our foundation, upgrade for AI insights
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-8 max-w-5xl mx-auto">
            {PLATFORM_PRODUCTS.map((product, index) => {
              const buttonState = getButtonState(product.id);
              const Icon = getIcon(product.icon || 'Sparkles');
              const isOwned = (product.id === 'standard' && ownership.hasStandard) || (product.id === 'plus' && ownership.hasPlus);
              const isFeatured = product.id === 'plus';

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`
                    relative rounded-3xl bg-white p-8 shadow-2xl ring-1
                    ${isFeatured 
                      ? 'ring-2 ring-[#2d7d7d] scale-105' 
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
                  ) : isFeatured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="rounded-full bg-[#2d7d7d] px-4 py-1.5 text-sm font-semibold text-white shadow-lg flex items-center gap-1.5">
                        <Zap className="w-4 h-4" />
                        Most Popular
                      </div>
                    </div>
                  )}

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Header */}
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-6">{product.description}</p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-x-2">
                      <span className="text-5xl font-bold tracking-tight text-gray-900">
                        ${product.price}
                      </span>
                      <span className="text-lg font-semibold text-gray-600">
                        {product.billingType === 'one-time' ? 'one-time' : '/month'}
                      </span>
                    </div>
                    {product.badge && (
                      <div className="mt-2 inline-flex items-center gap-1 bg-[#2d7d7d]/10 px-3 py-1 rounded-full">
                        <Sparkles className="w-3 h-3 text-[#2d7d7d]" />
                        <span className="text-xs font-medium text-[#2d7d7d]">{product.badge}</span>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  {buttonState.variant === 'owned' ? (
                    <Link
                      href="/dashboard"
                      className="
                        mb-6 block w-full rounded-xl px-6 py-4 text-center text-base font-semibold
                        bg-green-600 hover:bg-green-700 text-white
                        shadow-lg hover:shadow-xl
                        transition-all duration-200
                        focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
                        flex items-center justify-center gap-2
                      "
                    >
                      {buttonState.text}
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  ) : (
                    <button
                      onClick={() => buttonState.variant === 'default' && handleAddToCart(product.id)}
                      disabled={buttonState.disabled}
                      className={`
                        mb-6 block w-full rounded-xl px-6 py-4 text-center text-base font-semibold
                        transition-all duration-200
                        focus:outline-none focus:ring-2 focus:ring-offset-2
                        ${buttonState.variant === 'default' && !isFeatured
                          ? 'bg-[#ff6f61] hover:bg-[#ff6f61]/90 text-white focus:ring-[#ff6f61] shadow-lg hover:shadow-xl'
                          : ''
                        }
                        ${buttonState.variant === 'default' && isFeatured
                          ? 'bg-[#2d7d7d] hover:bg-[#2d7d7d]/90 text-white focus:ring-[#2d7d7d] shadow-lg hover:shadow-xl'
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
                  {product.requires && !ownership.hasStandard && !cartState.items.some(item => item.product.id === 'standard') && (
                    <p className="mb-6 text-sm text-center text-gray-500 bg-gray-50 rounded-lg py-2">
                      💡 Requires Standard subscription
                    </p>
                  )}

                  {/* Features */}
                  <ul role="list" className="space-y-3 text-sm leading-6">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex gap-x-3 items-start">
                        <Check className="h-5 w-5 flex-none text-[#2d7d7d] mt-0.5" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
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

        {/* Testimonials */}
        <div className="bg-gray-50 py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Loved by Couples Everywhere
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                See what others are saying about RelationFlips
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-lg"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <Heart className="w-10 h-10 text-[#ff6f61]" />
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.author}</div>
                      <div className="text-sm text-gray-600">{testimonial.relationship}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Competitive Comparison Matrix */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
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
                    <th scope="col" className="px-3 py-4 text-center text-sm font-semibold text-[#ff6f61]">
                      RelationFlips
                    </th>
                    <th scope="col" className="py-4 pl-3 pr-6 text-center text-sm font-semibold text-gray-500">
                      Traditional Cards
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {competitiveFeatures.map((feature) => (
                    <tr key={feature.name} className={feature.highlight ? 'bg-[#ff6f61]/5' : ''}>
                      <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-gray-900">
                        {feature.name}
                        {feature.highlight && (
                          <Zap className="inline-block w-4 h-4 ml-1 text-[#ff6f61]" />
                        )}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-center text-sm">
                        {typeof feature.relationflips === 'boolean' ? (
                          feature.relationflips ? (
                            <Check className="w-5 h-5 text-[#ff6f61] mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className="font-semibold text-[#ff6f61]">{feature.relationflips}</span>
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
        <div className="bg-gray-50 py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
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
                          <DisclosureButton className="flex w-full items-start justify-between text-left text-gray-900 hover:text-[#ff6f61] transition-colors">
                            <span className="text-base font-semibold leading-7">{faq.question}</span>
                            <span className="ml-6 flex h-7 items-center">
                              {open ? (
                                <MinusIcon className="h-6 w-6 text-[#ff6f61]" />
                              ) : (
                                <PlusIcon className="h-6 w-6 text-gray-400" />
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
        </div>

        {/* Final CTA Section */}
        <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#ff6f61] via-[#ffd9c0] to-[#ff6f61]/80">
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-2xl text-center"
            >
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Ready to Transform Your Conversations?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/90">
                Join 10,000+ couples building deeper connections through meaningful conversations.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="w-full sm:w-auto rounded-xl bg-white px-8 py-4 text-base font-semibold text-[#ff6f61] shadow-lg hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Get Started Today
                  <ArrowRight className="w-5 h-5" />
                </button>
                <Link
                  href="/flip-session/universal"
                  className="w-full sm:w-auto text-base font-semibold text-white hover:text-white/80 transition-colors flex items-center justify-center gap-2"
                >
                  Try Free Sample Questions
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              {/* Trust Signals */}
              <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/80">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  <span className="text-sm">30-Day Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span className="text-sm">10,000+ Happy Couples</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="text-sm">4.9/5 Rating</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
