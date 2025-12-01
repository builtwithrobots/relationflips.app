// File: lib/env-security-check.ts
// Created: 2024-12-01
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Environment security validation

/**
 * Critical security checks for environment variables
 * Prevents common mistakes that expose secrets to client
 */

const DANGEROUS_PUBLIC_PATTERNS = [
  'SECRET',
  'PRIVATE',
  'SERVICE_ROLE',
  'PASSWORD',
  'ADMIN',
];

// Safe patterns that are OK to expose
const SAFE_PUBLIC_PATTERNS = [
  'PUBLISHABLE',
  'PUBLIC',
  'ANON',
  'CLIENT',
];

/**
 * Check if any secret variables are accidentally exposed via NEXT_PUBLIC_ prefix
 * This is a CRITICAL security check
 */
export function checkPublicSecrets(): void {
  const publicEnvVars = Object.keys(process.env).filter(key => 
    key.startsWith('NEXT_PUBLIC_')
  );

  const dangerousVars = publicEnvVars.filter(key => {
    const upperKey = key.toUpperCase();
    
    // Skip if it has a safe pattern
    const isSafe = SAFE_PUBLIC_PATTERNS.some(pattern => upperKey.includes(pattern));
    if (isSafe) return false;
    
    // Check if it has a dangerous pattern
    return DANGEROUS_PUBLIC_PATTERNS.some(pattern => upperKey.includes(pattern));
  });

  if (dangerousVars.length > 0) {
    console.error('🚨 SECURITY ALERT: Secret variables exposed to client!');
    console.error('The following variables should NOT have NEXT_PUBLIC_ prefix:');
    dangerousVars.forEach(varName => {
      console.error(`  - ${varName}`);
    });
    console.error('\nRemove NEXT_PUBLIC_ prefix from these variables immediately!');
    
    // Fail in production to prevent deployment
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Secret environment variables exposed to client');
    }
  }
}

/**
 * Verify required environment variables exist
 */
export function checkRequiredVars(): void {
  const required = [
    'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
    'CLERK_SECRET_KEY',
    'NEXT_PUBLIC_SUPABASE_URL',
    'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  ];

  const missing = required.filter(varName => !process.env[varName]);

  if (missing.length > 0) {
    console.error('❌ Missing required environment variables:');
    missing.forEach(varName => {
      console.error(`  - ${varName}`);
    });
    throw new Error('Missing required environment variables');
  }
}

/**
 * Run all security checks
 */
export function validateEnvironmentSecurity(): void {
  if (typeof window === 'undefined') {
    checkPublicSecrets();
    checkRequiredVars();
    console.log('✅ Environment security checks passed');
  }
}
