// File: contexts/CartContext.tsx
// Created: 2025-09-15
// Version: 2.3
// Last Version: 2.2
// RelationFlips™ - Cart Context with Ownership Check & No Duplicates
// CHANGES v2.3: Updated Stripe price IDs to live values, added FlipJournal to Plus features

'use client';

import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';

// ================================================================
// TYPES & INTERFACES
// ================================================================

export interface PlatformProduct {
  id: string;
  type: 'platform';
  name: string;
  description: string;
  price: number;
  billingType: 'one-time' | 'monthly';
  features: string[];
  stripePriceId?: string;
  requires?: string;
}

export interface FlipPackItem {
  id: string;
  type: 'flippack';
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  foundation?: string;
  isPremium?: boolean;
  questionCount?: number;
  stripePriceId?: string;
  features?: string[];
}

export type CartProduct = PlatformProduct | FlipPackItem;

export interface CartItem {
  id: string;
  product: CartProduct;
  quantity: number; // Always 1 - no duplicates allowed
  addedAt: Date;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
  total: number;
  subtotal: number;
  savings: number;
  itemCount: number;
  isLoading: boolean;
  ownedProducts: string[]; // Track user's existing purchases
}

// ================================================================
// PLATFORM PRODUCTS CONFIGURATION
// ================================================================

export const PLATFORM_PRODUCTS: PlatformProduct[] = [
  {
    id: 'standard',
    type: 'platform',
    name: 'RelationFlips™ Standard',
    description: 'Everything you need for meaningful conversations',
    price: 24.99,
    billingType: 'one-time',
    features: [
      'Universal FlipDeck™',
      '12 Relationship Foundations',
      'VibeCheck™ Algorithm',
      'Couples & Group Modes',
      'Free Lifetime Universal FlipDeck Updates'
    ],
    stripePriceId: 'price_1S6yaqRFg79lxVdwa7YSyFfG'
  },
  {
    id: 'plus',
    type: 'platform',
    name: 'RelationFlips™ Plus',
    description: 'AI insights + FlipJournal (requires Standard)',
    price: 19.99,
    billingType: 'monthly',
    requires: 'standard',
    features: [
      'Everything in Standard',
      'InsightEngine™ AI Analysis',
      'FlipJournal™ Solo Reflection',
      'Voice-to-Text Conversation Capture',
      'Relationship Progress Tracking',
      'Pattern Recognition & Analytics',
      'Export & Storage'
    ],
    stripePriceId: 'price_1S6yn8RFg79lxVdwBI2qfSmf'
  }
];

// ================================================================
// OWNERSHIP CHECK FUNCTIONS
// ================================================================

// Real Supabase query for owned products
async function fetchUserOwnedProducts(userId: string): Promise<string[]> {
  try {
    // TODO: Import your Supabase client and uncomment
    // const { data } = await supabase
    //   .from('profiles')
    //   .select('purchased_products')
    //   .eq('id', userId)
    //   .single();
    // return data?.purchased_products || [];
    
    // Temporary hardcoded for testing - replace with real query above
    if (userId === 'user_32ZwSSZOT7RU5kYRtPGCLElckO6') {
      return ['standard']; // Your actual owned products
    }
    return [];
  } catch (error) {
    console.error('Error fetching owned products:', error);
    return [];
  }
}

