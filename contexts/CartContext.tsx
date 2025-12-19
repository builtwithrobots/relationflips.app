// File: contexts/CartContext.tsx
// Created: 2024-12-16
// Version: 2.4.0
// Last Version: 2.3.0
// RelationFlips™ - Cart Context with Fixed Auto-Open Behavior
// CHANGES v2.4.0: Fixed cart auto-opening on sign-in - cart only opens on manual add, not restore from localStorage

'use client';

import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import {
  CartState,
  CartAction,
  CartProduct,
  CartItem,
  PlatformProduct,
  DiscountCode,
  AppliedDiscount,
  UserOwnership,
} from '@/types/cart';

// ================================================================
// PLATFORM PRODUCTS CONFIGURATION
// ================================================================

export const PLATFORM_PRODUCTS: PlatformProduct[] = [
  // TRIAL - First position
  {
    id: 'trial',
    type: 'platform',
    name: '7-Day Free Trial',
    description: 'Try Standard features risk-free',
    tagline: 'Try Now',
    price: 0,
    billingType: 'trial' as any, // Special billing type
    icon: 'Clock',
    gradient: 'from-amber-400 to-orange-500',
    badge: '7 Days Free',
    features: [
      'Full Standard access for 7 days',
      '1,500+ Psychology-Backed Questions',
      '12 Relationship Foundations',
      'VibeCheck™ Real-Time Adjustment',
      'Couples & Group Modes',
      'No credit card required',
    ],
  },
  // STANDARD
  {
    id: 'standard',
    type: 'platform',
    name: 'RelationFlips™ Standard',
    description: 'Everything you need for meaningful conversations',
    tagline: 'Foundation',
    price: 24.99,
    billingType: 'one-time',
    stripePriceId: 'price_1SRL1VEmTvwe1j5Y2u8qM97O',
    icon: 'Sparkles',
    gradient: 'from-coral to-peach',
    badge: 'Lifetime Access',
    features: [
      '1,500+ Psychology-Backed Questions',
      '12 Relationship Foundations',
      'VibeCheck™ Real-Time Adjustment',
      'Couples & Group Modes',
      'Lifetime Universal FlipDeck Updates',
    ],
  },
  // PLUS
  {
    id: 'plus',
    type: 'platform',
    name: 'RelationFlips™ Plus',
    description: 'AI-powered relationship intelligence',
    tagline: 'Intelligence',
    price: 19.99,
    billingType: 'monthly',
    stripePriceId: 'price_1SRL30EmTvwe1j5YfvWcDphb',
    icon: 'Brain',
    gradient: 'from-teal to-teal/80',
    badge: 'AI-Powered',
    requires: 'standard',
    features: [
      'Everything in Standard',
      'InsightEngine™ AI Analysis',
      'Voice-to-Text Transcription',
      'Relationship Progress Tracking',
      'Pattern Recognition & Analytics',
      'PDF Reports & Export',
    ],
  },
];

// ================================================================
// DISCOUNT CODES (Move to database later)
// ================================================================

const DISCOUNT_CODES: Record<string, DiscountCode> = {
  LAUNCH50: {
    code: 'LAUNCH50',
    type: 'percentage',
    amount: 50,
    products: ['standard'], // Standard only
  },
  SAVE10: {
    code: 'SAVE10',
    type: 'fixed',
    amount: 10,
  },
  BUNDLE: {
    code: 'BUNDLE',
    type: 'fixed',
    amount: 5,
    minPurchase: 40, // Only applies if buying both
  },
};

// ================================================================
// INITIAL STATE
// ================================================================

const initialState: CartState = {
  items: [],
  isOpen: false, // Always start closed
  subtotal: 0,
  discount: 0,
  savings: 0,
  total: 0,
  itemCount: 0,
  appliedDiscount: null,
  discountError: null,
  isLoading: false,
  isCheckingOut: false,
  ownedProducts: [],
};

