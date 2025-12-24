// File: app/rfadmin/layout.tsx
// Created: 2024-12-22
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Admin Portal Layout with Auth Protection
// CHANGES v1.1.0: Fixed auth check - use auth() and sessionClaims.user_role

import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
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
  // Check authentication and admin role
  const { userId, sessionClaims } = await auth();
  
  if (!userId) {
    redirect('/sign-in?redirect_url=/rfadmin');
  }

  // Check admin role from session claims (configured in Clerk Dashboard)
  const isAdmin = sessionClaims?.user_role === 'admin';

  if (!isAdmin) {
    redirect('/dashboard');
  }

  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
