// File: app/layout.tsx
// Created: 2024-12-08
// Version: 2.0.0
// Last Version: 1.7.0
// RelationFlips™ - Root Layout with Custom Header
// CHANGES v2.0.0: Removed Clerk template header, using custom Header component

import { type Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import type { Appearance } from "@clerk/types";
import localFont from "next/font/local";
import './globals.css'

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

export const metadata: Metadata = {
  title: 'RelationFlips',
  description: 'Deepen connections through meaningful conversation',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider appearance={clerkAppearanceObject}>
      <html lang="en">
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  )
}
