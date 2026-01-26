// File: app/waitlist/page.tsx
// Created: 2026-01-25
// Version: 4.0.0
// Last Version: 3.0.0
// RelationFlips™ - Public Waitlist Landing Page with Elite SEO
// CHANGES v4.0.0: Added comprehensive SEO metadata, OpenGraph tags, Schema.org markup

import { HeroSection } from '@/components/landing/HeroSection';
import { FounderBanner } from '@/components/landing/FounderBanner';
import { ProblemSolution } from '@/components/landing/ProblemSolution';
import { ComparisonSection } from '@/components/landing/ComparisonSection';
import { FoundationsGrid } from '@/components/landing/FoundationsGrid';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { FinalCTA } from '@/components/landing/FinalCTA';
import type { Metadata } from 'next';

// ============================================================================
// ELITE SEO METADATA - Optimized for "date night conversation cards"
// ============================================================================

export const metadata: Metadata = {
  // Primary SEO - Optimized for Google ranking
  title: "RelationFlips™ - Date Night Conversation Cards | VibeCheck Technology",
  description: "Transform date nights with psychology-backed conversation cards. Double the questions of physical decks with VibeCheck™ technology that prevents awkward moments. Never boring.",
  
  // Keywords (legacy but some crawlers still use)
  keywords: [
    "date night conversation cards",
    "date night question cards", 
    "conversation cards for couples",
    "relationship conversation cards",
    "psychology backed conversation cards",
    "smart conversation cards",
    "couples question cards"
  ],
  
  // Authors and robots
  authors: [{ name: "RelationFlips" }],
  creator: "RelationFlips",
  publisher: "RelationFlips",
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
  
  // OpenGraph - Social Media Sharing (LinkedIn, Facebook)
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://relationflips.app/waitlist',
    siteName: 'RelationFlips',
    title: 'RelationFlips™ - Date Night Conversation Cards That Prevent Awkward Moments',
    description: 'Psychology-backed conversation cards with VibeCheck™ technology. Double the questions of physical decks. Transform date nights from boring to unforgettable.',
    images: [
      {
        url: '/images/og-image.png', // You'll need to create this 1200x630px image
        width: 1200,
        height: 630,
        alt: 'RelationFlips - Smart Date Night Conversation Cards',
      },
    ],
  },
  
  // Twitter Card - Twitter/X Sharing
  twitter: {
    card: 'summary_large_image',
    title: 'RelationFlips™ - Date Night Conversation Cards',
    description: 'Psychology-backed conversation cards with VibeCheck™ technology. Double the questions of physical decks.',
    images: ['/images/og-image.png'], // Same image as OpenGraph
    creator: '@relationflips', // Update when you have Twitter handle
  },
  
  // Additional metadata
  alternates: {
    canonical: 'https://relationflips.app/waitlist',
  },
  
  // Verification (add when you have accounts)
  // verification: {
  //   google: 'your-google-verification-code',
  //   yandex: 'your-yandex-verification-code',
  // },
};

// ============================================================================
// SCHEMA.ORG STRUCTURED DATA - Tells Google what this product is
// ============================================================================

export default function WaitlistPage() {
  // Schema.org Product markup (helps Google understand your product)
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "RelationFlips",
    "description": "Psychology-backed date night conversation cards with VibeCheck™ technology. Double the questions of physical decks with smart rotation that drastically reduces repetition.",
    "brand": {
      "@type": "Brand",
      "name": "RelationFlips"
    },
    "category": "Relationship Intelligence Platform",
    "offers": {
      "@type": "Offer",
      "price": "24.99",
      "priceCurrency": "USD",
      "availability": "https://schema.org/PreOrder",
      "url": "https://relationflips.app/waitlist"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "1",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  return (
    <>
      {/* Inject Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      
      {/* Page Content */}
      <main className="min-h-screen">
        {/* Hero Section with Card Demo */}
        <HeroSection />
        
        {/* Founder's Program Banner */}
        <FounderBanner />
        
        {/* Problem/Solution */}
        <ProblemSolution />
        
        {/* Traditional vs. RelationFlips Comparison */}
        <ComparisonSection />
        
        {/* 12 Foundations Grid */}
        <FoundationsGrid />
        
        {/* Features Showcase */}
        <FeaturesSection />
        
        {/* Final CTA with Email Capture */}
        <FinalCTA />
      </main>
    </>
  );
}
