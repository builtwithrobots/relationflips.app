// File: app/layout.tsx
// Created: 2024-11-30
// Version: 3.4.0
// Last Version: 3.3.0
// RelationFlips™ - Root Layout with PostHog Analytics & Cookie Consent
// CHANGES v3.4.0: Pass isAdmin to ConditionalFooter for pre-release access control

import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Inter } from "next/font/google";
import "./globals.css";
import { ConditionalHeader } from "@/components/ConditionalHeader";
import { ConditionalFooter } from "@/components/ConditionalFooter";
import { CartProvider } from "@/contexts/CartContext";
import { PHProvider } from "./providers/posthog";
import { CookieConsent } from "@/components/cookie-consent";
import { AnimationThemeProvider } from "@/lib/animation-theme";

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
  const { userId, getToken } = await auth();
  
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
      console.error('Error decoding JWT:', error);
    }
  }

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
          <PHProvider>
            <AnimationThemeProvider>
              <CartProvider>
                <ConditionalHeader isAdmin={isAdmin} />
                {children}
                <ConditionalFooter isAdmin={isAdmin} />
                <CookieConsent />
              </CartProvider>
            </AnimationThemeProvider>
          </PHProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
