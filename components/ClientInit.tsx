// File: components/ClientInit.tsx
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - Client-side initialization for tracking

'use client';

import { useEffect } from 'react';
import { initBreadcrumbTracking } from '@/lib/breadcrumb-tracker';
import { initNetworkMonitoring } from '@/lib/network-monitor';

export function ClientInit() {
  useEffect(() => {
    initBreadcrumbTracking();
    initNetworkMonitoring();
  }, []);

  return null;
}
