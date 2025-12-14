// File: components/store/CartProductCard.tsx
// Created: 2024-12-14
// Version: 1.0.0
// RelationFlips™ - Cart Product Card Component
// Content cards with icons/gradients (no images), status badges, remove button

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trash2, 
  Sparkles, 
  Brain,
  Package,
  CheckCircle2
} from 'lucide-react';
import { useCart, formatPrice } from '@/contexts/CartContext';
import { CartItem } from '@/types/cart';

interface CartProductCardProps {
  item: CartItem;
  index: number;
}

// Icon mapping for products
const PRODUCT_ICONS = {
  standard: Sparkles,
  plus: Brain,
  default: Package
};

// Gradient mapping for products
const PRODUCT_GRADIENTS = {
  standard: 'from-coral to-peach',
  plus: 'from-teal to-teal/80',
  default: 'from-gray-400 to-gray-500'
};

export function CartProductCard({ item, index }: CartProductCardProps) {
  const { removeItem, state } = useCart();

  // Get product icon and gradient
  const IconComponent = PRODUCT_ICONS[item.product.id as keyof typeof PRODUCT_ICONS] || PRODUCT_ICONS.default;
  const gradient = PRODUCT_GRADIENTS[item.product.id as keyof typeof PRODUCT_GRADIENTS] || PRODUCT_GRADIENTS.default;

  // Check if this is an owned product (shouldn't happen, but safety check)
  const isOwned = state.ownedProducts.includes(item.product.id);

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        delay: index * 0.05
      }
    },
    exit: { 
      opacity: 0, 
      x: 100,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <motion.div
      variants={itemVariants}
      layout
      className="
        bg-white rounded-xl p-4
        border border-gray-200
        hover:shadow-md
        transition-shadow duration-200
      "
    >
      <div className="flex gap-4">
        {/* Product Icon */}
        <div className={`
          w-16 h-16 flex-shrink-0
          bg-gradient-to-br ${gradient}
          rounded-lg
          flex items-center justify-center
          shadow-sm
        `}>
          <IconComponent className="w-8 h-8 text-white" />
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-sm leading-tight">
                {item.product.name}
              </h3>
              {item.product.type === 'platform' && item.product.tagline && (
                <span className="inline-block mt-1 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                  {item.product.tagline}
                </span>
              )}
            </div>
            <p className="font-bold text-gray-900 text-sm whitespace-nowrap">
              {formatPrice(item.product.price)}
            </p>
          </div>

          <p className="text-xs text-gray-600 mb-2 line-clamp-2">
            {item.product.description}
          </p>

          {/* Billing Type Badge */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {item.product.type === 'platform' && (
                <span className={`
                  inline-flex items-center gap-1 px-2 py-1
                  text-xs font-medium rounded-md
                  ${item.product.billingType === 'monthly' 
                    ? 'bg-teal/10 text-teal' 
                    : 'bg-coral/10 text-coral'
                  }
                `}>
                  {item.product.billingType === 'monthly' ? '💳 Monthly' : '✨ One-time'}
                </span>
              )}

              {/* Owned Badge (shouldn't show but safety) */}
              {isOwned && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-md">
                  <CheckCircle2 className="w-3 h-3" />
                  Owned
                </span>
              )}
            </div>

            {/* Remove Button */}
            <button
              onClick={() => removeItem(item.id)}
              className="
                p-1.5 text-gray-400 hover:text-red-600
                hover:bg-red-50 rounded-md
                transition-colors duration-200
                group
              "
              aria-label={`Remove ${item.product.name} from cart`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Optional: Show first 2 features */}
      {item.product.features && item.product.features.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <ul className="space-y-1">
            {item.product.features.slice(0, 2).map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                <CheckCircle2 className="w-3 h-3 text-coral flex-shrink-0 mt-0.5" />
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
            {item.product.features.length > 2 && (
              <li className="text-xs text-gray-500 italic">
                +{item.product.features.length - 2} more features
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Dependency Warning (for Plus without Standard) */}
      {item.product.type === 'platform' && item.product.requires && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-3 p-2 bg-amber-50 border border-amber-200 rounded-lg"
        >
          <p className="text-xs text-amber-800">
            ⚠️ Requires RelationFlips™ Standard (add to cart or purchase separately)
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}

/**
 * Lightweight version for mobile/compact views
 */
export function CartProductCardCompact({ item }: { item: CartItem }) {
  const { removeItem } = useCart();
  const IconComponent = PRODUCT_ICONS[item.product.id as keyof typeof PRODUCT_ICONS] || PRODUCT_ICONS.default;
  const gradient = PRODUCT_GRADIENTS[item.product.id as keyof typeof PRODUCT_GRADIENTS] || PRODUCT_GRADIENTS.default;

  return (
    <div className="flex items-center gap-3 py-2">
      <div className={`
        w-10 h-10 flex-shrink-0
        bg-gradient-to-br ${gradient}
        rounded-lg
        flex items-center justify-center
      `}>
        <IconComponent className="w-5 h-5 text-white" />
      </div>
      
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm text-gray-900 truncate">
          {item.product.name}
        </h4>
        <p className="text-xs text-gray-600">
          {formatPrice(item.product.price)}
          {item.product.type === 'platform' && item.product.billingType === 'monthly' && (
            <span className="text-gray-500">/month</span>
          )}
        </p>
      </div>

      <button
        onClick={() => removeItem(item.id)}
        className="p-1 text-gray-400 hover:text-red-600 transition-colors"
        aria-label="Remove"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
