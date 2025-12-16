// File: app/pricing/_components/PricingHero.tsx
// Created: 2024-12-14
// Version: 1.2.0
// Last Version: 1.1.2
// RelationFlips™ - Pricing Hero Component
// CHANGES v1.2.0: Simplified to centered format, removed EliteMesh, cleaner hierarchy

export function PricingHero() {
  return (
    <div className="bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-base/7 font-semibold text-coral">Choose Your Experience</p>
        <h2 className="mt-2 text-5xl font-semibold tracking-tight text-gray-900 sm:text-7xl">
          Pricing
        </h2>
        <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
          Start with 1,500+ psychology-backed questions. Upgrade to AI-powered insights that analyze your conversations and identify growth opportunities.
        </p>
      </div>
    </div>
  );
}
