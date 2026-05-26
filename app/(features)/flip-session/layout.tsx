// File: app/(features)/flip-session/layout.tsx
// Created: 2026-01-13
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Flip Session Layout (No Header/Footer)
// CHANGES v1.1.0: Phase 5.5 Block 1. Switched to 100dvh + overflow-hidden so the
//   iOS toolbar collapse never reveals a scrollbar, and so the session feels
//   like a fixed app screen rather than a scrollable page.

export default function FlipSessionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[100dvh] overflow-hidden">
      {children}
    </div>
  );
}
