// File: lib/utils/cn.ts
// Created: 2024-11-30
// Version: 1.0.0
// RelationFlips™ - Class Name Utility

import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
