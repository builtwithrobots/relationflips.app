// File: app/layout.tsx
// Created: 2024-11-30
// Version: 5.2.0
// Last Version: 5.1.0
// RelationFlips™ - Root Layout with PostHog Analytics & Cookie Consent
// CHANGES v5.3.0: Phase 5.5 Block 4. Mount <InstallPrompt /> globally — soft
//   bottom-sheet that surfaces beforeinstallprompt (or an iOS Share→Add hint)
//   after the user finishes their second session, throttled 14 days. Suppresses
//   itself inside /flip-session and /onboarding/launching so it never intrudes
//   on the immersive flow.
// CHANGES v5.2.0: Phase 5.5 Block 1. Added a Next.js `viewport` export so the
//   app respects iOS notches/home-indicator (viewport-fit=cover) and paints the
//   status bar coral on installed PWAs (themeColor). Required so safe-area-inset
//   env() values resolve correctly inside the FlipSession chrome.
// CHANGES v5.1.0: Phase 5c. Mount <Toaster /> (sonner) for app-wide toast feedback.
// CHANGES v5.0.0: Phase 2 of EA wind-down. Replaced EarlyAdopterBanner with generic
//   env-driven AnnouncementBanner.

import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Inter } from "next/font/google";
import "./globals.css";
import { ConditionalHeader } from "@/components/ConditionalHeader";
import { ConditionalFooter } from "@/components/ConditionalFooter";
import { AnnouncementBanner } from "@/components/marketing/AnnouncementBanner";
import { Toaster } from "@/components/Toaster";
import { InstallPrompt } from "@/components/pwa/InstallPrompt";
import { CartProvider } from "@/contexts/CartContext";
import { PHProvider } from "./providers/posthog";
import { CookieConsent } from "@/components/cookie-consent";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "RelationFlips™ - Evolved Conversation Cards for Couples",
    template: "%s | RelationFlips™"
  },
  description: "AI analyzes both partners' answers to reveal relationship patterns you can't see alone. Psychology-backed intelligence with VibeCheck™ control, 1,500+ prompts.",
  keywords: [
    "conversation cards for couples",
    "relationship intelligence",
    "psychology-backed questions",
    "AI relationship insights",
    "VibeCheck technology",
    "couples conversation game"
  ],
  authors: [{ name: "RelationFlips", url: "https://relationflips.app" }],
  creator: "RelationFlips",
  publisher: "RelationFlips",
  metadataBase: new URL('https://relationflips.app'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://relationflips.app',
    siteName: 'RelationFlips',
    title: 'RelationFlips™ - Evolved Conversation Cards for Couples',
    description: 'AI analyzes both partners\' answers to reveal relationship patterns you can\'t see alone.',
    images: [
      {
        url: '/og/main.png',
        width: 1200,
        height: 630,
        alt: 'RelationFlips - Relationship Intelligence Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RelationFlips™ - Relationship Intelligence',
    description: 'AI-powered conversation cards that reveal patterns you can\'t see alone.',
    images: ['/og/main.png'],
    creator: '@relationflips',
  },
  icons: {
    icon: [
      {
        url: '/favicon.svg',
        type: 'image/svg+xml',
        media: '(prefers-color-scheme: light)'
      },
      {
        url: '/favicon-dark.svg',
        type: 'image/svg+xml',
        media: '(prefers-color-scheme: dark)'
      },
      {
        url: '/favicon.ico',
        sizes: '32x32'
      }
    ],
    apple: [
      {
        url: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png'
      }
    ]
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'RelationFlips'
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ff6f61',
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
          {/* Google Analytics 4 - Loads only if NEXT_PUBLIC_GA_MEASUREMENT_ID is set */}
          <GoogleAnalytics />

          <PHProvider>
            <CartProvider>
              {/* Announcement Banner - Renders only when NEXT_PUBLIC_ANNOUNCEMENT_BANNER_ENABLED=true */}
              <AnnouncementBanner />

              {/* Conditional Header - Naturally positioned below banner when visible */}
              <ConditionalHeader isAdmin={isAdmin} />
              
              {children}
              
              <ConditionalFooter isAdmin={isAdmin} />
              <CookieConsent />
              <Toaster />
              <InstallPrompt />
            </CartProvider>
          </PHProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