// ================================================================
// CART REDUCER
// ================================================================

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      // Trial product cannot be added to cart (handled via API)
      if (action.payload.id === 'trial') {
        return state;
      }

      // Prevent duplicates and owned products
      const existingInCart = state.items.some(item => item.product.id === action.payload.id);
      const isOwned = state.ownedProducts.includes(action.payload.id);
      
      if (existingInCart || isOwned) {
        return state;
      }

      // Create new cart item
      const newItem: CartItem = {
        id: `${action.payload.type}-${action.payload.id}-${Date.now()}`,
        product: action.payload,
        quantity: 1,
        addedAt: new Date(),
      };

      const newItems = [...state.items, newItem];
      
      // ✅ FIX: Don't automatically open cart in reducer
      // The addItem() function will handle opening when appropriate
      return recalculateCart({ ...state, items: newItems });
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => item.id !== action.payload);
      return recalculateCart({ ...state, items: newItems });
    }

    case 'CLEAR_CART':
      return {
        ...initialState,
        ownedProducts: state.ownedProducts,
      };

    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };

    case 'OPEN_CART':
      return { ...state, isOpen: true };

    case 'CLOSE_CART':
      return { ...state, isOpen: false };

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    case 'SET_CHECKING_OUT':
      return { ...state, isCheckingOut: action.payload };

    case 'SET_OWNED_PRODUCTS':
      // Remove owned products from cart
      const filteredItems = state.items.filter(
        item => !action.payload.includes(item.product.id)
      );
      return recalculateCart({
        ...state,
        ownedProducts: action.payload,
        items: filteredItems,
      });

    case 'APPLY_DISCOUNT':
      return recalculateCart({
        ...state,
        appliedDiscount: action.payload,
        discountError: null,
      });

    case 'REMOVE_DISCOUNT':
      return recalculateCart({
        ...state,
        appliedDiscount: null,
        discountError: null,
      });

    case 'SET_DISCOUNT_ERROR':
      return {
        ...state,
        discountError: action.payload,
      };

    default:
      return state;
  }
}

// ================================================================
// CART CALCULATION HELPER
// ================================================================

function recalculateCart(state: CartState): CartState {
  const subtotal = state.items.reduce((sum, item) => sum + item.product.price, 0);
  
  // Calculate savings (original price vs sale price for FlipPacks)
  const savings = state.items.reduce((sum, item) => {
    if (item.product.type === 'flippack' && item.product.originalPrice) {
      return sum + (item.product.originalPrice - item.product.price);
    }
    return sum;
  }, 0);

  // Calculate discount
  let discount = 0;
  if (state.appliedDiscount) {
    if (state.appliedDiscount.type === 'percentage') {
      discount = subtotal * (state.appliedDiscount.amount / 100);
    } else {
      discount = state.appliedDiscount.amount;
    }
    // Don't exceed subtotal
    discount = Math.min(discount, subtotal);
  }

  const total = subtotal - discount;
  const itemCount = state.items.length;

  return {
    ...state,
    subtotal,
    savings,
    discount,
    total,
    itemCount,
  };
}

// ================================================================
// CONTEXT & PROVIDER
// ================================================================

interface CartContextType {
  state: CartState;
  addItem: (product: CartProduct) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  hasProduct: (productId: string) => boolean;
  applyDiscountCode: (code: string) => Promise<boolean>;
  removeDiscount: () => void;
  checkout: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// ================================================================
// CART PROVIDER
// ================================================================

export function CartProvider({ children }: { children: ReactNode }) {
  const { user, isLoaded } = useUser();
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Track if we're restoring from localStorage (don't open cart during restore)
  const isRestoringRef = React.useRef(false);

  // ================================================================
  // LOCALSTORAGE PERSISTENCE (USER-SPECIFIC)
  // ================================================================

  // Get user-specific cart key
  const getCartKey = () => {
    if (!user?.id) return null;
    return `rf_cart_${user.id}`;
  };

