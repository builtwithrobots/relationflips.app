// File: app/onboarding/layout.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding Layout (No Header/Footer)
// Purpose: Focused, full-screen onboarding flow. ConditionalHeader/Footer already
//   hide on /onboarding via the route prefix added in Phase 5 PR 5a.

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-coral-50 via-peach-50 to-white">
      {children}
    </div>
  );
}