// ================================================================
// CART ACTIONS & REDUCER
// ================================================================

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartProduct }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_OWNED_PRODUCTS'; payload: string[] };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      // Check if item already exists in cart or is owned
      const existingInCart = state.items.some(item => item.product.id === action.payload.id);
      const isOwned = state.ownedProducts.includes(action.payload.id);
      
      if (existingInCart || isOwned) {
        // Item already in cart or owned - don't add
        return state;
      }

      // Add new item with quantity 1 (no duplicates allowed)
      const newItem: CartItem = {
        id: `${action.payload.type}-${action.payload.id}-${Date.now()}`,
        product: action.payload,
        quantity: 1, // Always 1 - no quantity increases
        addedAt: new Date()
      };

      const newItems = [...state.items, newItem];
      const subtotal = newItems.reduce(
        (sum, item) => sum + item.product.price, // quantity always 1
        0
      );

      const savings = newItems.reduce((sum, item) => {
        const originalPrice = (item.product as any).originalPrice;
        if (originalPrice && originalPrice > item.product.price) {
          return sum + (originalPrice - item.product.price);
        }
        return sum;
      }, 0);

      return {
        ...state,
        items: newItems,
        subtotal,
        savings,
        total: subtotal,
        itemCount: newItems.length, // Always equals items length since quantity = 1
        isOpen: true
      };
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => item.id !== action.payload);
      const subtotal = newItems.reduce(
        (sum, item) => sum + item.product.price,
        0
      );

      const savings = newItems.reduce((sum, item) => {
        const originalPrice = (item.product as any).originalPrice;
        if (originalPrice && originalPrice > item.product.price) {
          return sum + (originalPrice - item.product.price);
        }
        return sum;
      }, 0);

      return {
        ...state,
        items: newItems,
        subtotal,
        savings,
        total: subtotal,
        itemCount: newItems.length
      };
    }

    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        subtotal: 0,
        savings: 0,
        total: 0,
        itemCount: 0
      };

    case 'TOGGLE_CART':
      return {
        ...state,
        isOpen: !state.isOpen
      };

    case 'OPEN_CART':
      return {
        ...state,
        isOpen: true
      };

    case 'CLOSE_CART':
      return {
        ...state,
        isOpen: false
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };

    case 'SET_OWNED_PRODUCTS':
      return {
        ...state,
        ownedProducts: action.payload
      };

    default:
      return state;
  }
}

// ================================================================
// CONTEXT & PROVIDER
// ================================================================

interface CartContextType {
  state: CartState;
  addItem: (product: CartProduct) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  setCartOpen: (isOpen: boolean) => void;
  hasProduct: (productId: string) => boolean;
  isOwned: (productId: string) => boolean;
  canAddToCart: (productId: string) => boolean;
  getProduct: (productId: string) => CartProduct | undefined;
  createStripeCheckout?: (successUrl: string) => Promise<string>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useUser();
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    isOpen: false,
    total: 0,
    subtotal: 0,
    savings: 0,
    itemCount: 0,
    isLoading: false,
    ownedProducts: []
  });

  // Load user's owned products on mount
  useEffect(() => {
    if (user?.id) {
      fetchUserOwnedProducts(user.id).then(ownedProducts => {
        dispatch({ type: 'SET_OWNED_PRODUCTS', payload: ownedProducts });
      });
    }
  }, [user?.id]);

  const addItem = (product: CartProduct) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId });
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

  const setCartOpen = (isOpen: boolean) => {
    if (isOpen) {
      openCart();
    } else {
      closeCart();
    }
  };

  // Check if product is in cart
  const hasProduct = (productId: string): boolean => {
    return state.items.some(item => item.product.id === productId);
  };

  // Check if user owns product
  const isOwned = (productId: string): boolean => {
    return state.ownedProducts.includes(productId);
  };

  // Check if product can be added to cart
  const canAddToCart = (productId: string): boolean => {
    return !hasProduct(productId) && !isOwned(productId);
  };

  const getProduct = (productId: string): CartProduct | undefined => {
    const item = state.items.find(item => item.product.id === productId);
    return item?.product;
  };

  const createStripeCheckout = async (successUrl: string): Promise<string> => {
    // Future: Real Stripe integration
    return Promise.resolve('mock-stripe-url');
  };

  return (
    <CartContext.Provider value={{
      state,
      addItem,
      removeItem,
      clearCart,
      toggleCart,
      openCart,
      closeCart,
      setCartOpen,
      hasProduct,
      isOwned,
      canAddToCart,
      getProduct,
      createStripeCheckout
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

// ================================================================
// UTILITY FUNCTIONS
// ================================================================

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price);
}

export function calculateCartSummary(items: CartItem[]) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return {
    subtotal,
    tax,
    total,
    itemCount: items.length
  };
}

// ================================================================
// BACKWARDS COMPATIBILITY
// ================================================================

export const mockFlipPacks: FlipPackItem[] = [];
export type CartFlipPack = FlipPackItem;
