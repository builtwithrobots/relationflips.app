// File: app/pricing/_components/ProductCard.tsx
// Created: 2024-12-14
// Version: 1.1.0
// Last Version: 1.0.3
// RelationFlips™ - Product Card Component
// CHANGES v1.1.0: Improved mobile spacing - more padding, better badge clearance, breathing room

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, Zap, ArrowRight } from '@/lib/icons';
import type { PlatformProduct } from '@/types/cart';

interface ProductCardProps {
  product: PlatformProduct;
  index: number;
  isOwned: boolean;
  isFeatured: boolean;
  buttonState: {
    text: string;
    disabled: boolean;
    variant: 'default' | 'owned' | 'inCart' | 'requires' | 'disabled';
  };
  onAddToCart: () => void;
  hasStandardInCart: boolean;
}

export function ProductCard({
  product,
  index,
  isOwned,
  isFeatured,
  buttonState,
  onAddToCart,
  hasStandardInCart,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`
        relative rounded-3xl bg-white shadow-2xl ring-1
        ${isFeatured ? 'ring-2 ring-[#2d7d7d] scale-105' : 'ring-gray-200'}
        p-6 sm:p-8
        pt-10 sm:pt-8
      `}
    >
      {/* Featured Badge OR Owned Badge */}
      {isOwned ? (
        <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
          <div className="rounded-full bg-green-500 px-4 py-1.5 text-sm font-semibold text-white shadow-lg flex items-center gap-1.5">
            <Check className="w-4 h-4" />
            Owned
          </div>
        </div>
      ) : isFeatured && (
        <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
          <div className="rounded-full bg-[#2d7d7d] px-4 py-1.5 text-sm font-semibold text-white shadow-lg flex items-center gap-1.5">
            <Zap className="w-4 h-4" />
            Most Popular
          </div>
        </div>
      )}

      {/* Header */}
      <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 text-center mt-2 sm:mt-0">
        {product.name}
      </h3>
      <p className="text-gray-600 mb-6 text-center text-sm sm:text-base">{product.description}</p>

      {/* Price */}
      <div className="mb-6">
        <div className="flex items-baseline gap-x-2 justify-center">
          <span className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">
            ${product.price}
          </span>
          <span className="text-base sm:text-lg font-semibold text-gray-600">
            {product.billingType === 'one-time' ? 'one-time' : '/month'}
          </span>
        </div>
        {product.badge && (
          <div className="mt-2 flex justify-center">
            <div className="inline-flex items-center gap-1 bg-[#2d7d7d]/10 px-3 py-1 rounded-full">
              <Zap className="w-3 h-3 text-[#2d7d7d]" />
              <span className="text-xs font-medium text-[#2d7d7d]">{product.badge}</span>
            </div>
          </div>
        )}
      </div>

      {/* CTA Button */}
      {buttonState.variant === 'owned' ? (
        <Link
          href="/dashboard"
          className="
            mb-6 block w-full rounded-xl px-6 py-3.5 sm:py-4 text-center text-sm sm:text-base font-semibold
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
          onClick={() => buttonState.variant === 'default' && onAddToCart()}
          disabled={buttonState.disabled}
          className={`
            mb-6 block w-full rounded-xl px-6 py-3.5 sm:py-4 text-center text-sm sm:text-base font-semibold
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

      {/* Features */}
      <ul role="list" className="space-y-3 text-sm leading-6 mb-6">
        {product.features.map((feature) => (
          <li key={feature} className="flex gap-x-3 items-start">
            <Check className="h-5 w-5 flex-none text-[#2d7d7d] mt-0.5" />
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Dependency Notice - Bottom of Card with more padding */}
      {product.requires && !hasStandardInCart && (
        <p className="text-sm text-center text-gray-500 bg-gray-50 rounded-lg py-3 px-4">
          Requires RelationFlips Standard
        </p>
      )}
    </motion.div>
  );
}
