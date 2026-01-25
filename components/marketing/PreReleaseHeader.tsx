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
import { motion } from 'framer-motion';
import { MessageSquareHeart, Menu, X } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export function PreReleaseHeader() {
  const router = useRouter();
  const { isSignedIn, userId, getToken } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isIpWhitelisted, setIsIpWhitelisted] = useState(false);
  const [ipCheckComplete, setIpCheckComplete] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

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

  // Check if user is admin
  useEffect(() => {
    async function checkAdminStatus() {
      if (!userId) {
        setIsAdmin(false);
        return;
      }

      try {
        const token = await getToken({ template: 'rf-defaultv2' });

        if (token) {
          const base64Url = token.split('.')[1];
          const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
          const jsonPayload = decodeURIComponent(
            Buffer.from(base64, 'base64')
              .toString('utf-8')
              .split('')
              .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
              .join('')
          );

          const claims = JSON.parse(jsonPayload);
          setIsAdmin(claims.role === 'admin');
        }
      } catch (error) {
        console.error('Error checking admin status:', error);
        setIsAdmin(false);
      }
    }

    checkAdminStatus();
  }, [userId, getToken]);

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

  // Handle logo click - redirect to home page
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push('/');
  };

  return (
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
            {/* LEFT: Logo - Click to go home */}
            <button
              onClick={handleLogoClick}
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
              aria-label="Home"
            >
              <MessageSquareHeart
                className={`
                  text-coral-500
                  transition-all duration-200 ease-in-out
                  ${isScrolled ? 'w-7 h-7' : 'w-9 h-9'}
                `}
              />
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
              <SignedOut>
                <SignUpButton mode="modal" forceRedirectUrl="/launch-updates">
                  <button className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-lg hover:from-coral-600 hover:to-coral-700 shadow-md hover:shadow-lg transition-all duration-200">
                    Join Waitlist
                  </button>
                </SignUpButton>
              </SignedOut>

              <SignedIn>
                {isAdmin ? (
                  <>
                    <Link
                      href="/dashboard"
                      className="px-6 py-2.5 text-sm font-semibold text-gray-700 hover:text-coral-500 transition-colors duration-200"
                    >
                      Dashboard
                    </Link>
                    <UserButton
                      appearance={{
                        elements: {
                          avatarBox: 'w-9 h-9',
                        },
                      }}
                    />
                  </>
                ) : (
                  <>
                    <Link
                      href="/launch-updates"
                      className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-lg hover:from-coral-600 hover:to-coral-700 shadow-md hover:shadow-lg transition-all duration-200"
                    >
                      Launch Updates
                    </Link>
                    <UserButton
                      appearance={{
                        elements: {
                          avatarBox: 'w-9 h-9',
                        },
                      }}
                    />
                  </>
                )}
              </SignedIn>

              {/* Show Launch Updates for whitelisted IPs (even if not signed in) */}
              {!isSignedIn && isIpWhitelisted && (
                <Link
                  href="/launch-updates"
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-lg hover:from-coral-600 hover:to-coral-700 shadow-md hover:shadow-lg transition-all duration-200"
                >
                  Launch Updates
                </Link>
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
                  <SignedOut>
                    <SignUpButton mode="modal" forceRedirectUrl="/launch-updates">
                      <button className="w-full px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200">
                        Join Waitlist
                      </button>
                    </SignUpButton>
                  </SignedOut>

                  <SignedIn>
                    <div className="flex flex-col gap-4">
                      {isAdmin ? (
                        <Link
                          href="/dashboard"
                          className="w-full text-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Dashboard
                        </Link>
                      ) : (
                        <Link
                          href="/launch-updates"
                          className="w-full text-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Launch Updates
                        </Link>
                      )}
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

                  {/* Show Launch Updates for whitelisted IPs (even if not signed in) */}
                  {!isSignedIn && isIpWhitelisted && (
                    <Link
                      href="/launch-updates"
                      className="w-full text-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 block"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Launch Updates
                    </Link>
                  )}
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </nav>
    </header>
  );
}
