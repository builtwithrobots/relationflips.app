// File: components/marketing/Header.tsx
// Created: 2024-11-30
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Marketing Header (Sticky with Animated Logo)

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Popover,
  PopoverButton,
  PopoverBackdrop,
  PopoverPanel,
} from '@headlessui/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ChevronUp } from '@/lib/icons';
import { MessageSquareHeart } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

function MobileNavLink(
  props: Omit<
    React.ComponentPropsWithoutRef<typeof PopoverButton<typeof Link>>,
    'as' | 'className'
  >,
) {
  return (
    <PopoverButton
      as={Link}
      className="block text-base/7 tracking-tight text-gray-700"
      {...props}
    />
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger at 10px scroll to avoid flickering
      setIsScrolled(window.scrollY > 10);
    };

    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Check initial scroll position
    handleScroll();

    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`
        sticky top-0 z-50 
        transition-all duration-200 ease-in-out
        ${isScrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200/50' 
          : 'bg-transparent'
        }
      `}
    >
      <nav>
        <Container 
          className={`
            relative flex justify-between 
            transition-all duration-200 ease-in-out
            ${isScrolled ? 'py-4' : 'py-8'}
          `}
        >
          <div className="relative z-10 flex items-center gap-16">
            <Link 
              href="/" 
              aria-label="Home" 
              className="flex items-center gap-2"
            >
              {/* Animated Heart Icon */}
              <MessageSquareHeart 
                className={`
                  text-coral-500
                  transition-all duration-200 ease-in-out
                  ${isScrolled ? 'w-5 h-5' : 'w-6 h-6'}
                `}
              />
              
              {/* Logo Text with Flip Animation */}
              <div 
                className={`
                  font-bold flex items-center
                  transition-all duration-200 ease-in-out
                  ${isScrolled ? 'text-xl' : 'text-2xl'}
                `}
                style={{ perspective: '1000px' }}
              >
                {/* "Relation" - Static Black */}
                <span className="text-gray-900">
                  Relation
                </span>
                
                {/* "Flips" - Animated Card Flip */}
                <motion.span
                  className="inline-block origin-center"
                  style={{ 
                    transformStyle: 'preserve-3d',
                  }}
                  animate={{
                    rotateY: [0, 180, 180, 360],
                    color: [
                      '#111827', // gray-900 (black)
                      '#111827', // hold black during first flip
                      '#ff6f61', // coral-500 (orange) - back face
                      '#ff6f61', // hold coral during second flip
                    ],
                  }}
                  transition={{
                    duration: 2.5,
                    times: [0, 0.3, 0.7, 1],
                    repeat: Infinity,
                    repeatDelay: 1.5,
                    ease: "easeInOut",
                  }}
                >
                  Flips
                </motion.span>
              </div>
            </Link>
            
            <div className="hidden lg:flex lg:gap-10">
              <Link 
                href="/#features" 
                className="text-sm font-semibold text-gray-700 hover:text-coral-500 transition-colors duration-200"
              >
                Features
              </Link>
              <Link 
                href="/#products" 
                className="text-sm font-semibold text-gray-700 hover:text-coral-500 transition-colors duration-200"
              >
                Products
              </Link>
              <Link 
                href="/pricing" 
                className="text-sm font-semibold text-gray-700 hover:text-coral-500 transition-colors duration-200"
              >
                Pricing
              </Link>
              <Link 
                href="/about" 
                className="text-sm font-semibold text-gray-700 hover:text-coral-500 transition-colors duration-200"
              >
                About
              </Link>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <Popover className="lg:hidden">
              {({ open }) => (
                <>
                  <PopoverButton
                    className="relative z-10 -m-2 inline-flex items-center rounded-lg stroke-gray-900 p-2 hover:bg-gray-200/50 hover:stroke-gray-600 focus:outline-none active:stroke-gray-900 transition-colors duration-200"
                    aria-label="Toggle site navigation"
                  >
                    {open ? (
                      <ChevronUp className="h-6 w-6" />
                    ) : (
                      <Menu className="h-6 w-6" />
                    )}
                  </PopoverButton>
                  <AnimatePresence initial={false}>
                    {open && (
                      <>
                        <PopoverBackdrop
                          static
                          as={motion.div}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="fixed inset-0 z-0 bg-gray-300/60 backdrop-blur-sm"
                        />
                        <PopoverPanel
                          static
                          as={motion.div}
                          initial={{ opacity: 0, y: -32 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{
                            opacity: 0,
                            y: -32,
                            transition: { duration: 0.2 },
                          }}
                          className="absolute inset-x-0 top-0 z-0 origin-top rounded-b-2xl bg-gray-50 px-6 pt-32 pb-6 shadow-2xl shadow-gray-900/20"
                        >
                          <div className="space-y-4">
                            <MobileNavLink href="/#features">Features</MobileNavLink>
                            <MobileNavLink href="/#products">Products</MobileNavLink>
                            <MobileNavLink href="/pricing">Pricing</MobileNavLink>
                            <MobileNavLink href="/about">About</MobileNavLink>
                          </div>
                          <div className="mt-8 flex flex-col gap-4">
                            <Button href="/sign-in" variant="outline">
                              Sign in
                            </Button>
                            <Button href="/sign-up">Get Started</Button>
                          </div>
                        </PopoverPanel>
                      </>
                    )}
                  </AnimatePresence>
                </>
              )}
            </Popover>
            
            <div className="flex items-center gap-6 max-lg:hidden">
              <Button href="/sign-in" variant="outline">
                Sign in
              </Button>
              <Button href="/sign-up">Get Started</Button>
            </div>
          </div>
        </Container>
      </nav>
    </header>
  );
}
