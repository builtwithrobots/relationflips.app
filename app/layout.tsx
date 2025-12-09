// File: app/layout.tsx
// Created: 2024-11-30
// Version: 2.4.0
// Last Version: 2.3.0
// RelationFlips™ - Root Layout with Admin Check
// CHANGES v2.4.0: Enhanced debugging for admin role detection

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
  
  // Debug logging - Check server logs in Vercel (remove after testing)
  console.log('🔐 Root Layout Debug (Server-Side):');
  console.log('  - userId:', userId);
  console.log('  - sessionClaims exists:', !!sessionClaims);
  console.log('  - privateMetadata:', sessionClaims?.privateMetadata);
  console.log('  - Full sessionClaims keys:', sessionClaims ? Object.keys(sessionClaims) : 'none');
  
  // Try multiple ways to access the role
  const privateMetadata = sessionClaims?.privateMetadata as { role?: string } | undefined;
  const isAdmin = privateMetadata?.role === 'admin';
  
  console.log('  - privateMetadata after cast:', privateMetadata);
  console.log('  - isAdmin result:', isAdmin);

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
