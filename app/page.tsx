// File: app/page.tsx
// Created: 2026-01-25
// Version: 2.1.0
// Last Version: 2.0.0
// RelationFlips™ - Live Site Home Page
// CHANGES v2.1.0: Removed redirect logic (now handled in middleware to prevent flash)
// Purpose: Actual live site home page - admin-only during pre-release

export default function HomePage() {
  // Non-admins are redirected to /waitlist in middleware
  // This page only renders for admins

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
