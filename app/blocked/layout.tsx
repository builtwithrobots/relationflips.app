// File: app/blocked/layout.tsx
// Created: 2024-12-15
// Version: 1.0.0
// RelationFlips™ - Blocked Page Layout (No Header/Footer)

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Under Construction - RelationFlips",
  description: "We're building something special.",
};

export default function BlockedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
