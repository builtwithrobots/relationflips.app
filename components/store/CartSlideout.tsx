// File: components/store/CartSlideout.tsx
// Created: 2024-12-14
// Version: 1.4.0
// Last Version: 1.3.0
// RelationFlips™ - Cart Slideout Component
// CHANGES v1.4.0: Moved pointer-events to animation variants (fixes exit animation blocking bug)
// Full screen mobile, right slideout desktop, discount codes, Stripe integration

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ShoppingBag, 
  ArrowRight,
  Tag,
  Loader2,
  AlertCircle
} from '@/lib/icons';
import { useCart, formatPrice } from '@/contexts/CartContext';
import { CartProductCard } from './CartProductCard';

export function CartSlideout() {
  const { 
    state, 
    closeCart,
    clearCart,
    applyDiscountCode,
    removeDiscount,
    checkout
  } = useCart();

  const [discountInput, setDiscountInput] = useState('');
  const [isApplyingDiscount, setIsApplyingDiscount] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  // ================================================================
  // DISCOUNT CODE HANDLING
  // ================================================================

  const handleApplyDiscount = async () => {
    if (!discountInput.trim()) return;
    
    setIsApplyingDiscount(true);
    const success = await applyDiscountCode(discountInput);
    setIsApplyingDiscount(false);
    
    if (success) {
      setDiscountInput('');
    }
  };

  // ================================================================
  // CHECKOUT HANDLING
  // ================================================================

  const handleCheckout = async () => {
    setCheckoutError(null);
    
    try {
      await checkout();
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : 'Checkout failed. Please try again.');
    }
  };

  // ================================================================
  // ANIMATION VARIANTS (FIXED - pointer-events in variants)
  // ================================================================

  const backdropVariants = {
    hidden: { 
      opacity: 0,
      pointerEvents: 'none' as const
    },
    visible: { 
      opacity: 1,
      pointerEvents: 'auto' as const
    },
    exit: { 
      opacity: 0,
      pointerEvents: 'none' as const  // CRITICAL: Disable clicks during exit
    }
  };

  const slideoutVariants = {
    // Desktop: slide from right
    // Mobile: full screen fade in
    hidden: { 
      x: '100%',
      opacity: 0 
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        damping: 30,
        stiffness: 300
      }
    },
    exit: {
      x: '100%',
      opacity: 0,
      transition: {
        duration: 0.2
      }
    }
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1,
        staggerChildren: 0.05
      }
    }
  };

  // ================================================================
  // EMPTY CART STATE
  // ================================================================

  const renderEmptyCart = () => (
    <motion.div
      variants={contentVariants}
      initial="hidden"
      animate="visible"
      className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center"
    >
      <div className="w-24 h-24 bg-gradient-to-br from-coral/10 to-peach/20 rounded-full flex items-center justify-center mb-6">
        <ShoppingBag className="w-12 h-12 text-coral" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        Your cart is empty
      </h3>
      <p className="text-gray-600 mb-8 max-w-sm">
        Discover RelationFlips to create meaningful conversations and deepen your relationships.
      </p>
      <button
        onClick={closeCart}
        className="
          px-6 py-3 rounded-lg
          bg-coral hover:bg-coral/90 
          text-white font-semibold
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2
        "
      >
        Browse Products
      </button>
    </motion.div>
  );

  // ================================================================
  // MAIN RENDER
  // ================================================================

  return (
    <AnimatePresence>
      {state.isOpen && (
        <>
          {/* Backdrop - pointer-events controlled by animation variants */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeCart}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
          />

          {/* Slideout Panel - MUST be above backdrop and header */}
          <motion.div
            variants={slideoutVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="
              fixed inset-0 lg:inset-y-0 lg:right-0 lg:left-auto
              lg:w-full lg:max-w-md
              bg-gray-50 shadow-2xl
              z-[60]
              flex flex-col
              overflow-hidden
            "
          >
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-coral to-peach rounded-lg flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      Your Cart
                    </h2>
                    <p className="text-sm text-gray-600">
                      {state.itemCount} {state.itemCount === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeCart}
                  className="
                    p-2 text-gray-400 hover:text-gray-600 
                    rounded-lg hover:bg-gray-100 
                    transition-colors
                    z-10
                  "
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            {state.isLoading ? (
              <div className="flex-1 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-coral animate-spin" />
              </div>
            ) : state.items.length === 0 ? (
              renderEmptyCart()
            ) : (
              <>
                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <motion.div
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                    className="space-y-4"
                  >
                    {state.items.map((item, index) => (
                      <CartProductCard key={item.id} item={item} index={index} />
                    ))}
                  </motion.div>

                  {/* Clear Cart Button */}
                  {state.items.length > 1 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="pt-4 mt-4 border-t border-gray-200"
                    >
                      <button
                        onClick={clearCart}
                        className="text-sm text-gray-500 hover:text-red-600 transition-colors"
                      >
                        Clear all items
                      </button>
                    </motion.div>
                  )}
                </div>

                {/* Footer - Order Summary & Checkout */}
                <div className="bg-white border-t border-gray-200 px-6 py-4 flex-shrink-0">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-4"
                  >
                    {/* Discount Code Section */}
                    <div className="space-y-2">
                      <label htmlFor="discount-code" className="block text-sm font-medium text-gray-700">
                        Discount code
                      </label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input
                            id="discount-code"
                            type="text"
                            value={discountInput}
                            onChange={(e) => setDiscountInput(e.target.value.toUpperCase())}
                            onKeyDown={(e) => e.key === 'Enter' && handleApplyDiscount()}
                            placeholder="Enter code"
                            disabled={!!state.appliedDiscount}
                            className="
                              w-full pl-10 pr-3 py-2
                              border border-gray-300 rounded-lg
                              text-sm
                              focus:ring-2 focus:ring-coral focus:border-coral
                              disabled:bg-gray-100 disabled:cursor-not-allowed
                            "
                          />
                        </div>
                        {state.appliedDiscount ? (
                          <button
                            onClick={removeDiscount}
                            className="
                              px-4 py-2 rounded-lg
                              border-2 border-teal
                              text-teal font-medium text-sm
                              hover:bg-teal hover:text-white
                              transition-all duration-200
                              focus:outline-none focus:ring-2 focus:ring-teal focus:ring-offset-2
                            "
                          >
                            Remove
                          </button>
                        ) : (
                          <button
                            onClick={handleApplyDiscount}
                            disabled={!discountInput.trim() || isApplyingDiscount}
                            className="
                              px-4 py-2 rounded-lg
                              bg-gray-200 hover:bg-gray-300 
                              text-gray-700 font-medium text-sm
                              disabled:opacity-50 disabled:cursor-not-allowed
                              transition-all duration-200
                              focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2
                            "
                          >
                            {isApplyingDiscount ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              'Apply'
                            )}
                          </button>
                        )}
                      </div>

                      {/* Discount Error */}
                      {state.discountError && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-2 text-sm text-red-600"
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>{state.discountError}</span>
                        </motion.div>
                      )}

                      {/* Applied Discount Badge */}
                      {state.appliedDiscount && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center gap-2 text-sm text-green-700 bg-green-50 px-3 py-2 rounded-lg"
                        >
                          <Tag className="w-4 h-4" />
                          <span className="font-medium">{state.appliedDiscount.code}</span>
                          <span>applied!</span>
                        </motion.div>
                      )}
                    </div>

                    {/* Order Summary */}
                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-medium text-gray-900">{formatPrice(state.subtotal)}</span>
                      </div>

                      {state.discount > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-green-600">Discount</span>
                          <span className="font-medium text-green-600">
                            -{formatPrice(state.discount)}
                          </span>
                        </div>
                      )}

                      {state.savings > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-green-600">Savings</span>
                          <span className="font-medium text-green-600">
                            -{formatPrice(state.savings)}
                          </span>
                        </div>
                      )}

                      <div className="border-t border-gray-200 pt-2 flex justify-between items-baseline">
                        <span className="font-bold text-gray-900">Total</span>
                        <span className="font-bold text-2xl text-gray-900">
                          {formatPrice(state.total)}
                        </span>
                      </div>

                      <p className="text-xs text-gray-500 text-center">
                        Tax calculated at checkout
                      </p>
                    </div>

                    {/* Checkout Error */}
                    {checkoutError && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700"
                      >
                        {checkoutError}
                      </motion.div>
                    )}

                    {/* Checkout Button */}
                    <button
                      onClick={handleCheckout}
                      disabled={state.isCheckingOut}
                      className="
                        w-full py-3 rounded-lg
                        bg-gradient-to-r from-coral to-coral/90
                        hover:from-coral/90 hover:to-coral/80
                        text-white font-semibold
                        shadow-lg hover:shadow-xl
                        disabled:opacity-50 disabled:cursor-not-allowed
                        transition-all duration-200
                        focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2
                        flex items-center justify-center gap-2
                      "
                    >
                      {state.isCheckingOut ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          Proceed to Checkout
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    {/* Continue Shopping */}
                    <button
                      onClick={closeCart}
                      className="w-full text-center text-sm text-gray-600 hover:text-coral transition-colors py-2"
                    >
                      Continue Shopping
                    </button>
                  </motion.div>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Cart Badge Component (for header)
 * Displays item count with animation
 */
export function CartBadge() {
  const { state } = useCart();

  return (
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
  );
}
