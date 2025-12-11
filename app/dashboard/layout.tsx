// File: app/dashboard/layout.tsx
// Created: 2024-12-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Dashboard Layout Wrapper

import { ApplicationLayout } from './application-layout';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ApplicationLayout>{children}</ApplicationLayout>;
}
