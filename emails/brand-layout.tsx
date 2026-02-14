// File: emails/brand-layout.tsx
// Created: 2026-02-14
// Version: 1.0.0
// RelationFlips™ - Reusable branded email layout
// Purpose: On-brand wrapper for all email templates (newsletter, transactional, etc.)

import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from '@react-email/components';
import * as React from 'react';

// ─── Brand Tokens ───────────────────────────────────────────
export const brand = {
  colors: {
    coral: '#ff6f61',
    coralLight: '#ff8a82',
    peach: '#ffd9c0',
    teal: '#2d7d7d',
    tealDark: '#236666',
    bgLight: '#f5f5f5',
    white: '#ffffff',
    textPrimary: '#333333',
    textSecondary: '#525252',
    textMuted: '#737373',
    textFaint: '#a3a3a3',
    border: '#e5e5e5',
    featureBox: '#fff5f4',
  },
  fonts: {
    primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  urls: {
    home: 'https://relationflips.app',
    play: 'https://relationflips.com/play',
    support: 'mailto:support@relationflips.com',
    unsubscribe: '{{{RESEND_UNSUBSCRIBE_URL}}}',
  },
} as const;

// ─── Shared Styles ──────────────────────────────────────────
const styles = {
  body: {
    backgroundColor: brand.colors.bgLight,
    fontFamily: brand.fonts.primary,
    margin: '0',
    padding: '0',
  } as React.CSSProperties,
  container: {
    maxWidth: '560px',
    margin: '0 auto',
    padding: '40px 16px',
  } as React.CSSProperties,
  card: {
    backgroundColor: brand.colors.white,
    borderRadius: '12px',
    overflow: 'hidden' as const,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  } as React.CSSProperties,
  header: {
    background: `linear-gradient(135deg, ${brand.colors.coral} 0%, ${brand.colors.coralLight} 50%, ${brand.colors.peach} 100%)`,
    padding: '40px 32px',
    textAlign: 'center' as const,
  } as React.CSSProperties,
  headerTitle: {
    margin: '0',
    fontSize: '28px',
    fontWeight: '700',
    color: brand.colors.white,
    letterSpacing: '-0.5px',
  } as React.CSSProperties,
  headerTagline: {
    margin: '8px 0 0',
    fontSize: '14px',
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '400',
  } as React.CSSProperties,
  content: {
    padding: '36px 32px 24px',
  } as React.CSSProperties,
  divider: {
    borderColor: brand.colors.border,
    margin: '0 32px',
  } as React.CSSProperties,
  footer: {
    padding: '24px 32px 32px',
    textAlign: 'center' as const,
  } as React.CSSProperties,
  footerText: {
    margin: '0 0 8px',
    fontSize: '13px',
    color: brand.colors.textFaint,
  } as React.CSSProperties,
  footerLink: {
    color: brand.colors.teal,
    textDecoration: 'none',
  } as React.CSSProperties,
  unsubscribeText: {
    margin: '12px 0 0',
    fontSize: '11px',
    color: brand.colors.textFaint,
  } as React.CSSProperties,
  domainNote: {
    margin: '8px 0 0',
    fontSize: '11px',
    color: '#c4c4c4',
  } as React.CSSProperties,
};

// ─── Layout Component ───────────────────────────────────────
interface BrandLayoutProps {
  preview: string;
  tagline?: string;
  showUnsubscribe?: boolean;
  children: React.ReactNode;
}

export function BrandLayout({
  preview,
  tagline = 'Transform Your Relationships One Card at a Time',
  showUnsubscribe = true,
  children,
}: BrandLayoutProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{preview}</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Section style={styles.card}>
            {/* ── Coral Gradient Header ── */}
            <Section style={styles.header}>
              <Text style={styles.headerTitle}>RelationFlips</Text>
              <Text style={styles.headerTagline}>{tagline}</Text>
            </Section>

            {/* ── Content ── */}
            <Section style={styles.content}>{children}</Section>

            {/* ── Divider ── */}
            <Hr style={styles.divider} />

            {/* ── Footer ── */}
            <Section style={styles.footer}>
              <Text style={styles.footerText}>
                RelationFlips™ — Psychology-backed relationship intelligence
              </Text>
              <Text style={{ ...styles.footerText, margin: '0' }}>
                Questions?{' '}
                <Link href={brand.urls.support} style={styles.footerLink}>
                  support@relationflips.com
                </Link>
              </Text>
              {showUnsubscribe && (
                <Text style={styles.unsubscribeText}>
                  <Link href={brand.urls.unsubscribe} style={styles.footerLink}>
                    Unsubscribe
                  </Link>{' '}
                  from future emails
                </Text>
              )}
              <Text style={styles.domainNote}>
                💡 relationflips.com and{' '}
                <Link href={brand.urls.home} style={{ ...styles.footerLink, fontWeight: '700' }}>
                  relationflips.app
                </Link>{' '}
                are both us — we use both for RelationFlips™
              </Text>
            </Section>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export { styles };
