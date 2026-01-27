// File: lib/animation-theme/export-schema.ts
// Created: 2026-01-26
// Version: 1.0.0
// RelationFlips™ - Elite Animation Export Schema
// Comprehensive configuration export for deck animations

// ================================================================
// METADATA
// ================================================================

export type UseCaseType =
  | 'landing-page-demo'
  | 'active-session'
  | 'product-showcase'
  | 'testing'
  | 'custom';

export interface ExportMetadata {
  name: string;
  description: string;
  author: string;
  createdAt: string;
  version: string;
  useCase: UseCaseType;
}

// ================================================================
// ANIMATION CONFIGURATION
// ================================================================

export interface AnimationEntry {
  duration: number;
  distance: number;
  ease: number[];
  settleDelay: number;
}

export interface AnimationExit {
  duration: number;
  distance: number;
  ease: number[];
  delayBeforeNext: number;
}

export interface AnimationFlip {
  duration: number;
  ease: number[];
}

export interface AnimationPileRandomness {
  maxSkew: number;
  maxRotation: number;
}

export interface AnimationPile {
  duration: number;
  ease: number[];
  stagger: number;
  maxVisible: number;
  spacing: number;
  yOffset: number;
  randomness: AnimationPileRandomness;
}

export interface AnimationConfiguration {
  entry: AnimationEntry;
  exit: AnimationExit;
  flip: AnimationFlip;
  pile: AnimationPile;
  rest: number;
  autoPlay: boolean;
  respectReducedMotion: boolean;
}

// ================================================================
// LAYOUT CONFIGURATION
// ================================================================

export interface ResponsiveValue {
  mobile: string;
  desktop: string;
}

export interface CardDimensions {
  aspectRatio: string;
  maxWidth: ResponsiveValue;
  maxHeight: ResponsiveValue;
}

export interface ShadowConfiguration {
  card: string;
  pile: string;
}

export interface LayoutConfiguration {
  card: CardDimensions;
  perspective: string;
  borderRadius: string;
  shadow: ShadowConfiguration;
}

// ================================================================
// STYLING CONFIGURATION
// ================================================================

export interface CardFrontStyling {
  background: string;
  padding: ResponsiveValue;
  paddingTop: ResponsiveValue;
  headerBar: {
    height: ResponsiveValue;
  };
}

export interface CardBackStyling {
  useFoundationColor: boolean;
  padding: ResponsiveValue;
}

export interface TypographyStyle {
  fontSize: string | ResponsiveValue;
  fontWeight?: number;
  lineHeight?: string;
  color?: string;
  fontFamily?: string;
  textTransform?: 'uppercase' | 'lowercase' | 'capitalize' | 'none';
  letterSpacing?: string;
  textShadow?: string;
  transform?: string;
  useFoundationColor?: boolean;
}

export interface TypographyConfiguration {
  question: TypographyStyle;
  foundation: {
    front: TypographyStyle;
    back: TypographyStyle;
  };
  vibe: {
    front: TypographyStyle;
    back: TypographyStyle;
  };
  branding: {
    fontSize: ResponsiveValue;
    color: {
      front: string;
      back: string;
    };
  };
}

export interface IconConfiguration {
  vibe: {
    size: ResponsiveValue;
    color: {
      front: string;
      back: string;
    };
  };
  logo: {
    size: ResponsiveValue;
    strokeWidth: number;
    dropShadow: string;
  };
  enrichment: {
    size: string;
    buttonPadding: string;
    fontSize: string;
  };
}

export interface StylingConfiguration {
  cardFront: CardFrontStyling;
  cardBack: CardBackStyling;
  typography: TypographyConfiguration;
  icons: IconConfiguration;
}

/**
 * Styling overrides that can be passed to components
 * All fields are optional to allow partial overrides
 */
export type StylingOverrides = Partial<StylingConfiguration>;

// ================================================================
// FOUNDATION COLORS
// ================================================================

export interface FoundationDefinition {
  color: string;
  name: string;
  description: string;
}

export type FoundationColors = Record<string, FoundationDefinition>;

// ================================================================
// BRAND COLORS
// ================================================================

export interface BrandColors {
  coral: string;
  peach: string;
  teal: string;
  lightGray: string;
  charcoal: string;
}

// ================================================================
// INTERACTIVE ELEMENTS
// ================================================================

export interface NavigationConfiguration {
  enabled: boolean;
  buttonSize: string;
  buttonBackground: string;
  buttonShadow: string;
  buttonHoverShadow: string;
  iconColor: string;
  iconHoverColor: string;
  focusRing: string;
}

