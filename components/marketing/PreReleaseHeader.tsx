// File: components/marketing/PreReleaseHeader.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Pre-Release Landing Page Header
// Purpose: Simplified header for pre-launch waitlist campaign

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SignUpButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import { motion } from 'framer-motion';
import { MessageSquareHeart, Menu, X } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export function PreReleaseHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
          {/* LEFT: Logo */}
          <Link href="/" aria-label="Home" className="flex items-center gap-2">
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
          </Link>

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
                <SignUpButton mode="modal" forceRedirectUrl="/waitlist">
                  <button className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-lg hover:from-coral-600 hover:to-coral-700 shadow-md hover:shadow-lg transition-all duration-200">
                    Join Waitlist
                  </button>
                </SignUpButton>
              </SignedOut>

              <SignedIn>
                <Link
                  href="/waitlist"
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
                    <SignUpButton mode="modal" forceRedirectUrl="/waitlist">
                      <button className="w-full px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200">
                        Join Waitlist
                      </button>
                    </SignUpButton>
                  </SignedOut>

                  <SignedIn>
                    <div className="flex flex-col gap-4">
                      <Link
                        href="/waitlist"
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
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </nav>
    </header>
  );
}
