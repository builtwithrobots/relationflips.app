// File: components/marketing/PreReleaseHeader.tsx
// Created: 2024-12-10
// Version: 2.0.0
// Last Version: 1.x.x
// RelationFlips™ - Pre-Release Header
// CHANGES v2.0.0: Added isAdmin prop and Updates button for authorized users

'use client';

import Link from 'next/link';
import { SignInButton, SignUpButton, UserButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { Bell, MessageSquareHeart } from 'lucide-react';
import { motion } from 'framer-motion';

interface PreReleaseHeaderProps {
  isAdmin?: boolean;
}

export function PreReleaseHeader({ isAdmin = false }: PreReleaseHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5">
            <MessageSquareHeart className="w-6 h-6 text-coral-500" />
            <span className="text-xl font-bold text-gray-900">
              RelationFlips
            </span>
          </Link>

          {/* Center Navigation - Hidden on mobile */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => {
                const element = document.getElementById('test-drive');
                if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors"
            >
              Test Drive
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('early-adopter-package');
                if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors"
            >
              Pricing
            </button>
          </nav>

          {/* Right Side - Auth Buttons */}
          <div className="flex items-center gap-4">
            {/* Updates Button - Shows for signed-in users (hardcoded isAdmin check for now) */}
            <SignedIn>
              {isAdmin && (
                <Link
                  href="/launch-updates"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-coral-500 hover:bg-coral-600 rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  <motion.div
                    animate={{
                      rotate: [0, -10, 10, -10, 10, 0],
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      repeatDelay: 3,
                      ease: "easeInOut",
                    }}
                  >
                    <Bell className="w-4 h-4" />
                  </motion.div>
                  <span className="hidden sm:inline">Updates</span>
                </Link>
              )}
            </SignedIn>

            <SignedOut>
              <SignInButton mode="modal">
                <button className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors">
                  Sign In
                </button>
              </SignInButton>

              <SignUpButton mode="modal">
                <button className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-lg hover:from-coral-600 hover:to-coral-700 transition-all duration-200 shadow-md hover:shadow-lg">
                  Sign Up
                </button>
              </SignUpButton>
            </SignedOut>

            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>
        </div>
      </div>
    </header>
  );
}