export interface EnrichmentButtonStyle {
  background: string;
  hoverBackground: string;
  textColor: string;
  hoverTextColor: string;
}

export interface EnrichmentButtonsConfiguration {
  whyItMatters: EnrichmentButtonStyle;
  bookRecommendation: EnrichmentButtonStyle;
}

export interface InteractiveConfiguration {
  navigation: NavigationConfiguration;
  enrichmentButtons: EnrichmentButtonsConfiguration;
}

// ================================================================
// DEPENDENCIES
// ================================================================

export interface NpmDependencies {
  'framer-motion': string;
  'lucide-react': string;
  'next': string;
}

export interface FontProvider {
  family: string;
  weight: string;
  provider: string;
}

export interface FontDependencies {
  primary: string;
  vibe: FontProvider;
}

export interface DependenciesConfiguration {
  npm: NpmDependencies;
  fonts: FontDependencies;
}

// ================================================================
// SAMPLE CONTENT
// ================================================================

export interface SampleQuestion {
  question: string;
  foundation: string;
  vibe: 'chill' | 'bold' | 'wild';
}

export interface SampleContent {
  questions: SampleQuestion[];
}

// ================================================================
// COMPLETE EXPORT SCHEMA
// ================================================================

export interface DeckAnimationExport {
  meta: ExportMetadata;
  animation: AnimationConfiguration;
  layout: LayoutConfiguration;
  styling: StylingConfiguration;
  foundations: FoundationColors;
  brandColors: BrandColors;
  interactive: InteractiveConfiguration;
  dependencies: DependenciesConfiguration;
  sampleContent: SampleContent;
}

// ================================================================
// DEFAULT VALUES & HELPERS
// ================================================================

/**
 * Default export configuration based on current system
 */
