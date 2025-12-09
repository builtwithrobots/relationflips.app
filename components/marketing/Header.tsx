// File: components/marketing/Header.tsx
// Created: 2024-11-30
// Version: 1.9.0
// Last Version: 1.8.0
// RelationFlips™ - Marketing Header with Secure Admin Check
// CHANGES v1.9.0: Fixed auth button rendering issues, added fallback for Clerk loading state

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SignedIn, SignedOut, UserButton, useAuth } from '@clerk/nextjs';
import {
  Popover,
  PopoverButton,
  PopoverBackdrop,
  PopoverPanel,
} from '@headlessui/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ChevronUp, MessageSquareHeart, ChevronDown } from '@/lib/icons';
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

const adminMenuItems = [
  { 
    name: 'Dashboard', 
    description: 'Admin dashboard overview', 
    href: '/admin/dashboard', 
    disabled: true 
  },
  { 
    name: 'Database Test', 
    description: 'Test database connection', 
    href: '/admin/test-db', 
    disabled: false 
  },
  { 
    name: 'Deck Testing', 
    description: 'Animation testing environment', 
    href: '/admin/decktesting', 
    disabled: false 
  },
];

interface HeaderProps {
  isAdmin?: boolean;
}

export function Header({ isAdmin = false }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isLoaded } = useAuth(); // Check if Clerk has loaded

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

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
            relative flex items-center justify-between
            transition-all duration-200 ease-in-out
            ${isScrolled ? 'py-4' : 'py-8'}
          `}
        >
          {/* LEFT: Logo */}
          <div className="flex items-center">
            <Link 
              href="/" 
              aria-label="Home" 
              className="flex items-center gap-1.5"
            >
              <MessageSquareHeart 
                className={`
                  text-coral-500
                  transition-all duration-200 ease-in-out
                  ${isScrolled ? 'w-6 h-6' : 'w-8 h-8'}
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
          </div>
          
          {/* CENTER: Navigation Links */}
          <div className="hidden lg:flex lg:gap-10 absolute left-1/2 -translate-x-1/2">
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
            
            {/* Admin Dropdown - Only show if user is admin */}
            {isAdmin && (
              <Popover className="relative">
                <PopoverButton className="inline-flex items-center gap-x-1 text-sm font-semibold text-gray-700 hover:text-coral-500 transition-colors duration-200 outline-none">
                  <span>Admin</span>
                  <ChevronDown aria-hidden="true" className="w-4 h-4" />
                </PopoverButton>
                <PopoverPanel
                  transition
                  className="absolute left-1/2 z-10 mt-5 flex w-screen max-w-max -translate-x-1/2 px-4 transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
                >
                  <div className="w-screen max-w-sm flex-auto overflow-hidden rounded-xl bg-white text-sm shadow-lg ring-1 ring-gray-900/5">
                    <div className="p-4">
                      {adminMenuItems.map((item) => (
                        <div 
                          key={item.name} 
                          className={`
                            group relative flex gap-x-4 rounded-lg p-4 
                            ${item.disabled 
                              ? 'cursor-not-allowed opacity-50' 
                              : 'hover:bg-gray-50 cursor-pointer'
                            }
                          `}
                        >
                          <div>
                            {item.disabled ? (
                              <>
                                <span className="font-semibold text-gray-400">
                                  {item.name}
                                  <span className="absolute inset-0" />
                                </span>
                                <p className="mt-1 text-gray-400">{item.description}</p>
                              </>
                            ) : (
                              <>
                                <Link href={item.href} className="font-semibold text-gray-900">
                                  {item.name}
                                  <span className="absolute inset-0" />
                                </Link>
                                <p className="mt-1 text-gray-600">{item.description}</p>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </PopoverPanel>
              </Popover>
            )}
          </div>
          
          {/* RIGHT: Mobile Menu + Auth Buttons */}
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
                            
                            {/* Mobile Admin Section */}
                            {isAdmin && (
                              <div className="pt-4 border-t border-gray-200">
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Admin</p>
                                <div className="space-y-3 pl-3">
                                  <span className="block text-base/7 tracking-tight text-gray-400 cursor-not-allowed">
                                    Dashboard
                                  </span>
                                  <MobileNavLink href="/admin/test-db">
                                    Database Test
                                  </MobileNavLink>
                                  <MobileNavLink href="/admin/decktesting">
                                    Deck Testing
                                  </MobileNavLink>
                                </div>
                              </div>
                            )}
                          </div>
                          
                          {/* Mobile Auth Buttons */}
                          {isLoaded && (
                            <>
                              <SignedOut>
                                <div className="mt-8 flex flex-col gap-4">
                                  <Link
                                    href="/sign-in"
                                    className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-gray-900 bg-white border-2 border-gray-200 rounded-xl hover:border-coral-500 hover:text-coral-500 transition-all duration-200"
                                  >
                                    Sign in
                                  </Link>
                                  <Link
                                    href="/sign-up"
                                    className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200"
                                  >
                                    Get Started
                                  </Link>
                                </div>
                              </SignedOut>
                              
                              <SignedIn>
                                <div className="mt-8 flex justify-center">
                                  <UserButton 
                                    appearance={{
                                      elements: {
                                        avatarBox: "w-12 h-12"
                                      }
                                    }}
                                  />
                                </div>
                              </SignedIn>
                            </>
                          )}
                        </PopoverPanel>
                      </>
                    )}
                  </AnimatePresence>
                </>
              )}
            </Popover>
            
            {/* Desktop Auth Buttons - Show loading state */}
            <div className="flex items-center gap-6 max-lg:hidden">
              {!isLoaded ? (
                <div className="flex items-center gap-4">
                  <div className="w-20 h-10 bg-gray-200 animate-pulse rounded-lg" />
                  <div className="w-28 h-10 bg-gray-200 animate-pulse rounded-lg" />
                </div>
              ) : (
                <>
                  <SignedOut>
                    <Link
                      href="/sign-in"
                      className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-gray-900 bg-white border-2 border-gray-200 rounded-lg hover:border-coral-500 hover:text-coral-500 transition-all duration-200"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/sign-up"
                      className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-lg hover:from-coral-600 hover:to-coral-700 shadow-md hover:shadow-lg transition-all duration-200"
                    >
                      Get Started
                    </Link>
                  </SignedOut>
                  
                  <SignedIn>
                    <UserButton 
                      appearance={{
                        elements: {
                          avatarBox: "w-10 h-10",
                          userButtonPopoverCard: "shadow-xl",
                          userButtonPopoverActionButton: "hover:bg-coral-50"
                        }
                      }}
                    />
                  </SignedIn>
                </>
              )}
            </div>
          </div>
        </Container>
      </nav>
    </header>
  );
}
