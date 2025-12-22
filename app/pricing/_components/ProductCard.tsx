// File: app/pricing/_components/ProductCard.tsx
// Created: 2024-12-16
// Version: 2.0.3
// Last Version: 2.0.2
// RelationFlips™ - Product Card Component with Trial Support
// CHANGES v2.0.3: Removed Plus card special styling (green border, scaling), fixed disabled button cursor, fixed trial button logic for unavailable state

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, Zap, ArrowRight, Clock, CheckCircle } from 'lucide-react';
import type { PlatformProduct } from '@/types/cart';

interface TrialStatus {
  isActive: boolean;
  daysRemaining: number;
  hasUsed: boolean;
}

interface ProductCardProps {
  product: PlatformProduct;
  index: number;
  isOwned: boolean;
  isFeatured: boolean;
  trialStatus?: TrialStatus;
  buttonState: {
    text: string;
    disabled: boolean;
    variant: 'default' | 'owned' | 'inCart' | 'requires' | 'disabled' | 'trial';
  };
  onAddToCart: () => void;
  onStartSession?: () => void;
  onStartTrial?: () => void;
  hasStandardInCart: boolean;
}

export function ProductCard({
  product,
  index,
  isOwned,
  isFeatured,
  trialStatus,
  buttonState,
  onAddToCart,
  onStartSession,
  onStartTrial,
  hasStandardInCart,
}: ProductCardProps) {
  // Determine badge content and styling
  const getBadgeContent = () => {
    if (product.id === 'trial') {
      // Trial unavailable because user owns Standard/Plus
      if (buttonState.text === 'Unavailable') {
        return {
          text: 'Not Needed',
          color: 'bg-gray-500',
          icon: CheckCircle
        };
      }
      if (trialStatus?.isActive) {
        return {
          text: `${trialStatus.daysRemaining} days left`,
          color: 'bg-amber-500',
          icon: Clock
        };
      }
      if (trialStatus?.hasUsed) {
        return {
          text: 'Trial Used',
          color: 'bg-gray-500',
          icon: CheckCircle
        };
      }
      return {
        text: 'Try Now',
        color: 'bg-gradient-to-r from-amber-500 to-orange-500',
        icon: Clock
      };
    }

    if (isOwned) {
      return {
        text: 'Owned',
        color: 'bg-green-500',
        icon: Check
      };
    }

    if (isFeatured) {
      return {
        text: 'Most Popular',
        color: 'bg-[#2d7d7d]',
        icon: Zap
      };
    }

    return null;
  };

  const badge = getBadgeContent();

  // Determine button action
  const getButtonAction = () => {
    if (product.id === 'trial' && onStartTrial) {
      return onStartTrial;
    }
    if (buttonState.variant === 'default') {
      return onAddToCart;
    }
    return undefined;
  };

  // Render button
  const renderButton = () => {
    // Owned products → "Start Session" button
    if (buttonState.variant === 'owned' && (product.id === 'standard' || product.id === 'plus')) {
      return (
        <button
          onClick={onStartSession}
          className="
            mb-6 block w-full rounded-xl px-6 py-3.5 sm:py-4 text-center text-sm sm:text-base font-semibold
            bg-green-600 hover:bg-green-700 text-white
            shadow-lg hover:shadow-xl
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
            flex items-center justify-center gap-2
          "
        >
          Start Session
          <ArrowRight className="w-5 h-5" />
        </button>
      );
    }

    // Trial expired (but not "Unavailable") → "Upgrade" link to standard
    if (product.id === 'trial' && trialStatus?.hasUsed && !trialStatus.isActive && buttonState.text !== 'Unavailable') {
      return (
        <Link
          href="#standard"
          className="
            mb-6 block w-full rounded-xl px-6 py-3.5 sm:py-4 text-center text-sm sm:text-base font-semibold
            bg-[#ff6f61] hover:bg-[#ff6f61]/90 text-white
            shadow-lg hover:shadow-xl
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-[#ff6f61] focus:ring-offset-2
          "
        >
          Upgrade to Standard
        </Link>
      );
    }

    // Trial active → "Continue" link to flip-session
    if (product.id === 'trial' && trialStatus?.isActive) {
      return (
        <Link
          href="/flip-session"
          className="
            mb-6 block w-full rounded-xl px-6 py-3.5 sm:py-4 text-center text-sm sm:text-base font-semibold
            bg-green-600 hover:bg-green-700 text-white
            shadow-lg hover:shadow-xl
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
            flex items-center justify-center gap-2
          "
        >
          Continue Trial
          <ArrowRight className="w-5 h-5" />
        </Link>
      );
    }

    // Regular button
    const buttonAction = getButtonAction();
    return (
      <button
        onClick={buttonAction}
        disabled={buttonState.disabled}
        className={`
          mb-6 block w-full rounded-xl px-6 py-3.5 sm:py-4 text-center text-sm sm:text-base font-semibold
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-offset-2
          ${buttonState.variant === 'trial' || (buttonState.variant === 'default' && product.id === 'trial')
            ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white focus:ring-amber-500 shadow-lg hover:shadow-xl'
            : ''
          }
          ${buttonState.variant === 'default' && !isFeatured && product.id !== 'trial'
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
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed hover:bg-gray-100'
            : ''
          }
        `}
      >
        {buttonState.text}
      </button>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`
        relative rounded-3xl bg-white shadow-2xl ring-1 ring-gray-200
        p-6 sm:p-8
        pt-10 sm:pt-8
        flex flex-col
      `}
    >
      {/* Badge (Trial states / Owned / Featured) */}
      {badge && (
        <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
          <div className={`rounded-full ${badge.color} px-4 py-1.5 text-sm font-semibold text-white shadow-lg flex items-center gap-1.5`}>
            <badge.icon className="w-4 h-4" />
            {badge.text}
          </div>
        </div>
      )}

      {/* Header - Fixed 2-line height */}
      <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mt-2 sm:mt-0 min-h-[4rem] flex items-center justify-center">
        {product.name}
      </h3>

      {/* Description - Fixed 2-line height */}
      <p className="text-gray-600 mb-6 text-center text-sm sm:text-base min-h-[3rem] flex items-center justify-center">
        {product.description}
      </p>

      {/* Price - Consistent height */}
      <div className="mb-4">
        <div className="flex items-baseline gap-x-2 justify-center min-h-[4rem]">
          {product.price === 0 ? (
            <span className="text-5xl font-bold tracking-tight text-gray-900">
              FREE
            </span>
          ) : (
            <>
              <span className="text-5xl font-bold tracking-tight text-gray-900">
                ${product.price}
              </span>
              <span className="text-lg font-semibold text-gray-600">
                {product.billingType === 'one-time' ? 'one-time' : product.billingType === 'monthly' ? '/month' : ''}
              </span>
            </>
          )}
        </div>
        
        {/* Badge under price - Same height on all cards */}
        <div className="mt-2 flex justify-center min-h-[2rem]">
          {product.badge && (
            <div className="inline-flex items-center gap-1 bg-[#2d7d7d]/10 px-3 py-1 rounded-full">
              <Zap className="w-3 h-3 text-[#2d7d7d]" />
              <span className="text-xs font-medium text-[#2d7d7d]">{product.badge}</span>
            </div>
          )}
        </div>
      </div>

      {/* Features - Flex-1 to push button to bottom */}
      <ul role="list" className="space-y-3 text-sm leading-6 mb-6 flex-1">
        {product.features.map((feature) => (
          <li key={feature} className="flex gap-x-3 items-start">
            <Check className="h-5 w-5 flex-none text-[#2d7d7d] mt-0.5" />
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button - Always at bottom */}
      <div className="mt-auto">
        {renderButton()}
      </div>

      {/* Dependency Notice */}
      {product.requires && !hasStandardInCart && (
        <p className="text-sm text-center text-gray-500 bg-gray-50 rounded-lg py-3 px-4 mt-4">
          Requires RelationFlips Standard
        </p>
      )}
    </motion.div>
  );
}
