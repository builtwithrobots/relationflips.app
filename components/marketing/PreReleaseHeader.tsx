// File: components/marketing/PreReleaseHeader.tsx
// Created: 2024-12-10
// Version: 2.2.0
// Last Version: 2.1.0
// RelationFlips™ - Pre-Release Header
// CHANGES v2.2.0: Added user info with avatar to mobile menu, animated bell on mobile updates button
// CHANGES v2.1.0: Fixed navigation links to use homepage anchors (works from any page)
// CHANGES v2.0.0: Added isAdmin prop and Updates button for authorized users

'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SignInButton, SignUpButton, UserButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { Bell, X, User, Menu, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from '@/components/brand/Logo';
import { useEarlyAdopterStatus } from '@/hooks/useEarlyAdopterStatus';

interface PreReleaseHeaderProps {
  isAdmin?: boolean;
}

export function PreReleaseHeader({ isAdmin = false }: PreReleaseHeaderProps) {
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { isEarlyAdopter, loading: earlyAdopterLoading } = useEarlyAdopterStatus();
  const pathname = usePathname();

  // Determine if we're on launch-updates page - if so, links should go to /waitlist
  const isLaunchUpdatesPage = pathname === '/launch-updates';
  const linkPrefix = isLaunchUpdatesPage ? '/waitlist' : '';

  useEffect(() => {
    setMounted(true);
  }, []);

  // Debug logging for early adopter status
  useEffect(() => {
    console.log('🔴 [PreReleaseHeader] Component Mounted');
  }, []);

  useEffect(() => {
    console.log('🟢 [PreReleaseHeader] Early Adopter Status Changed:', {
      isEarlyAdopter,
      loading: earlyAdopterLoading,
      isAdmin,
      shouldShowButton: !earlyAdopterLoading && (isEarlyAdopter || isAdmin)
    });
  }, [isEarlyAdopter, earlyAdopterLoading, isAdmin]);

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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAboutClick = () => {
    setIsMobileMenuOpen(false); // Close mobile menu
    setIsAboutModalOpen(true);
  };

  // About Modal Component
  const AboutModal = () => {
    if (!mounted) return null;

    return createPortal(
      <AnimatePresence>
        {isAboutModalOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAboutModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
              onClick={() => setIsAboutModalOpen(false)}
            >
              <div
                className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
                  <h2 className="text-2xl font-bold text-gray-900">About RelationFlips</h2>
                  <button
                    onClick={() => setIsAboutModalOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                  {/* Placeholder Image */}
                  <div className="flex justify-center">
                    <div className="w-40 h-40 rounded-full bg-gradient-to-br from-coral-400 to-peach-400 flex items-center justify-center shadow-lg">
                      <User className="w-20 h-20 text-white" />
                    </div>
                  </div>

                  {/* Placeholder Text */}
                  <div className="space-y-4 text-gray-700 leading-relaxed">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                    <p>
                      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                    <p>
                      Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                    </p>
                  </div>

                  {/* Close Button */}
                  <div className="flex justify-end pt-4">
                    <button
                      onClick={() => setIsAboutModalOpen(false)}
                      className="px-6 py-3 bg-gradient-to-r from-coral-500 to-coral-600 text-white font-semibold rounded-lg hover:from-coral-600 hover:to-coral-700 transition-all shadow-md hover:shadow-lg"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
      document.body
    );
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
                  href={`${linkPrefix}#problem`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-coral-600 hover:bg-coral-50 rounded-lg transition-colors"
                >
                  Why RelationFlips?
                </Link>
                <Link
                  href={`${linkPrefix}#comparison`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-coral-600 hover:bg-coral-50 rounded-lg transition-colors"
                >
                  Features
                </Link>
                <Link
                  href={`${linkPrefix}#test-drive`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-coral-600 hover:bg-coral-50 rounded-lg transition-colors"
                >
                  Test Drive
                </Link>
                <Link
                  href={`${linkPrefix}#cta`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-coral-600 hover:bg-coral-50 rounded-lg transition-colors"
                >
                  Pricing
                </Link>
                <Link
                  href={`${linkPrefix}#faq`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-coral-600 hover:bg-coral-50 rounded-lg transition-colors"
                >
                  FAQ
                </Link>
                <button
                  onClick={handleAboutClick}
                  className="w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-coral-600 hover:bg-coral-50 rounded-lg transition-colors"
                >
                  About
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

                  {!earlyAdopterLoading && (isEarlyAdopter || isAdmin) && (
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
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5">
            <Logo size={24} className="w-6 h-6 text-coral-500" />
            <span className="text-xl font-bold text-gray-900">
              RelationFlips
            </span>
          </Link>

          {/* Center Navigation - Hidden on mobile */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link
              href={`${linkPrefix}#problem`}
              className="text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors"
            >
              Why RelationFlips?
            </Link>
            <Link
              href={`${linkPrefix}#comparison`}
              className="text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors"
            >
              Features
            </Link>
            <Link
              href={`${linkPrefix}#test-drive`}
              className="text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors"
            >
              Test Drive
            </Link>
            <Link
              href={`${linkPrefix}#cta`}
              className="text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors"
            >
              Pricing
            </Link>
            <Link
              href={`${linkPrefix}#faq`}
              className="text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors"
            >
              FAQ
            </Link>
            <button
              onClick={() => setIsAboutModalOpen(true)}
              className="text-sm font-semibold text-gray-700 hover:text-coral-600 transition-colors"
            >
              About
            </button>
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
              {/* Updates Button - Shows for signed-in early adopters and admins */}
              <SignedIn>
              {!earlyAdopterLoading && (isEarlyAdopter || isAdmin) && (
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
      </div>

      {/* Mobile Menu - Rendered via portal */}
      <MobileMenu />

      {/* About Modal - Rendered via portal */}
      <AboutModal />
    </header>
  );
}
