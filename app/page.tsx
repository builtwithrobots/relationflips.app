// File: app/page.tsx
// Created: 2026-01-25
// Version: 2.0.0
// Last Version: 1.3.0
// RelationFlips™ - Live Site Home Page
// CHANGES v2.0.0: Real home page for live site (admin-only during pre-release)
// Purpose: Actual live site home page - redirects non-admins to /waitlist during pre-release

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function HomePage() {
  const { userId, getToken } = await auth();

  // Check if user is admin
  let isAdmin = false;

  if (userId) {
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
  }

  // PRE-RELEASE: Redirect non-admins to waitlist landing page
  if (!isAdmin) {
    redirect('/waitlist');
  }

  // TODO: Build actual live site home page here
  // For now, just show a placeholder for admins
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="text-center p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Live Site Home Page
        </h1>
        <p className="text-xl text-gray-600 mb-2">
          (Admin View)
        </p>
        <p className="text-gray-500">
          Build your actual home page content here.
        </p>
        <p className="text-sm text-gray-400 mt-4">
          Non-admin users are redirected to /waitlist
        </p>
      </div>
    </main>
  );
}
