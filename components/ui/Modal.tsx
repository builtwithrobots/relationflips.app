// File: components/ui/Modal.tsx
// Created: 2024-11-30
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Reusable Modal Component
// CHANGES v1.1.0: Added optional children prop for rich content (left-aligned body)

'use client';

import { type ReactNode, Fragment } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { CheckCircle, AlertCircle, Info, X } from '@/lib/icons';
import { Button } from './Button';

type ModalVariant = 'success' | 'warning' | 'info';
type ModalSize = 'sm' | 'md' | 'lg';

const iconConfig = {
  success: {
    icon: CheckCircle,
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  warning: {
    icon: AlertCircle,
    bgColor: 'bg-red-100',
    iconColor: 'text-red-600',
  },
  info: {
    icon: Info,
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
};

const sizeConfig = {
  sm: 'sm:max-w-sm',
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-2xl',
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  variant?: ModalVariant;
  size?: ModalSize;
  title: string;
  description?: string;
  children?: ReactNode;
  primaryAction?: {
    label: string;
    onClick: () => void;
    variant?: 'coral' | 'gray' | 'teal';
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  showCloseButton?: boolean;
}

export function Modal({
  open,
  onClose,
  variant = 'info',
  size = 'md',
  title,
  description,
  children,
  primaryAction,
  secondaryAction,
  showCloseButton = false,
}: ModalProps) {
  const { icon: Icon, bgColor, iconColor } = iconConfig[variant];
  const maxWidth = sizeConfig[size];

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className={`relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:p-6 data-closed:sm:translate-y-0 data-closed:sm:scale-95 ${maxWidth}`}
          >
            {/* Close button (optional) */}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-500"
              >
                <X className="h-5 w-5" />
              </button>
            )}

            {/* Icon */}
            <div className="mx-auto flex size-12 items-center justify-center rounded-full mb-3 sm:mb-4">
              <div className={`flex size-12 items-center justify-center rounded-full ${bgColor}`}>
                <Icon className={`size-6 ${iconColor}`} aria-hidden="true" />
              </div>
            </div>

            {/* Content */}
            <div className={children ? 'text-center' : 'text-center'}>
              <DialogTitle as="h3" className="text-base font-semibold text-gray-900 text-center">
                {title}
              </DialogTitle>
              {children ? (
                <div className="mt-3 text-left text-sm text-gray-600">
                  {children}
                </div>
              ) : description ? (
                <div className="mt-2">
                  <p className="text-sm text-gray-500 whitespace-pre-line">{description}</p>
                </div>
              ) : null}
            </div>

            {/* Actions */}
            {(primaryAction || secondaryAction) && (
              <div className="mt-5 sm:mt-6">
                {primaryAction && !secondaryAction && (
                  <Button
                    onClick={primaryAction.onClick}
                    color={primaryAction.variant || 'coral'}
                    className="w-full"
                  >
                    {primaryAction.label}
                  </Button>
                )}

                {primaryAction && secondaryAction && (
                  <div className="sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">
                    <Button
                      onClick={primaryAction.onClick}
                      color={primaryAction.variant || 'coral'}
                      className="w-full sm:col-start-2"
                    >
                      {primaryAction.label}
                    </Button>
                    <button
                      onClick={secondaryAction.onClick}
                      className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-gray-50 sm:col-start-1 sm:mt-0"
                    >
                      {secondaryAction.label}
                    </button>
                  </div>
                )}
              </div>
            )}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
