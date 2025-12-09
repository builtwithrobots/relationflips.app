// File: app/layout.tsx
// Created: 2024-11-30
// Version: 2.5.0
// Last Version: 2.3.0
// RelationFlips™ - Root Layout with Admin Check
// CHANGES v2.5.0: Fixed admin check - role is directly in sessionClaims, not nested in privateMetadata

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
  
  // Debug logging - Check Vercel logs
  console.log('🔐 Root Layout Debug (Server-Side):');
  console.log('  - userId:', userId);
  console.log('  - sessionClaims exists:', !!sessionClaims);
  console.log('  - sessionClaims.role:', (sessionClaims as any)?.role);
  console.log('  - Full sessionClaims:', JSON.stringify(sessionClaims, null, 2));
  
  // Role is directly in sessionClaims, not nested in privateMetadata
  const isAdmin = (sessionClaims as { role?: string })?.role === 'admin';
  
  console.log('  - isAdmin calculated:', isAdmin);
  console.log('  - Passing to Header: isAdmin =', isAdmin);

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
