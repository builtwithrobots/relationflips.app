// File: app/(features)/flip-session/layout.tsx
// Created: 2026-01-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Flip Session Layout (No Header/Footer)
// Purpose: Immersive full-screen session experience

export default function FlipSessionLayout({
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
