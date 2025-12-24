// File: app/rfadmin/layout.tsx
// Created: 2024-12-22
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Admin Portal Layout with Auth Protection
// CHANGES v1.2.0: Added debugging and better error handling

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
  
  // Debug logging (remove after testing)
  console.log('🔍 rfadmin auth check:', {
    userId,
    sessionClaims,
    user_role: sessionClaims?.user_role,
  });
  
  if (!userId) {
    redirect('/sign-in?redirect_url=/rfadmin');
  }

  // Check admin role from session claims
  // Note: user_role comes from custom session claim configured in Clerk
  const userRole = sessionClaims?.user_role as string | undefined;
  const isAdmin = userRole === 'admin';

  console.log('🔍 Admin check result:', { userRole, isAdmin });

  if (!isAdmin) {
    // Not admin - redirect to regular dashboard
    redirect('/dashboard');
  }

  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
