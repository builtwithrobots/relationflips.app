// File: components/marketing/PreReleaseHeader.tsx
// Created: 2026-01-25
// Version: 1.3.0
// Last Version: 1.2.0
// RelationFlips™ - Pre-Release Landing Page Header
// CHANGES v1.3.0: Show Launch Updates link for whitelisted IPs (even unauthenticated)
// Purpose: Pre-launch header with IP-based access to launch updates

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { SignUpButton, SignedIn, SignedOut, UserButton, useAuth } from '@clerk/nextjs';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareHeart, Menu, X, Loader2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export function PreReleaseHeader() {
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCheckingIp, setIsCheckingIp] = useState(false);
  const [showAccessDenied, setShowAccessDenied] = useState(false);
  const [isIpWhitelisted, setIsIpWhitelisted] = useState(false);
  const [ipCheckComplete, setIpCheckComplete] = useState(false);

  // Check IP whitelist on mount
  useEffect(() => {
    async function checkIpOnMount() {
      try {
        const response = await fetch('/api/auth/ip-check', {
          method: 'GET',
          credentials: 'include',
        });
        const data = await response.json();

        if (data.approved) {
          setIsIpWhitelisted(true);
        }
      } catch (error) {
        console.error('IP check on mount failed:', error);
      } finally {
        setIpCheckComplete(true);
      }
    }

    checkIpOnMount();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 10;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };

    // Set initial state
    const initialScroll = window.scrollY > 10;
    if (initialScroll !== isScrolled) {
      setIsScrolled(initialScroll);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle logo click - check IP whitelist
  const handleLogoClick = async (e: React.MouseEvent) => {
    e.preventDefault();

    // If already checking, ignore
    if (isCheckingIp) return;

    setIsCheckingIp(true);
    setShowAccessDenied(false);

    try {
      console.log('🔍 Checking IP whitelist...');
      const response = await fetch('/api/auth/ip-check', {
        method: 'GET',
        credentials: 'include', // Include cookies
      });

      console.log('📡 Response status:', response.status);
      const data = await response.json();
      console.log('📦 Response data:', data);

      if (data.approved) {
        // IP approved - redirect based on authentication status
        if (isSignedIn) {
          // User is signed in → go to dashboard
          router.push('/dashboard');
        } else {
          // User not signed in → go to pricing page (shows production header with sign-in option)
          router.push('/pricing');
        }
      } else {
        // IP not approved - show brief message and scroll to top
        setShowAccessDenied(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Hide message after 3 seconds
        setTimeout(() => {
          setShowAccessDenied(false);
        }, 3000);
      }
    } catch (error) {
      console.error('IP check failed:', error);
      // Show access denied message on error (API might be failing)
      setShowAccessDenied(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Hide message after 3 seconds
      setTimeout(() => {
        setShowAccessDenied(false);
      }, 3000);
    } finally {
      setIsCheckingIp(false);
    }
  };

  return (
    <>
      {/* Access Denied Toast */}
      <AnimatePresence>
        {showAccessDenied && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] max-w-md"
          >
            <div className="bg-white border-2 border-coral-200 rounded-xl shadow-2xl p-4 flex items-center gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-coral-100 rounded-full flex items-center justify-center">
                <MessageSquareHeart className="w-5 h-5 text-coral-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">Access Restricted</p>
                <p className="text-xs text-gray-600">Join the waitlist for early access</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className={`
          sticky top-0 z-50
          transition-all duration-200 ease-in-out
          ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200/50'
              : 'bg-transparent'
          }
        `}
      >
        <nav>
          <Container
            className={`
              relative flex items-center justify-between
              transition-all duration-200 ease-in-out
              ${isScrolled ? 'py-3' : 'py-6'}
            `}
          >
            {/* LEFT: Logo - Click to check IP whitelist */}
            <button
              onClick={handleLogoClick}
              disabled={isCheckingIp}
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity disabled:opacity-50"
              aria-label="Home"
            >
              {isCheckingIp ? (
                <Loader2
                  className={`
                    text-coral-500 animate-spin
                    transition-all duration-200 ease-in-out
                    ${isScrolled ? 'w-7 h-7' : 'w-9 h-9'}
                  `}
                />
              ) : (
                <MessageSquareHeart
                  className={`
                    text-coral-500
                    transition-all duration-200 ease-in-out
                    ${isScrolled ? 'w-7 h-7' : 'w-9 h-9'}
                  `}
                />
              )}
              <span
                className={`
                  font-bold text-gray-900
                  transition-all duration-200 ease-in-out
                  ${isScrolled ? 'text-xl' : 'text-2xl'}
                `}
              >
                RelationFlips
              </span>
            </button>

          {/* CENTER: Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('features')}
              className="text-sm font-semibold text-gray-700 hover:text-coral-500 transition-colors duration-200"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('foundations')}
              className="text-sm font-semibold text-gray-700 hover:text-coral-500 transition-colors duration-200"
            >
              Foundations
            </button>
            <button
              onClick={() => scrollToSection('comparison')}
              className="text-sm font-semibold text-gray-700 hover:text-coral-500 transition-colors duration-200"
            >
              Why Digital
            </button>
          </div>

          {/* RIGHT: CTA Buttons */}
          <div className="flex items-center gap-4">
            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              {/* Show Launch Updates link if IP is whitelisted */}
              {isIpWhitelisted ? (
                <Link
                  href="/launch-updates"
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-lg hover:from-coral-600 hover:to-coral-700 shadow-md hover:shadow-lg transition-all duration-200"
                >
                  Launch Updates
                </Link>
              ) : (
                <>
                  <SignedOut>
                    <SignUpButton mode="modal" forceRedirectUrl="/launch-updates">
                      <button className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-lg hover:from-coral-600 hover:to-coral-700 shadow-md hover:shadow-lg transition-all duration-200">
                        Join Waitlist
                      </button>
                    </SignUpButton>
                  </SignedOut>

                  <SignedIn>
                    <Link
                      href="/launch-updates"
                      className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-lg hover:from-coral-600 hover:to-coral-700 shadow-md hover:shadow-lg transition-all duration-200"
                    >
                      View Status
                    </Link>
                    <UserButton
                      appearance={{
                        elements: {
                          avatarBox: 'w-9 h-9',
                        },
                      }}
                    />
                  </SignedIn>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-coral-500 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </Container>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-200 shadow-lg"
          >
            <Container className="py-6">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection('features')}
                  className="text-left text-base font-semibold text-gray-700 hover:text-coral-500 transition-colors py-2"
                >
                  Features
                </button>
                <button
                  onClick={() => scrollToSection('foundations')}
                  className="text-left text-base font-semibold text-gray-700 hover:text-coral-500 transition-colors py-2"
                >
                  Foundations
                </button>
                <button
                  onClick={() => scrollToSection('comparison')}
                  className="text-left text-base font-semibold text-gray-700 hover:text-coral-500 transition-colors py-2"
                >
                  Why Digital
                </button>

                <div className="pt-4 border-t border-gray-200">
                  {/* Show Launch Updates link if IP is whitelisted */}
                  {isIpWhitelisted ? (
                    <Link
                      href="/launch-updates"
                      className="w-full text-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 block"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Launch Updates
                    </Link>
                  ) : (
                    <>
                      <SignedOut>
                        <SignUpButton mode="modal" forceRedirectUrl="/launch-updates">
                          <button className="w-full px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200">
                            Join Waitlist
                          </button>
                        </SignUpButton>
                      </SignedOut>

                      <SignedIn>
                        <div className="flex flex-col gap-4">
                          <Link
                            href="/launch-updates"
                            className="w-full text-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            View Status
                          </Link>
                          <div className="flex justify-center">
                            <UserButton
                              appearance={{
                                elements: {
                                  avatarBox: 'w-12 h-12',
                                },
                              }}
                            />
                          </div>
                        </div>
                      </SignedIn>
                    </>
                  )}
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </nav>
    </header>
    </>
  );
}
