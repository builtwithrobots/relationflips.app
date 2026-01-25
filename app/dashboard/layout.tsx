// File: app/dashboard/layout.tsx
// Created: 2024-12-10
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Dashboard Layout Wrapper
// CHANGES v1.1.0: Restrict dashboard access to admin users only during pre-release

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { ApplicationLayout } from './application-layout';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId, getToken } = await auth();

  // Require authentication
  if (!userId) {
    redirect('/sign-in?redirect_url=/dashboard');
  }

  // Check if user is admin - only admins can access dashboard during pre-release
  let isAdmin = false;
  try {
    const token = await getToken({ template: 'rf-defaultv2' });

    if (token) {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        Buffer.from(base64, 'base64')
          .toString('utf-8')
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );

      const claims = JSON.parse(jsonPayload);
      isAdmin = claims.role === 'admin';
    }
  } catch (error) {
    console.error('Error checking admin status:', error);
  }

  // Redirect non-admin users to landing page
  if (!isAdmin) {
    redirect('/');
  }

  return <ApplicationLayout>{children}</ApplicationLayout>;
}
