// File: app/rfadmin/layout.tsx
// Created: 2024-12-22
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Admin Portal Layout with Auth Protection

import { redirect } from 'next/navigation';
import { currentUser } from '@clerk/nextjs/server';
import { AdminLayoutClient } from './admin-layout-client';

export const metadata = {
  title: 'rfadmin - RelationFlips Admin Portal',
  description: 'Administrative dashboard for RelationFlips platform management',
};

export default async function RFAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Check authentication
  const user = await currentUser();
  
  if (!user) {
    redirect('/sign-in?redirect_url=/rfadmin');
  }

  // Check admin role from public metadata
  // This should be set in Clerk Dashboard for admin users
  const isAdmin = user.publicMetadata?.role === 'admin';

  if (!isAdmin) {
    redirect('/dashboard');
  }

  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
