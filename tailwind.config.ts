// File: tailwind.config.ts
// Created: 2024-11-30
// Version: 1.0.0
// RelationFlips™ - Tailwind CSS Configuration

import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Brand
        coral: {
          DEFAULT: '#ff6f61',
          50: '#fff5f3',
          100: '#ffe4e0',
          200: '#ffccc4',
          300: '#ffada1',
          400: '#ff8f7e',
          500: '#ff6f61',
          600: '#f04934',
          700: '#d63420',
          800: '#b42819',
          900: '#951f15',
        },
        // Secondary
        peach: {
          DEFAULT: '#ffd9c0',
          50: '#fff9f5',
          100: '#fff1e6',
          200: '#ffe4d0',
          300: '#ffd9c0',
          400: '#ffc89f',
          500: '#ffb77e',
        },
        teal: {
          DEFAULT: '#2d7d7d',
          50: '#f0f9f9',
          100: '#d4eded',
          200: '#aad9d9',
          300: '#7dc5c5',
          400: '#55a5a5',
          500: '#2d7d7d',
          600: '#246464',
          700: '#1c4d4d',
          800: '#143636',
          900: '#0c2424',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
