// File: app/(marketing)/layout.tsx
// Created: 2024-11-30
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Marketing Layout
// CHANGES v1.2.0: Removed duplicate Footer (now handled by ConditionalFooter in root layout)

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">{children}</main>
      {/* Footer removed - ConditionalFooter in app/layout.tsx handles this */}
    </div>
  );
}