  // Load cart from localStorage on mount/user change
  useEffect(() => {
    const cartKey = getCartKey();
    
    // If no user, clear cart
    if (!cartKey || !isLoaded) {
      dispatch({ type: 'CLEAR_CART' });
      return;
    }

    try {
      const savedCart = localStorage.getItem(cartKey);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        
        // Set flag to prevent cart from opening during restore
        isRestoringRef.current = true;
        
        // Clear existing cart first
        dispatch({ type: 'CLEAR_CART' });
        
        // Restore items (cart won't open because isRestoringRef is true)
        if (Array.isArray(parsed.items)) {
          parsed.items.forEach((item: CartItem) => {
            dispatch({ type: 'ADD_ITEM', payload: item.product });
          });
        }
        
        // Restore discount
        if (parsed.appliedDiscount) {
          dispatch({ type: 'APPLY_DISCOUNT', payload: parsed.appliedDiscount });
        }
        
        // Clear flag after restoration complete
        setTimeout(() => {
          isRestoringRef.current = false;
        }, 100);
      }
    } catch (error) {
      console.error('Failed to load cart from localStorage:', error);
      // Clear corrupted localStorage
      if (cartKey) {
        localStorage.removeItem(cartKey);
      }
    }
  }, [user?.id, isLoaded]);

  // Save cart to localStorage on change (USER-SPECIFIC)
  useEffect(() => {
    const cartKey = getCartKey();
    
    // Don't save if no user
    if (!cartKey) return;

    try {
      // IMPORTANT: Only save items and discount
      // DO NOT save isOpen state (prevents navigation blocking bug)
      const cartData = {
        items: state.items,
        appliedDiscount: state.appliedDiscount,
      };
      
      localStorage.setItem(cartKey, JSON.stringify(cartData));
    } catch (error) {
      console.error('Failed to save cart to localStorage:', error);
      // Don't let localStorage errors break the app
    }
  }, [state.items, state.appliedDiscount, user?.id]);

  // ================================================================
  // OWNERSHIP CHECKING (OPTIMIZED)
  // ================================================================

  useEffect(() => {
    let mounted = true;
    let timeoutId: NodeJS.Timeout;

    async function checkOwnership() {
      if (!isLoaded || !user) {
        dispatch({ type: 'SET_OWNED_PRODUCTS', payload: [] });
        return;
      }

      // Debounce to prevent multiple rapid calls
      timeoutId = setTimeout(async () => {
        try {
          console.log('🔍 Checking ownership for user:', user.id);
          const response = await fetch('/api/user/status');
          
          if (!mounted) return;
          
          if (response.ok) {
            const data = await response.json();
            console.log('✅ Ownership data:', data);
            
            const ownedProducts: string[] = [];
            
            if (data.purchased_products?.includes('standard')) {
              ownedProducts.push('standard');
            }
            if (data.subscription_status === 'plus') {
              ownedProducts.push('plus');
            }
            
            dispatch({ type: 'SET_OWNED_PRODUCTS', payload: ownedProducts });
          } else {
            console.error('❌ Ownership check failed:', response.status);
          }
        } catch (error) {
          console.error('💥 Failed to check ownership:', error);
        }
      }, 300); // 300ms debounce
    }

    checkOwnership();

    return () => {
      mounted = false;
      clearTimeout(timeoutId);
    };
  }, [isLoaded, user?.id]); // Only trigger on user ID change, not full user object

  // ================================================================
  // CART ACTIONS
  // ================================================================

  const addItem = (product: CartProduct) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
    
    // ✅ FIX: Only open cart if NOT restoring from localStorage
    if (!isRestoringRef.current) {
      dispatch({ type: 'OPEN_CART' });
    }
  };

  const removeItem = (itemId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: itemId });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const toggleCart = () => {
    dispatch({ type: 'TOGGLE_CART' });
  };

  const openCart = () => {
    dispatch({ type: 'OPEN_CART' });
  };

  const closeCart = () => {
    dispatch({ type: 'CLOSE_CART' });
  };

  const hasProduct = (productId: string): boolean => {
    return state.items.some(item => item.product.id === productId);
  };

  // ================================================================
  // DISCOUNT CODE HANDLING
  // ================================================================

  const applyDiscountCode = async (code: string): Promise<boolean> => {
    const upperCode = code.toUpperCase();
    const discountConfig = DISCOUNT_CODES[upperCode];

    if (!discountConfig) {
      dispatch({ type: 'SET_DISCOUNT_ERROR', payload: 'Invalid discount code' });
      return false;
    }

    // Check minimum purchase requirement
    if (discountConfig.minPurchase && state.subtotal < discountConfig.minPurchase) {
      dispatch({ 
        type: 'SET_DISCOUNT_ERROR', 
        payload: `Minimum purchase of $${discountConfig.minPurchase} required` 
      });
      return false;
    }

    // Check product restrictions
    if (discountConfig.products && discountConfig.products.length > 0) {
      const hasEligibleProduct = state.items.some(item =>
        discountConfig.products!.includes(item.product.id)
      );
      if (!hasEligibleProduct) {
        dispatch({ 
          type: 'SET_DISCOUNT_ERROR', 
          payload: 'This code is not valid for items in your cart' 
        });
        return false;
      }
    }

    // Apply discount
    const appliedDiscount: AppliedDiscount = {
      code: discountConfig.code,
      amount: discountConfig.amount,
      type: discountConfig.type,
    };

    dispatch({ type: 'APPLY_DISCOUNT', payload: appliedDiscount });
    return true;
  };

  const removeDiscount = () => {
    dispatch({ type: 'REMOVE_DISCOUNT' });
  };

  // ================================================================
  // CHECKOUT HANDLING
  // ================================================================

  const checkout = async () => {
    if (state.items.length === 0) return;

    console.log('🛒 Starting checkout...', {
      items: state.items.map(i => i.product.id),
      userId: user?.id
    });

    dispatch({ type: 'SET_CHECKING_OUT', payload: true });

    try {
      // Determine checkout endpoint based on cart contents
      const hasStandard = state.items.some(item => item.product.id === 'standard');
      const hasPlus = state.items.some(item => item.product.id === 'plus');

      let checkoutEndpoint = '';

      if (hasStandard && hasPlus) {
        checkoutEndpoint = '/api/checkout/bundle';
      } else if (hasStandard) {
        checkoutEndpoint = '/api/checkout/standard';
      } else if (hasPlus) {
        checkoutEndpoint = '/api/checkout/plus';
      } else {
        throw new Error('Invalid cart configuration');
      }

      console.log('🔗 Calling checkout API:', checkoutEndpoint);

      // Call Stripe checkout API
      const response = await fetch(checkoutEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      console.log('📡 API Response status:', response.status);

      const data = await response.json();
      console.log('📦 API Response data:', data);

      if (!response.ok) {
        console.error('❌ Checkout API error:', data);
        throw new Error(data.error || 'Checkout failed');
      }

      if (!data.url) {
        console.error('❌ No redirect URL in response:', data);
        throw new Error('No checkout URL received');
      }

      console.log('✅ Redirecting to Stripe:', data.url);
      
      // Redirect to Stripe Checkout
      window.location.href = data.url;
    } catch (error) {
      console.error('💥 Checkout failed:', error);
      dispatch({ type: 'SET_CHECKING_OUT', payload: false });
      throw error;
    }
  };

  // ================================================================
  // CONTEXT VALUE
  // ================================================================

  // Immediate cart clearing when no user (don't wait for useEffect)
  const effectiveState = !user?.id 
    ? { 
        ...initialState, 
        ownedProducts: state.ownedProducts 
      }
    : state;

  const value: CartContextType = {
    state: effectiveState,
    addItem,
    removeItem,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    hasProduct,
    applyDiscountCode,
    removeDiscount,
    checkout,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// ================================================================
// CUSTOM HOOK
// ================================================================

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}

// ================================================================
// UTILITY FUNCTIONS
// ================================================================

/**
 * Format price for display
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

/**
 * Get product by ID
 */
export function getProductById(productId: string): PlatformProduct | undefined {
  return PLATFORM_PRODUCTS.find(p => p.id === productId);
}
