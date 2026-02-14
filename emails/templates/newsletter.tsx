// File: emails/templates/newsletter.tsx
// Created: 2026-02-14
// Version: 1.0.0
// RelationFlips™ - Newsletter Email Template
// Purpose: Branded newsletter template for Resend broadcasts
//
// ─── USAGE ──────────────────────────────────────────────────
// Import and render with React Email, or use the broadcast API:
//
//   import { Newsletter } from '@/emails/templates/newsletter';
//   import { render } from '@react-email/components';
//
//   const html = await render(
//     <Newsletter
//       headline="What Makes Great Conversations?"
//       previewText="This week: the science of asking better questions"
//       sections={[
//         {
//           heading: 'The Art of the Right Question',
//           body: 'Research shows that the quality of your questions...',
//         },
//       ]}
//       ctaText="Try This Week's Cards"
//       ctaUrl="https://relationflips.com/play"
//     />
//   );
// ────────────────────────────────────────────────────────────

import {
  Button,
  Heading,
  Hr,
  Link,
  Section,
  Text,
} from '@react-email/components';
import * as React from 'react';
import { BrandLayout, brand } from '../brand-layout';

// ─── Types ──────────────────────────────────────────────────
export interface NewsletterSection {
  heading?: string;
  body: string;
}

export interface NewsletterTip {
  emoji: string;
  text: string;
}

export interface NewsletterProps {
  /** Email subject preview text */
  previewText?: string;
  /** Hero headline */
  headline?: string;
  /** Optional greeting — uses first name if provided */
  firstName?: string;
  /** Intro paragraph below the headline */
  intro?: string;
  /** Main content sections */
  sections?: NewsletterSection[];
  /** Quick tips / bullet list */
  tips?: NewsletterTip[];
  /** Featured quote block */
  quote?: { text: string; author: string };
  /** Primary CTA button */
  ctaText?: string;
  ctaUrl?: string;
  /** Optional closing paragraph */
  closing?: string;
}

// ─── Styles ─────────────────────────────────────────────────
const s = {
  headline: {
    margin: '0 0 8px',
    fontSize: '22px',
    fontWeight: '700',
    color: brand.colors.textPrimary,
    lineHeight: '1.3',
  } as React.CSSProperties,
  greeting: {
    margin: '0 0 16px',
    fontSize: '15px',
    lineHeight: '1.6',
    color: brand.colors.textSecondary,
  } as React.CSSProperties,
  body: {
    margin: '0 0 20px',
    fontSize: '15px',
    lineHeight: '1.7',
    color: brand.colors.textSecondary,
  } as React.CSSProperties,
  sectionHeading: {
    margin: '0 0 8px',
    fontSize: '17px',
    fontWeight: '600',
    color: brand.colors.coral,
  } as React.CSSProperties,
  tipBox: {
    backgroundColor: brand.colors.featureBox,
    borderRadius: '10px',
    padding: '24px',
    margin: '0 0 24px',
  } as React.CSSProperties,
  tipTitle: {
    margin: '0 0 14px',
    fontSize: '15px',
    fontWeight: '600',
    color: brand.colors.coral,
  } as React.CSSProperties,
  tipItem: {
    margin: '0 0 8px',
    fontSize: '14px',
    lineHeight: '1.5',
    color: brand.colors.textSecondary,
  } as React.CSSProperties,
  quoteBox: {
    borderLeft: `3px solid ${brand.colors.coral}`,
    paddingLeft: '20px',
    margin: '0 0 24px',
  } as React.CSSProperties,
  quoteText: {
    margin: '0 0 6px',
    fontSize: '15px',
    fontStyle: 'italic',
    lineHeight: '1.6',
    color: brand.colors.textSecondary,
  } as React.CSSProperties,
  quoteAuthor: {
    margin: '0',
    fontSize: '13px',
    fontWeight: '600',
    color: brand.colors.textMuted,
  } as React.CSSProperties,
  cta: {
    backgroundColor: brand.colors.coral,
    color: brand.colors.white,
    fontSize: '15px',
    fontWeight: '600',
    padding: '14px 36px',
    borderRadius: '8px',
    textDecoration: 'none',
    display: 'inline-block',
  } as React.CSSProperties,
  hr: {
    borderColor: brand.colors.border,
    margin: '24px 0',
  } as React.CSSProperties,
};

// ─── Template ───────────────────────────────────────────────
export function Newsletter({
  previewText = 'Your weekly dose of relationship insights from RelationFlips',
  headline = 'This Week at RelationFlips',
  firstName,
  intro,
  sections = [],
  tips,
  quote,
  ctaText = 'Start a FlipSession',
  ctaUrl = 'https://relationflips.com/play',
  closing,
}: NewsletterProps) {
  const greeting = firstName ? `Hey ${firstName},` : 'Hey there,';

  return (
    <BrandLayout
      preview={previewText}
      tagline="Deepen connections through meaningful conversation"
      showUnsubscribe
    >
      {/* Hero headline */}
      <Heading as="h2" style={s.headline}>
        {headline}
      </Heading>

      {/* Greeting */}
      <Text style={s.greeting}>{greeting}</Text>

      {/* Intro */}
      {intro && <Text style={s.body}>{intro}</Text>}

      {/* Content sections */}
      {sections.map((section, i) => (
        <Section key={i}>
          {section.heading && (
            <Text style={s.sectionHeading}>{section.heading}</Text>
          )}
          <Text style={s.body}>{section.body}</Text>
        </Section>
      ))}

      {/* Quick tips box */}
      {tips && tips.length > 0 && (
        <Section style={s.tipBox}>
          <Text style={s.tipTitle}>Quick Tips</Text>
          {tips.map((tip, i) => (
            <Text key={i} style={s.tipItem}>
              {tip.emoji}&nbsp;&nbsp;{tip.text}
            </Text>
          ))}
        </Section>
      )}

      {/* Featured quote */}
      {quote && (
        <Section style={s.quoteBox}>
          <Text style={s.quoteText}>"{quote.text}"</Text>
          <Text style={s.quoteAuthor}>— {quote.author}</Text>
        </Section>
      )}

      {/* CTA */}
      <Section style={{ textAlign: 'center', padding: '4px 0 28px' }}>
        <Button href={ctaUrl} style={s.cta}>
          {ctaText}
        </Button>
      </Section>

      {/* Closing */}
      {closing && <Text style={s.body}>{closing}</Text>}
    </BrandLayout>
  );
}

export default Newsletter;
