// File: lib/env-init.ts
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - Environment validation at startup

import { validateEnv, validateClientEnv } from '@/lib/schemas/env';

/**
 * Validate environment variables at startup
 * Fails fast if configuration is incorrect
 * Prevents deployment with missing/misconfigured secrets
 */

// Server-side validation (runs at build time and server startup)
if (typeof window === 'undefined') {
  try {
    validateEnv();
    console.log('✅ Server environment variables validated');
  } catch (error) {
    console.error('❌ Server environment validation failed:', error);
    process.exit(1);
  }
}

// Client-side validation (runs in browser)
if (typeof window !== 'undefined') {
  try {
    validateClientEnv();
    console.log('✅ Client environment variables validated');
  } catch (error) {
    console.error('❌ Client environment validation failed:', error);
    throw error;
  }
}

export {};
