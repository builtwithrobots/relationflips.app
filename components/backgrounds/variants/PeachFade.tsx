// File: components/backgrounds/variants/PeachFade.tsx
// Created: 2025-12-01
// Version: 1.0.0
// Last Version: N/A (New File)
// RelationFlips™ - Peach fade background (static gradient)

'use client';

import React from 'react';

export function PeachFade() {
  return (
    <div 
      className="fixed inset-0 -z-10"
      style={{
        background: 'linear-gradient(to bottom, #ffd9c0, #f5f5f5)'
      }}
    />
  );
}
