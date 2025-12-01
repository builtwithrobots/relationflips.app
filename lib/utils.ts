// File: lib/utils.ts
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - Utility functions

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines class names with Tailwind merge support
 * Prevents class conflicts and ensures proper Tailwind precedence
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
