// File: tailwind.config.ts
// Created: 2024-11-30
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Tailwind CSS v4 Configuration (CSS-first)
// CHANGES: Removed color definitions (now in globals.css @theme)

import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Colors defined in app/globals.css @theme layer
      // Fonts defined in app/globals.css @theme layer
      
      // Animation timings for card flips
      transitionTimingFunction: {
        'card-flip': 'cubic-bezier(0.4, 0.0, 0.2, 1)',
      },
      
      // Custom spacing for mobile optimization
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
};

export default config;