export const DEFAULT_EXPORT_CONFIG: DeckAnimationExport = {
  meta: {
    name: 'Default Configuration',
    description: 'Standard RelationFlips card animation',
    author: 'System',
    createdAt: new Date().toISOString(),
    version: '1.0.0',
    useCase: 'custom'
  },
  animation: {
    entry: {
      duration: 1.4,
      distance: -180,
      ease: [0.16, 1, 0.3, 1],
      settleDelay: 0.1
    },
    exit: {
      duration: 0.6,
      distance: 12,
      ease: [0.25, 1, 0.5, 1],
      delayBeforeNext: 0.15
    },
    flip: {
      duration: 0.7,
      ease: [0.23, 1, 0.32, 1]
    },
    pile: {
      duration: 0.4,
      ease: [0.33, 1, 0.68, 1],
      stagger: 0.02,
      maxVisible: 20,
      spacing: 3,
      yOffset: 20,
      randomness: {
        maxSkew: 2.5,
        maxRotation: 3
      }
    },
    rest: 2500,
    autoPlay: true,
    respectReducedMotion: true
  },
  layout: {
    card: {
      aspectRatio: '3:4',
      maxWidth: {
        mobile: '320px',
        desktop: '400px'
      },
      maxHeight: {
        mobile: '480px',
        desktop: '600px'
      }
    },
    perspective: '1500px',
    borderRadius: '1rem',
    shadow: {
      card: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
      pile: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)'
    }
  },
  styling: {
    cardFront: {
      background: '#ffffff',
      padding: {
        mobile: '1.25rem',  // p-5
        desktop: '2rem'      // p-8
      },
      paddingTop: {
        mobile: '2rem',      // pt-8
        desktop: '2.5rem'    // pt-10
      },
      headerBar: {
        height: {
          mobile: '0.75rem', // h-3
          desktop: '1rem'    // h-4
        }
      }
    },
    cardBack: {
      useFoundationColor: true,
      padding: {
        mobile: '1.5rem',    // p-6
        desktop: '2rem'      // p-8
      }
    },
    typography: {
      question: {
        fontSize: {
          mobile: '1.5rem',   // text-2xl
          desktop: '1.875rem' // text-3xl
        },
        fontWeight: 700,
        lineHeight: 'snug',
        color: '#111827'      // text-gray-900
      },
      foundation: {
        front: {
          fontSize: '1rem',   // text-base
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.025em',
          useFoundationColor: true
        },
        back: {
          fontSize: {
            mobile: '1.125rem', // text-lg
            desktop: '1.875rem' // text-3xl
          },
          fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          color: '#ffffff',
          lineHeight: 'tight',
          textShadow: '0 3px 8px rgba(0, 0, 0, 0.2)'
        }
      },
      vibe: {
        front: {
          fontSize: '1rem',   // text-base
          color: '#6b7280',   // text-gray-500
          textTransform: 'uppercase',
          letterSpacing: '0.025em'
        },
        back: {
          fontSize: {
            mobile: '1.25rem',  // text-xl
            desktop: '1.875rem' // text-3xl
          },
          fontFamily: "'Pacifico', cursive",
          fontWeight: 400,
          color: '#ffffff',
          textShadow: '0 3px 8px rgba(0, 0, 0, 0.2)',
          transform: 'rotate(-3deg)'
        }
      },
      branding: {
        fontSize: {
          mobile: '0.75rem',
          desktop: '0.75rem'
        },
        color: {
          front: '#d4d4d4',
          back: 'rgba(255,255,255,0.6)'
        }
      }
    },
    icons: {
      vibe: {
        size: {
          mobile: '1rem',     // w-4 h-4
          desktop: '1rem'
        },
        color: {
          front: '#6b7280',
          back: '#ffffff'
        }
      },
      logo: {
        size: {
          mobile: '2.75rem',  // w-11 h-11
          desktop: '4rem'     // w-16 h-16
        },
        strokeWidth: 2,
        dropShadow: '0 3px 8px rgba(0, 0, 0, 0.2)'
      },
      enrichment: {
        size: '1rem',
        buttonPadding: '0.5rem 1rem',
        fontSize: '0.875rem'
      }
    }
  },
  foundations: {
    'Trust': {
      color: '#059669',
      name: 'Trust',
      description: 'Building confidence and reliability'
    },
    'Safety': {
      color: '#1e3a8a',
      name: 'Safety',
      description: 'Creating emotional and physical security'
    },
    'Boundaries': {
      color: '#7c3aed',
      name: 'Boundaries',
      description: 'Establishing healthy limits'
    },
    'Communication': {
      color: '#ff6f61',
      name: 'Communication',
      description: 'Open, honest dialogue'
    },
    'Respect': {
      color: '#78350f',
      name: 'Respect',
      description: 'Honoring worth and dignity'
    },
    'Intimacy': {
      color: '#ec4899',
      name: 'Intimacy',
      description: 'Deep connection'
    },
    'Playfulness': {
      color: '#e11d48',
      name: 'Playfulness',
      description: 'Joy and fun'
    },
    'Humor': {
      color: '#84cc16',
      name: 'Humor',
      description: 'Shared laughter'
    },
    'Vision': {
      color: '#6366f1',
      name: 'Vision',
      description: 'Shared goals'
    },
    'Honesty': {
      color: '#eab308',
      name: 'Honesty',
      description: 'Truthfulness'
    },
    'Emotional Intelligence': {
      color: '#0891b2',
      name: 'Emotional Intelligence',
      description: 'Understanding emotions'
    },
    'Integrity': {
      color: '#0f766e',
      name: 'Integrity',
      description: 'Values and actions aligned'
    }
  },
  brandColors: {
    coral: '#ff6f61',
    peach: '#ffd9c0',
    teal: '#2d7d7d',
    lightGray: '#f5f5f5',
    charcoal: '#333333'
  },
  interactive: {
    navigation: {
      enabled: false,
      buttonSize: '3rem',
      buttonBackground: '#ffffff',
      buttonShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
      buttonHoverShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
      iconColor: '#6b7280',
      iconHoverColor: '#1f2937',
      focusRing: '2px solid #ff6f61'
    },
    enrichmentButtons: {
      whyItMatters: {
        background: '#f5f5f5',
        hoverBackground: '#e5e5e5',
        textColor: '#6b7280',
        hoverTextColor: '#333333'
      },
      bookRecommendation: {
        background: '#fff5f4',
        hoverBackground: '#ffe8e6',
        textColor: '#ff6f61',
        hoverTextColor: '#f04233'
      }
    }
  },
  dependencies: {
    npm: {
      'framer-motion': '^11.0.0',
      'lucide-react': 'latest',
      'next': '^15.0.0'
    },
    fonts: {
      primary: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      vibe: {
        family: 'Pacifico',
        weight: '400',
        provider: 'Google Fonts'
      }
    }
  },
  sampleContent: {
    questions: [
      {
        question: "What helps you feel safe in our relationship?",
        foundation: "Trust",
        vibe: "chill"
      },
      {
        question: "What's one thing that made you smile today?",
        foundation: "Communication",
        vibe: "chill"
      },
      {
        question: "What's the wildest adventure you'd want us to go on?",
        foundation: "Playfulness",
        vibe: "wild"
      }
    ]
  }
};

