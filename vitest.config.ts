// File: vitest.config.ts
// Created: 2024-12-01
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Vitest Testing Configuration
// CHANGES v1.1.0: Exclude E2E tests (tests/e2e/**, *.spec.ts) - run via Playwright instead

import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    // Use jsdom environment for React component testing
    environment: 'jsdom',
    
    // Setup files to run before each test file
    setupFiles: ['./vitest.setup.ts'],
    
    // Global test utilities
    globals: true,
    
    // Coverage configuration
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'vitest.setup.ts',
        '**/*.config.ts',
        '**/*.config.js',
        '**/types.ts',
      ],
    },
    
    // Test file patterns
    include: ['**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    
    // Exclude patterns
    exclude: [
      'node_modules',
      'dist',
      '.next',
      'coverage',
      'playwright-report',
      'tests/e2e/**',
      '**/*.spec.ts',
    ],
  },
  
  // Path resolution (same as Next.js)
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
});
