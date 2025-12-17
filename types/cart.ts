// File: types/cart.ts
// Created: 2024-12-16
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Cart System Type Definitions with Trial Support
// CHANGES v2.0.0: Added 'trial' to PlatformProduct id union, added 'trial' billing type

// ================================================================
// PRODUCT TYPES
// ================================================================

/**
 * Platform product (Trial/Standard/Plus)
 * Digital products with no physical variants
 */
export interface PlatformProduct {
  id: 'trial' | 'standard' | 'plus';
  type: 'platform';
  name: string;
  description: string;
  tagline?: string;
  price: number;
  billingType: 'trial' | 'one-time' | 'monthly';
  stripePriceId?: string; // Optional for trial (no Stripe price)
  features: string[];
  icon?: string; // Lucide icon name
  gradient?: string; // Tailwind gradient classes
  requires?: 'standard'; // Dependency (Plus requires Standard)
  badge?: string; // "AI-Powered", "Foundation", "7 Days Free", etc.
}

/**
 * FlipPack product (future Life Stage packs)
 * Additional content packs for specific relationship stages
 */
export interface FlipPackProduct {
  id: string;
  type: 'flippack';
  name: string;
  description: string;
  price: number;
  originalPrice?: number; // For showing savings
  stripePriceId: string;
  category: string; // "life-stage" | "foundation" | "special"
  foundation?: string; // Optional foundation association
  questionCount?: number;
  isPremium?: boolean;
  features?: string[];
  icon?: string;
  gradient?: string;
}

/**
 * Union type for all cart products
 */
export type CartProduct = PlatformProduct | FlipPackProduct;

// ================================================================
// CART ITEM TYPES
// ================================================================

/**
 * Cart item - product wrapper with metadata
 * Quantity always = 1 (no duplicates allowed)
 */
export interface CartItem {
  id: string; // Unique cart item ID
  product: CartProduct;
  quantity: 1; // Always 1 - no quantity increases
  addedAt: Date;
}

// ================================================================
// DISCOUNT CODE TYPES
// ================================================================

/**
 * Discount code information
 */
export interface DiscountCode {
  code: string;
  type: 'percentage' | 'fixed';
  amount: number; // Percentage (0-100) or fixed dollar amount
  validUntil?: Date;
  minPurchase?: number;
  products?: string[]; // Specific product IDs, empty = all products
}

/**
 * Applied discount state
 */
export interface AppliedDiscount {
  code: string;
  amount: number; // Calculated dollar amount
  type: 'percentage' | 'fixed';
}

// ================================================================
// CART STATE TYPES
// ================================================================

/**
 * Complete cart state
 */
export interface CartState {
  // Items
  items: CartItem[];
  isOpen: boolean;
  
  // Pricing
  subtotal: number;
  discount: number; // Discount amount (dollars)
  savings: number; // Original price savings
  total: number;
  itemCount: number;
  
  // Discount code
  appliedDiscount: AppliedDiscount | null;
  discountError: string | null;
  
  // Loading states
  isLoading: boolean;
  isCheckingOut: boolean;
  
  // Ownership tracking (prevents adding owned products)
  ownedProducts: string[];
}

// ================================================================
// CART ACTION TYPES
// ================================================================

export type CartAction =
  | { type: 'ADD_ITEM'; payload: CartProduct }
  | { type: 'REMOVE_ITEM'; payload: string } // Cart item ID
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_CHECKING_OUT'; payload: boolean }
  | { type: 'SET_OWNED_PRODUCTS'; payload: string[] }
  | { type: 'APPLY_DISCOUNT'; payload: AppliedDiscount }
  | { type: 'REMOVE_DISCOUNT' }
  | { type: 'SET_DISCOUNT_ERROR'; payload: string | null };

// ================================================================
// UTILITY TYPES
// ================================================================

/**
 * User ownership status
 */
export interface UserOwnership {
  has_standard: boolean;
  has_plus: boolean;
  subscription_status: 'free' | 'trial' | 'plus';
  purchased_products: string[];
  trial_ends_at?: string;
  plus_trial_ends_at?: string;
}

/**
 * Stripe checkout session data
 */
export interface CheckoutSession {
  url: string;
  sessionId: string;
}

/**
 * Product button state
 */
export interface ProductButtonState {
  text: string;
  disabled: boolean;
  variant: 'primary' | 'secondary' | 'outline';
  icon?: any; // Lucide icon component
}

// ================================================================
// HELPER TYPE GUARDS
// ================================================================

/**
 * Type guard for PlatformProduct
 */
export function isPlatformProduct(product: CartProduct): product is PlatformProduct {
  return product.type === 'platform';
}

/**
 * Type guard for FlipPackProduct
 */
export function isFlipPackProduct(product: CartProduct): product is FlipPackProduct {
  return product.type === 'flippack';
}

/**
 * Type guard for subscription products
 */
export function isSubscriptionProduct(product: CartProduct): boolean {
  return isPlatformProduct(product) && product.billingType === 'monthly';
}

/**
 * Type guard for one-time products
 */
export function isOneTimeProduct(product: CartProduct): boolean {
  return isPlatformProduct(product) && product.billingType === 'one-time';
}

/**
 * Type guard for trial products
 */
export function isTrialProduct(product: CartProduct): boolean {
  return isPlatformProduct(product) && product.billingType === 'trial';
}