/**
 * Helper function to generate export filename
 */
export function generateExportFilename(meta: ExportMetadata): string {
  const timestamp = new Date().toISOString().split('T')[0];
  const safeName = meta.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `deck-animation-${safeName}-${timestamp}.json`;
}

/**
 * Helper function to validate export structure
 */
export function validateExport(data: unknown): data is DeckAnimationExport {
  if (!data || typeof data !== 'object') return false;
  const exportData = data as Partial<DeckAnimationExport>;

  return !!(
    exportData.meta &&
    exportData.animation &&
    exportData.layout &&
    exportData.styling &&
    exportData.foundations &&
    exportData.brandColors &&
    exportData.interactive &&
    exportData.dependencies &&
    exportData.sampleContent
  );
}

/**
 * Helper to download export as JSON file
 */
export function downloadExport(exportData: DeckAnimationExport): void {
  const json = JSON.stringify(exportData, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = generateExportFilename(exportData.meta);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Helper to copy export to clipboard
 */
export async function copyExportToClipboard(exportData: DeckAnimationExport): Promise<void> {
  const json = JSON.stringify(exportData, null, 2);
  await navigator.clipboard.writeText(json);
}

/**
 * Convert ResponsiveValue or string to actual value based on isMobile
 */
export function resolveResponsiveValue(
  value: string | ResponsiveValue,
  isMobile?: boolean
): string {
  if (typeof value === 'string') return value;
  if (isMobile === undefined) return value.mobile; // Default to mobile
  return isMobile ? value.mobile : value.desktop;
}

/**
 * Convert TypographyStyle to inline React style object
 */
export function typographyStyleToInline(
  style: TypographyStyle,
  isMobile?: boolean,
  foundationColor?: string
): React.CSSProperties {
  const result: React.CSSProperties = {};

  if (style.fontSize) {
    result.fontSize = resolveResponsiveValue(style.fontSize, isMobile);
  }
  if (style.fontWeight) result.fontWeight = style.fontWeight;
  if (style.lineHeight) result.lineHeight = style.lineHeight;
  if (style.fontFamily) result.fontFamily = style.fontFamily;
  if (style.letterSpacing) result.letterSpacing = style.letterSpacing;
  if (style.textShadow) result.textShadow = style.textShadow;
  if (style.transform) result.transform = style.transform;
  if (style.textTransform) result.textTransform = style.textTransform;

  // Use foundation color if specified, otherwise use explicit color
  if (style.useFoundationColor && foundationColor) {
    result.color = foundationColor;
  } else if (style.color) {
    result.color = style.color;
  }

  return result;
}

/**
 * Get icon size from styling configuration
 */
export function getIconSize(
  iconConfig: IconConfiguration['logo'] | IconConfiguration['vibe'],
  isMobile?: boolean
): string {
  return resolveResponsiveValue(iconConfig.size, isMobile);
}

/**
 * Deep merge styling overrides with base styling
 */
export function mergeStyling(
  base: StylingConfiguration,
  overrides?: StylingOverrides
): StylingConfiguration {
  if (!overrides) return base;

  return {
    cardFront: {
      ...base.cardFront,
      ...overrides.cardFront,
      headerBar: {
        ...base.cardFront.headerBar,
        ...overrides.cardFront?.headerBar
      }
    },
    cardBack: {
      ...base.cardBack,
      ...overrides.cardBack
    },
    typography: {
      question: {
        ...base.typography.question,
        ...overrides.typography?.question
      },
      foundation: {
        front: {
          ...base.typography.foundation.front,
          ...overrides.typography?.foundation?.front
        },
        back: {
          ...base.typography.foundation.back,
          ...overrides.typography?.foundation?.back
        }
      },
      vibe: {
        front: {
          ...base.typography.vibe.front,
          ...overrides.typography?.vibe?.front
        },
        back: {
          ...base.typography.vibe.back,
          ...overrides.typography?.vibe?.back
        }
      },
      branding: {
        ...base.typography.branding,
        ...overrides.typography?.branding
      }
    },
    icons: {
      vibe: {
        ...base.icons.vibe,
        ...overrides.icons?.vibe
      },
      logo: {
        ...base.icons.logo,
        ...overrides.icons?.logo
      },
      enrichment: {
        ...base.icons.enrichment,
        ...overrides.icons?.enrichment
      }
    }
  };
}
