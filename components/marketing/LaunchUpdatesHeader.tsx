// File: components/marketing/LaunchUpdatesHeader.tsx
// Created: 2026-02-14
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Launch Updates Page Header
// CHANGES v1.1.0: Mobile menu matches /waitlist (user info, avatar, animated bell), renamed nav link to Waitlist, centered desktop nav

'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { SignInButton, SignUpButton, UserButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { Bell, X, Menu, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from '@/components/brand/Logo';
import { useEarlyAdopterStatus } from '@/hooks/useEarlyAdopterStatus';

interface LaunchUpdatesHeaderProps {
  isAdmin?: boolean;
}

export function LaunchUpdatesHeader({ isAdmin = false }: LaunchUpdatesHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { isEarlyAdopter, loading: earlyAdopterLoading } = useEarlyAdopterStatus();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false); // Close mobile menu when navigating
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Mobile Menu Component
  const MobileMenu = () => {
    if (!mounted) return null;

    return createPortal(
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
            />

            {/* Slide-in Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl z-[9999] overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Logo size={28} className="w-7 h-7 text-coral-500" />
                  <span className="text-lg font-bold text-gray-900">RelationFlips</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="px-6 py-8 space-y-1">
                <Link
                  href="/waitlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-coral-600 hover:bg-coral-50 rounded-lg transition-colors"
                >
                  Waitlist
                </Link>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    scrollToSection('updates');
                  }}
                  className="w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-coral-600 hover:bg-coral-50 rounded-lg transition-colors"
                >
                  Updates
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    scrollToSection('faq');
                  }}
                  className="w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-coral-600 hover:bg-coral-50 rounded-lg transition-colors"
                >
                  FAQ
                </button>
                {isAdmin && (
                  <Link
                    href="/rfadmin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 w-full px-4 py-3 text-base font-semibold text-coral-600 hover:text-coral-700 hover:bg-coral-50 rounded-lg transition-colors"
                  >
                    <Shield className="w-4 h-4" />
                    Admin Dashboard
                  </Link>
                )}
              </nav>

              {/* Auth Section */}
              <div className="px-6 pb-8 space-y-3 border-t border-gray-200 pt-6">
                <SignedOut>
                  <SignInButton mode="modal">
                    <button className="w-full px-4 py-3 text-base font-semibold text-gray-700 border-2 border-gray-300 rounded-lg hover:border-coral-500 hover:text-coral-600 transition-colors">
                      Sign In
                    </button>
                  </SignInButton>

                  <SignUpButton mode="modal">
                    <button className="w-full px-4 py-3 text-base font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-lg hover:from-coral-600 hover:to-coral-700 transition-all duration-200 shadow-md hover:shadow-lg">
                      Sign Up
                    </button>
                  </SignUpButton>
                </SignedOut>

                <SignedIn>
                  {/* User Info with Avatar */}
                  <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg mb-3">
                    <UserButton afterSignOutUrl="/" appearance={{ elements: { avatarBox: "w-10 h-10" } }} />
                    <span className="text-sm font-medium text-gray-700">My Account</span>
                  </div>

                  {!earlyAdopterLoading && isEarlyAdopter && (
                    <Link
                      href="/launch-updates"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-2 w-full px-4 py-3 text-base font-semibold text-white bg-coral-500 hover:bg-coral-600 rounded-lg shadow-md hover:shadow-lg transition-all"
                    >
                      <motion.div
                        animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                      >
                        <Bell className="w-5 h-5" />
                      </motion.div>
                      <span>Updates</span>
                    </Link>
                  )}
                </SignedIn>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
      document.body
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5">
            <Logo size={24} className="w-6 h-6 text-coral-500" />
            <span className="text-xl font-bold text-gray-900">
              RelationFlips
            </span>
          </Link>

          {/* Center Navigation - Hidden on mobile, absolutely centered */}
          <nav className="hidden lg:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
            <Link
              href="/waitlist"
              className="text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors"
            >
              Waitlist
            </Link>
            <Link
              href="#updates"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('updates');
              }}
              className="text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors"
            >
              Updates
            </Link>
            <Link
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('faq');
              }}
              className="text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors"
            >
              FAQ
            </Link>
            {isAdmin && (
              <Link
                href="/rfadmin"
                className="flex items-center gap-1.5 text-sm font-semibold text-coral-600 hover:text-coral-700 transition-colors"
              >
                <Shield className="w-3.5 h-3.5" />
                Admin
              </Link>
            )}
          </nav>

          {/* Right Side - Auth Buttons & Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button - Shows on < lg screens */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>

            {/* Desktop Auth Buttons - Hidden on mobile */}
            <div className="hidden lg:flex items-center gap-4">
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
      </div>

      {/* Mobile Menu - Rendered via portal */}
      <MobileMenu />
    </header>
  );
}
