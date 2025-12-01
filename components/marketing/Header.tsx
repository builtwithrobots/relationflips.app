// File: components/marketing/Header.tsx
// Created: 2024-11-30
// Version: 1.0.0
// RelationFlips™ - Marketing Header

'use client';

import Link from 'next/link';
import {
  Popover,
  PopoverButton,
  PopoverBackdrop,
  PopoverPanel,
} from '@headlessui/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ChevronUp } from '@/lib/icons';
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
  return (
    <header>
      <nav>
        <Container className="relative z-50 flex justify-between py-8">
          <div className="relative z-10 flex items-center gap-16">
            <Link href="/" aria-label="Home" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-coral-500">RelationFlips</span>
            </Link>
            <div className="hidden lg:flex lg:gap-10">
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
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <Popover className="lg:hidden">
              {({ open }) => (
                <>
                  <PopoverButton
                    className="relative z-10 -m-2 inline-flex items-center rounded-lg stroke-gray-900 p-2 hover:bg-gray-200/50 hover:stroke-gray-600 focus:outline-none active:stroke-gray-900"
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
