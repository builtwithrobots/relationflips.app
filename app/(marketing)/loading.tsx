// File: app/(marketing)/loading.tsx
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - Marketing pages loading state

import { Spinner } from '@/components/ui/Spinner';

export default function MarketingLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Spinner size="lg" className="text-coral-600" />
        <p className="mt-4 text-gray-600 font-medium">Loading page...</p>
      </div>
    </div>
  );
}
