// File: app/loading.tsx
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - Root loading state

import { Spinner } from '@/components/ui/Spinner';

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-coral-50 via-peach-50 to-white flex items-center justify-center">
      <div className="text-center">
        <Spinner size="lg" />
        <p className="mt-4 text-gray-600 font-medium">Loading...</p>
      </div>
    </div>
  );
}
