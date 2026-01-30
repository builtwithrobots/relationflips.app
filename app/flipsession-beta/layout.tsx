// File: app/flipsession-beta/layout.tsx
// Created: 2026-01-30
// Version: 1.0.0
// RelationFlips™ - FlipSession Beta Layout (No Header/Footer)
// Purpose: Immersive full-screen session experience for Early Adopter testing

export default function FlipSessionBetaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}
