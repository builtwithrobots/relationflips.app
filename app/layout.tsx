// File: app/layout.tsx
// Created: 2024-11-30
// Version: 2.7.0
// Last Version: 2.6.0
// RelationFlips™ - Root Layout with Admin Check + Debug Logging
// CHANGES v2.7.0: Added debug logging to verify user_role in sessionClaims

import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/marketing/Header";

// Initialize Next.js fonts
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RelationFlips - Deepen Your Relationships",
  description: "Transform conversations into deeper connections with psychology-backed questions and AI-powered insights.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Check if user is admin (server-side only, secure)
  const { sessionClaims, userId } = await auth();
  
  // DEBUG: Log to Vercel to see what we're getting
  console.log('🔍 LAYOUT DEBUG v2.7.0:');
  console.log('  userId:', userId);
  console.log('  sessionClaims.user_role:', (sessionClaims as any)?.user_role);
  console.log('  sessionClaims.role:', (sessionClaims as any)?.role);
  console.log('  Full sessionClaims:', JSON.stringify(sessionClaims, null, 2));
  
  // user_role is exposed in session token (configured in Clerk Sessions → Customize session token)
  const isAdmin = (sessionClaims as { user_role?: string })?.user_role === 'admin';
  
  console.log('  ✅ isAdmin result:', isAdmin);

  return (
    <ClerkProvider
      appearance={{
        baseTheme: undefined,
        variables: {
          colorPrimary: "#ff6f61",
          colorBackground: "#ffffff",
          colorText: "#333333",
          colorTextSecondary: "#6b7280",
          colorInputBackground: "#ffffff",
          colorInputText: "#333333",
          borderRadius: "0.75rem",
          fontFamily: "var(--font-inter)",
        },
        elements: {
          formButtonPrimary: 
            "bg-gradient-to-r from-[#ff6f61] to-[#ff5548] hover:from-[#ff5548] hover:to-[#e84a3a] text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl",
          card: "shadow-xl",
          headerTitle: "text-gray-900 font-bold",
          headerSubtitle: "text-gray-600",
          socialButtonsBlockButton: "border-2 border-gray-200 hover:border-[#ff6f61]",
          formFieldInput: "border-2 border-gray-200 rounded-lg focus:border-[#ff6f61]",
        }
      }}
    >
      <html lang="en" className={inter.variable}>
        <body className="antialiased">
          <Header isAdmin={isAdmin} />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
