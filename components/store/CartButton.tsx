// File: components/store/CartButton.tsx
// Created: 2024-12-14
// Version: 1.0.0
// RelationFlips™ - Header Cart Button Component
// Animated badge, mobile-optimized, integrates with CartContext

'use client';

import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';

interface CartButtonProps {
  className?: string;
}

export function CartButton({ className = '' }: CartButtonProps) {
  const { state, openCart } = useCart();

  return (
    <button
      onClick={openCart}
      className={`
        relative p-2 text-gray-700 hover:text-coral 
        transition-colors duration-200
        focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 
        rounded-lg
        ${className}
      `}
      aria-label={`Shopping cart with ${state.itemCount} items`}
    >
      {/* Cart Icon */}
      <ShoppingBag className="w-6 h-6" />

      {/* Animated Badge */}
      <AnimatePresence>
        {state.itemCount > 0 && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ 
              type: 'spring', 
              stiffness: 500, 
              damping: 25 
            }}
            className="
              absolute -top-1 -right-1
              bg-coral text-white
              rounded-full
              min-w-[20px] h-5
              flex items-center justify-center
              text-xs font-bold
              px-1.5
              shadow-md
            "
          >
            {state.itemCount > 9 ? '9+' : state.itemCount}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pulse animation when items are added */}
      <AnimatePresence>
        {state.itemCount > 0 && (
          <motion.div
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ 
              scale: [1, 1.4, 1],
              opacity: [0.5, 0, 0]
            }}
            transition={{ 
              duration: 0.6,
              ease: 'easeOut'
            }}
            className="
              absolute -top-1 -right-1
              bg-coral
              rounded-full
              w-5 h-5
            "
          />
        )}
      </AnimatePresence>
    </button>
  );
}

/**
 * Mobile-optimized version with larger touch target
 * Use this in mobile navigation menu
 */
export function CartButtonMobile({ className = '' }: CartButtonProps) {
  const { state, openCart } = useCart();

  return (
    <button
      onClick={openCart}
      className={`
        relative flex items-center gap-3 w-full
        px-4 py-3 
        text-gray-700 hover:bg-gray-50
        transition-colors duration-200
        rounded-lg
        ${className}
      `}
      aria-label={`Shopping cart with ${state.itemCount} items`}
    >
      {/* Icon Container */}
      <div className="relative">
        <ShoppingBag className="w-6 h-6" />
        
        {/* Badge */}
        {state.itemCount > 0 && (
          <div className="
            absolute -top-2 -right-2
            bg-coral text-white
            rounded-full
            min-w-[18px] h-[18px]
            flex items-center justify-center
            text-xs font-bold
            px-1
          ">
            {state.itemCount > 9 ? '9+' : state.itemCount}
          </div>
        )}
      </div>

      {/* Label */}
      <span className="text-base font-medium">Cart</span>

      {/* Item count text (mobile) */}
      {state.itemCount > 0 && (
        <span className="ml-auto text-sm text-gray-500">
          {state.itemCount} {state.itemCount === 1 ? 'item' : 'items'}
        </span>
      )}
    </button>
  );
}
