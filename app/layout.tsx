// File: app/layout.tsx
// Created: 2024-11-30
// Version: 1.5.0
// Last Version: 1.4.0
// RelationFlips™ - Root Layout with Elite Error Tracking + Design System Ready + ScrollToTop Button
// CHANGES v1.5.0: Added ScrollToTop floating action button component

// Environment validation MUST be imported first
import '@/lib/env-init';
import { validateEnvironmentSecurity } from '@/lib/env-security-check';

// Run security checks at startup
validateEnvironmentSecurity();

import { ClerkProvider } from "@clerk/nextjs";
import type { Appearance } from "@clerk/types";
import "./globals.css";
import Script from "next/script";
import localFont from "next/font/local";
import { ClientInit } from "@/components/ClientInit";
import { ScrollToTop } from "@/components/ScrollToTop";

export const metadata = {
  title: 'RelationFlips',
  description: 'Deepen connections through meaningful conversation',
};

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

const clerkAppearanceObject = {
  cssLayerName: "clerk",
  variables: { colorPrimary: "#ff6f61" }, // Coral
  elements: {
    socialButtonsBlockButton:
      "bg-white border-gray-200 hover:bg-transparent hover:border-black text-gray-600 hover:text-black",
    socialButtonsBlockButtonText: "font-semibold",
    formButtonReset:
      "bg-white border border-solid border-gray-200 hover:bg-transparent hover:border-black text-gray-500 hover:text-black",
    membersPageInviteButton:
      "bg-black border border-black border-solid hover:bg-white hover:text-black",
    card: "bg-[#fafafa]",
  },
} satisfies Appearance;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <ClerkProvider appearance={clerkAppearanceObject}>
        <body className="min-h-screen flex flex-col antialiased">
          <ClientInit />
          {children}
          <ScrollToTop />
        </body>
      </ClerkProvider>
      <Script src="https://cdn.jsdelivr.net/npm/prismjs@1/components/prism-core.min.js" />
      <Script src="https://cdn.jsdelivr.net/npm/prismjs@1/plugins/autoloader/prism-autoloader.min.js" />
    </html>
  );
}
