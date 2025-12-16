// File: app/checkout/page.tsx
// Created: 2024-12-16
// Version: 1.0.3
// Last Version: 1.0.2
// RelationFlips™ - Simplified Checkout Page (Stripe Redirect Flow)
// CHANGES v1.0.3: Fixed features undefined error with optional chaining
// CHANGES v1.0.2: Fixed additional billingType check (line 137) for type safety
// CHANGES v1.0.1: Fixed TypeScript errors - tagline optional access, gradient fallback, type-safe billingType check
// Displays cart summary and redirects to Stripe Checkout

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';
import { 
  ShoppingCart, 
  Lock, 
  ArrowLeft, 
  Loader2, 
  Sparkles,
  CreditCard,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useCart, formatPrice } from '@/contexts/CartContext';
import { Button } from '@/components/dashboard/button';

export default function CheckoutPage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const { state, checkout, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirect if cart is empty
  useEffect(() => {
    if (isLoaded && state.items.length === 0) {
      router.push('/#products');
    }
  }, [isLoaded, state.items.length, router]);

  // Redirect to sign-in if not authenticated
  useEffect(() => {
    if (isLoaded && !user) {
      router.push('/sign-in?redirect=/checkout');
    }
  }, [isLoaded, user, router]);

  // Handle checkout process
  const handleCheckout = async () => {
    if (!user) {
      router.push('/sign-in?redirect=/checkout');
      return;
    }

    if (state.items.length === 0) return;

    setIsProcessing(true);
    setError(null);

    try {
      // This will redirect to Stripe
      await checkout();
    } catch (err) {
      console.error('Checkout error:', err);
      setError(err instanceof Error ? err.message : 'Checkout failed. Please try again.');
      setIsProcessing(false);
    }
  };

  // Loading state
  if (!isLoaded || !user || state.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#ff6f61] mx-auto mb-4" />
          <p className="text-gray-600">Loading checkout...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-[#ff6f61] to-[#ffd9c0] rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">RelationFlips</span>
              </div>
            </Link>
            <Link href="/#products">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4" />
                Back to Products
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Order Summary */}
          <div className="lg:order-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Order Summary
              </h2>

              {/* Cart Items */}
              <div className="space-y-4 mb-6">
                {state.items.map((item) => (
                  <div key={item.id} className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-lg ${item.product.gradient || 'bg-gradient-to-br from-[#ff6f61] to-[#ffd9c0]'} flex items-center justify-center flex-shrink-0`}>
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                      <p className="text-sm text-gray-600">
                        {'tagline' in item.product && item.product.tagline ? item.product.tagline : item.product.description}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {item.product.type === 'platform' && item.product.billingType === 'monthly' ? 'Monthly subscription' : 'One-time purchase'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{formatPrice(item.product.price)}</p>
                      {item.product.type === 'platform' && item.product.billingType === 'monthly' && (
                        <p className="text-xs text-gray-500">/month</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">{formatPrice(state.subtotal)}</span>
                </div>
                
                {state.savings > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Savings</span>
                    <span className="text-green-600">-{formatPrice(state.savings)}</span>
                  </div>
                )}
                
                {state.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Discount ({state.appliedDiscount?.code})</span>
                    <span className="text-green-600">-{formatPrice(state.discount)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-lg font-semibold border-t border-gray-200 pt-2">
                  <span className="text-gray-900">Total</span>
                  <span className="text-[#ff6f61]">{formatPrice(state.total)}</span>
                </div>
              </div>

              {/* Security Badge */}
              <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-gray-500">
                <Lock className="w-4 h-4" />
                <span>Secure checkout powered by Stripe</span>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="lg:order-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Secure Checkout</h1>
            <p className="text-gray-600 mb-8">
              Complete your purchase securely with Stripe
            </p>

            {/* User Info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <h3 className="font-semibold text-gray-900">Account Verified</h3>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">
                  <span className="font-medium text-gray-900">Name:</span> {user.fullName || 'Not provided'}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium text-gray-900">Email:</span> {user.primaryEmailAddress?.emailAddress}
                </p>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <CreditCard className="w-5 h-5 text-[#ff6f61]" />
                <h3 className="font-semibold text-gray-900">Payment Method</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                You'll be redirected to Stripe's secure payment page to complete your purchase.
              </p>
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <Lock className="w-3 h-3" />
                <span>Your payment information is encrypted and secure</span>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-red-900 mb-1">Checkout Error</h4>
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Checkout Button */}
            <Button
              onClick={handleCheckout}
              disabled={isProcessing || state.items.length === 0}
              className="w-full h-14 text-lg"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Redirecting to Stripe...
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  Continue to Payment
                </>
              )}
            </Button>

            {/* Terms */}
            <p className="text-xs text-gray-500 text-center mt-4">
              By completing this purchase, you agree to our{' '}
              <Link href="/terms" className="text-[#ff6f61] hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-[#ff6f61] hover:underline">
                Privacy Policy
              </Link>
            </p>

            {/* Features List */}
            <div className="mt-8 bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-4">What you're getting:</h3>
              <ul className="space-y-3">
                {state.items.flatMap(item => 
                  (item.product.features || []).slice(0, 3).map((feature, idx) => (
                    <li key={`${item.id}-${idx}`} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
