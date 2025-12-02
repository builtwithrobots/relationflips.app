// File: components/marketing/Footer.tsx
// Created: 2024-11-30
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Marketing Footer
// CHANGES v1.1.0: Replaced Heart icon with MessageSquareHeart for brand consistency

import Link from 'next/link';
import { MessageSquareHeart } from '@/lib/icons';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Input } from '@/components/ui/Input';

export function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <Container>
        <div className="flex flex-col items-start justify-between gap-y-12 pt-16 pb-6 lg:flex-row lg:items-center lg:py-16">
          <div>
            <div className="flex items-center text-gray-900">
              <MessageSquareHeart className="h-10 w-10 flex-none text-coral-500" />
              <div className="ml-4">
                <p className="text-base font-semibold">RelationFlips</p>
                <p className="mt-1 text-sm">Deepen connections through conversation.</p>
              </div>
            </div>
            <nav className="mt-11 flex gap-8">
              <Link href="/#features" className="text-sm font-semibold text-gray-700 hover:text-coral-500">
                Features
              </Link>
              <Link href="/#products" className="text-sm font-semibold text-gray-700 hover:text-coral-500">
                Products
              </Link>
              <Link href="/pricing" className="text-sm font-semibold text-gray-700 hover:text-coral-500">
                Pricing
              </Link>
              <Link href="/about" className="text-sm font-semibold text-gray-700 hover:text-coral-500">
                About
              </Link>
            </nav>
          </div>
        </div>
        
        <div className="flex flex-col items-center border-t border-gray-200 pt-8 pb-12 md:flex-row-reverse md:justify-between md:pt-6">
          <form className="flex w-full justify-center md:w-auto">
            <Input
              type="email"
              aria-label="Email address"
              placeholder="Email address"
              autoComplete="email"
              required
              className="w-60 min-w-0 shrink"
            />
            <Button type="submit" className="ml-4 flex-none">
              <span className="hidden lg:inline">Join our newsletter</span>
              <span className="lg:hidden">Join newsletter</span>
            </Button>
          </form>
          <div className="mt-6 flex flex-col gap-4 text-sm text-gray-500 md:mt-0">
            <p>&copy; Copyright {new Date().getFullYear()}. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="/privacy-policy" className="hover:text-coral-500">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="hover:text-coral-500">
                Terms of Service
              </Link>
              <Link href="/contact" className="hover:text-coral-500">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
