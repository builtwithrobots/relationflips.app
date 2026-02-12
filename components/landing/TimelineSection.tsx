// File: components/landing/TimelineSection.tsx
// Created: 2026-01-28
// Version: 1.6.0
// Last Version: 1.5.0
// RelationFlips™ - Timeline Section
// CHANGES v1.6.0:
// - Added conditional button logic based on Early Adopter status
// - Early Adopters see "Access FlipSession™ Beta" instead of purchase button
// CHANGES v1.5.0: Added Stripe checkout integration for Early Adopter button
// Purpose: Early Adopter journey visualization with immediate sandbox emphasis

'use client';

import { motion } from 'framer-motion';
import { Gamepad2, Rocket, Gem, Infinity } from 'lucide-react';
import { useAuth, useClerk } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { useEarlyAdopterStatus } from '@/hooks/useEarlyAdopterStatus';

export interface TimelineSectionProps {
  className?: string;
}

const milestones = [
  {
    icon: Gamepad2,
    label: 'TODAY',
    title: 'Sandbox Access',
    benefits: [
      'Instant sandbox access',
      'Test questions across 12 foundations',
      'Contribute feedback for development',
    ],
    color: 'bg-purple-500',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-300',
  },
  {
    icon: Rocket,
    label: 'BEFORE LAUNCH',
    title: 'Early Access (Exclusive Preview)',
    benefits: [
      'Full dashboard with 1,000+ questions',
      'Plus tier 30-day trial ($20.00 value)',
      'Help shape the final product',
    ],
    color: 'bg-pink-500',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-300',
  },
  {
    icon: Gem,
    label: 'MARCH 15',
    title: 'Launch Day',
    benefits: [
      'Early Adopter badge activates',
      'Public launch begins',
    ],
    color: 'bg-coral-500',
    bgColor: 'bg-coral-50',
    borderColor: 'border-coral-300',
  },
  {
    icon: Infinity,
    label: 'FOREVER',
    title: 'Lifetime Benefits',
    benefits: [
      'Lifetime Standard ownership with updates',
      'Priority support & early access to new features',
    ],
    color: 'bg-amber-500',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-300',
  },
];

export function TimelineSection({ className = '' }: TimelineSectionProps) {
  const { isSignedIn } = useAuth();
  const { openSignUp } = useClerk();
  const router = useRouter();
  const { isEarlyAdopter, loading } = useEarlyAdopterStatus();

  // Handle Early Adopter button - Stripe API then redirect to /launch-updates
  const handleEarlyAdopter = async () => {
    // If already an Early Adopter, go to launch updates
    if (isEarlyAdopter) {
      router.push('/launch-updates');
      return;
    }

    if (isSignedIn) {
      // Initiate Stripe checkout for Early Adopter
      try {
        const response = await fetch('/api/checkout/early-adopter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        });

        const data = await response.json();

        if (!response.ok) {
          alert(data.error || 'Failed to create checkout session');
          return;
        }

        // Redirect to Stripe Checkout
        if (data.url) {
          window.location.href = data.url;
        }
      } catch (error) {
        console.error('Early Adopter checkout error:', error);
        alert('Failed to start checkout. Please try again.');
      }
    } else {
      // Not signed in - open Clerk sign up modal
      openSignUp();
    }
  };

  return (
    <section id="test-drive" className={`relative py-20 overflow-hidden shadow-[0_12px_24px_-6px_rgba(0,0,0,0.06)] ${className}`}>
      {/* Animated Coral/Peach Background - Same as Hero at 40% opacity */}
      <div className="absolute inset-0 relationflips-bg-coral-peach-animated opacity-40 -z-10" />

      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-8"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Test Drive RelationFlips Today!
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Join the <strong>free waitlist</strong> to follow our development journey and receive launch updates. Or become an <strong>Early Adopter</strong> for $15.99 and get immediate sandbox access to start meaningful conversations with your partner today, plus exclusive benefits through launch and beyond.
          </p>
        </motion.div>

        {/* Desktop: Horizontal Timeline */}
        <div className="hidden lg:block mb-12">
          {/* Timeline Line */}
          <div className="relative">
            <div className="absolute top-8 left-0 right-0 h-1 bg-gray-400 shadow-[0_0_8px_rgba(255,255,255,0.8)]" />

            {/* Milestones - Equal Height Grid with balanced spacing above/below dots */}
            <div className="grid grid-cols-4 gap-8 relative">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative flex flex-col"
                >
                  {/* Milestone Dot */}
                  <div className={`absolute top-4 left-1/2 transform -translate-x-1/2 w-10 h-10 ${milestone.color} rounded-full border-4 border-white shadow-lg z-10 flex items-center justify-center`}>
                    <milestone.icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Milestone Card - Increased margin-top to balance spacing */}
                  <div className={`mt-28 ${milestone.bgColor} border-2 ${milestone.borderColor} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 flex flex-col h-full`}>
                    {/* Label */}
                    <div className={`inline-block ${milestone.color} text-white px-3 py-1 rounded-full text-xs font-bold mb-3 self-start`}>
                      {milestone.label}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      {milestone.title}
                    </h3>

                    {/* Benefits - Flex grow to fill space */}
                    <ul className="space-y-2 flex-grow">
                      {milestone.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="text-coral-500 font-bold mt-0.5">•</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet: Vertical Timeline */}
        <div className="lg:hidden space-y-8 mb-12">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-12"
            >
              {/* Vertical Line - Uses milestone color with subtle shadow */}
              {index < milestones.length - 1 && (
                <div className={`absolute left-5 top-12 bottom-0 w-1 ${milestone.color} shadow-[0_0_6px_rgba(255,255,255,0.6)]`} />
              )}

              {/* Milestone Dot */}
              <div className={`absolute left-0 top-2 w-10 h-10 ${milestone.color} rounded-full border-4 border-white shadow-lg flex items-center justify-center`}>
                <milestone.icon className="w-5 h-5 text-white" />
              </div>

              {/* Milestone Card */}
              <div className={`${milestone.bgColor} border-2 ${milestone.borderColor} rounded-2xl p-6 hover:shadow-lg transition-all duration-300`}>
                {/* Label */}
                <div className={`inline-block ${milestone.color} text-white px-3 py-1 rounded-full text-xs font-bold mb-3`}>
                  {milestone.label}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  {milestone.title}
                </h3>

                {/* Benefits */}
                <ul className="space-y-2">
                  {milestone.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-coral-500 font-bold mt-0.5">•</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          {!loading && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 text-lg font-bold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200"
              onClick={handleEarlyAdopter}
            >
              {isEarlyAdopter ? 'Access FlipSession™ Beta' : 'Become an Early Adopter - $15.99'}
            </motion.button>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
