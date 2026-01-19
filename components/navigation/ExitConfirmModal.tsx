// File: components/navigation/ExitConfirmModal.tsx
// Created: 2026-01-19
// RelationFlips™ - Elegant exit confirmation modal with frosted glass

'use client';

import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { motion } from 'framer-motion';
import { X, Home, LayoutDashboard } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ExitConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

export const ExitConfirmModal: React.FC<ExitConfirmModalProps> = ({
  isOpen,
  onClose,
  title = 'Leaving so soon?',
  message = 'Your progress will not be saved. Where would you like to go?'
}) => {
  const router = useRouter();

  const handleGoHome = () => {
    onClose();
    router.push('/');
  };

  const handleGoDashboard = () => {
    onClose();
    router.push('/dashboard');
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-[9999]" onClose={onClose}>
        {/* Backdrop with blur */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/40 backdrop-blur-md" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-90 translate-y-4"
              enterTo="opacity-100 scale-100 translate-y-0"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100 translate-y-0"
              leaveTo="opacity-0 scale-90 translate-y-4"
            >
              <Dialog.Panel className="w-full max-w-sm transform overflow-hidden rounded-3xl bg-white/95 backdrop-blur-xl shadow-2xl transition-all border border-white/20">
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all duration-200"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="p-8 pt-10">
                  {/* Title */}
                  <Dialog.Title className="text-2xl font-bold text-gray-900 text-center mb-2">
                    {title}
                  </Dialog.Title>

                  <p className="text-sm text-gray-500 text-center mb-8">
                    {message}
                  </p>

                  {/* Action buttons */}
                  <div className="space-y-3">
                    <motion.button
                      onClick={handleGoHome}
                      className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-semibold text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all duration-200 group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Home className="w-5 h-5 text-gray-500 group-hover:text-coral-500 transition-colors" />
                      <span>Go Home</span>
                    </motion.button>

                    <motion.button
                      onClick={handleGoDashboard}
                      className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-coral-500 to-primary-500 hover:from-coral-600 hover:to-primary-600 shadow-lg shadow-coral-500/25 transition-all duration-200"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <LayoutDashboard className="w-5 h-5" />
                      <span>Dashboard</span>
                    </motion.button>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};
