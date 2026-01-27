# Styling Overrides System - Usage Guide

**Version:** 1.0.0
**Date:** 2026-01-27
**Author:** RelationFlips™ Engineering

## Overview

The styling overrides system allows you to export animation presets with complete styling configuration and recreate them anywhere on the site with pixel-perfect accuracy.

## Why This System Exists

Previously, animation exports only included timing values from the database. Typography, spacing, and icons were hardcoded in component files. This meant you couldn't recreate the exact look of a preset elsewhere without manually copying Tailwind classes.

Now, exports include complete styling configuration that components can consume via props.

## How It Works

### 1. Export Schema (`export-schema.ts`)

The export schema defines comprehensive styling configuration:

```typescript
interface StylingConfiguration {
  cardFront: CardFrontStyling;
  cardBack: CardBackStyling;
  typography: TypographyConfiguration;
  icons: IconConfiguration;
}
```

All values use responsive design patterns:

```typescript
interface ResponsiveValue {
  mobile: string;
  desktop: string;
}
```

### 2. Default Configuration

`DEFAULT_EXPORT_CONFIG` in `export-schema.ts` contains current production styling values:

- **Card Front Question:** 1.5rem (mobile), 1.875rem (desktop)
- **Card Back Foundation:** 1.125rem (mobile), 1.875rem (desktop)
- **Card Back Vibe:** 1.25rem (mobile), 1.875rem (desktop) with rotate(-3deg)
- **Logo Icon:** 2.75rem (mobile), 4rem (desktop)

### 3. Styling Utilities (`styling-utils.ts`)

Helper functions convert export config to inline styles:

```typescript
// Convert typography config to React styles
const questionStyle = getQuestionStyle(styling, isMobile);

// Get icon dimensions
const iconSize = getLogoIconSize(styling, isMobile);

// Generate container styles
const containerStyle = getCardFrontContainerStyle(styling, isMobile);
```

## Usage Example

### Step 1: Export a Preset

In the admin UI (`/rfadmin/deck-animation`), when you export a preset, it includes complete styling:

```json
{
  "meta": { "name": "Bold Desktop Experience", ... },
  "animation": { ... },
  "styling": {
    "typography": {
      "question": {
        "fontSize": { "mobile": "1.5rem", "desktop": "1.875rem" },
        "fontWeight": 700,
        "lineHeight": "snug",
        "color": "#111827"
      },
      ...
    }
  }
}
```

### Step 2: Import and Use in a Component

```typescript
import { useState, useEffect } from 'react';
import { UniversalFlipCard } from '@/components/universal-flip-card/UniversalFlipCard';
import type { DeckAnimationExport } from '@/lib/animation-theme/export-schema';

export default function CustomDeckPage() {
  const [exportConfig, setExportConfig] = useState<DeckAnimationExport | null>(null);

  useEffect(() => {
    // Load exported JSON
    fetch('/path/to/exported-preset.json')
      .then(res => res.json())
      .then(data => setExportConfig(data));
  }, []);

  if (!exportConfig) return <div>Loading...</div>;

  return (
    <UniversalFlipCard
      question="What helps you feel safe in our relationship?"
      foundation="Trust"
      vibe="chill"
      animationOverrides={{
        entry: exportConfig.animation.entry,
        exit: exportConfig.animation.exit,
        flip: exportConfig.animation.flip,
        pile: exportConfig.animation.pile,
        rest: exportConfig.animation.rest
      }}
      stylingOverrides={exportConfig.styling}
    />
  );
}
```

### Step 3: Partial Overrides

You can override just specific styling properties:

```typescript
<UniversalFlipCard
  question="Custom question"
  foundation="Communication"
  vibe="bold"
  stylingOverrides={{
    typography: {
      question: {
        fontSize: { mobile: "2rem", desktop: "3rem" },
        fontWeight: 800,
        color: "#ff6f61"
      }
    }
  }}
/>
```

## Component Integration

### UniversalFlipCard

Accepts `stylingOverrides` prop of type `StylingOverrides`:

```typescript
interface UniversalFlipCardProps {
  question: string;
  foundation: string;
  vibe: string;
  animationOverrides?: AnimationOverrides;
  stylingOverrides?: StylingOverrides;
  // ... other props
}
```

When `stylingOverrides` is provided:
1. Merge with `DEFAULT_EXPORT_CONFIG.styling`
2. Apply via inline styles instead of Tailwind classes
3. Respect responsive breakpoints based on `isMobile` prop

### DiscardPile

Also accepts `stylingOverrides` for consistency:

```typescript
<DiscardPile
  discardPile={cards}
  stylingOverrides={exportConfig.styling}
/>
```

## Styling Override Properties

### Typography

```typescript
{
  typography: {
    question: {
      fontSize: { mobile: "1.5rem", desktop: "1.875rem" },
      fontWeight: 700,
      lineHeight: "snug",
      color: "#111827"
    },
    foundation: {
      front: { fontSize: "1rem", useFoundationColor: true },
      back: { fontSize: { mobile: "1.125rem", desktop: "1.875rem" } }
    },
    vibe: {
      front: { fontSize: "1rem", color: "#6b7280" },
      back: {
        fontSize: { mobile: "1.25rem", desktop: "1.875rem" },
        transform: "rotate(-3deg)"
      }
    }
  }
}
```

### Icons

```typescript
{
  icons: {
    logo: {
      size: { mobile: "2.75rem", desktop: "4rem" },
      strokeWidth: 2,
      dropShadow: "0 3px 8px rgba(0, 0, 0, 0.2)"
    },
    vibe: {
      size: { mobile: "1rem", desktop: "1rem" }
    }
  }
}
```

### Layout

```typescript
{
  cardFront: {
    background: "#ffffff",
    padding: { mobile: "1.25rem", desktop: "2rem" },
    paddingTop: { mobile: "2rem", desktop: "2.5rem" }
  },
  cardBack: {
    useFoundationColor: true,
    padding: { mobile: "1.5rem", desktop: "2rem" }
  }
}
```

## API Reference

### export-schema.ts

- `DEFAULT_EXPORT_CONFIG` - Current production styling values
- `StylingConfiguration` - Complete styling interface
- `StylingOverrides` - Partial styling for component props
- `mergeStyling()` - Deep merge overrides with defaults
- `typographyStyleToInline()` - Convert config to React styles
- `resolveResponsiveValue()` - Get mobile/desktop value

### styling-utils.ts

- `getCardFrontContainerStyle()` - Card front container styles
- `getCardBackContainerStyle()` - Card back container styles
- `getQuestionStyle()` - Question typography styles
- `getFoundationBackStyle()` - Foundation back typography
- `getVibeBackStyle()` - Vibe back typography
- `getLogoIconSize()` - Logo icon dimensions

### export-builder.ts

- `buildExportFromPreset()` - Convert DB preset to full export
- `buildMinimalExport()` - Create minimal animation-only export
- `mergeCustomStyling()` - Merge custom styling into export

## Best Practices

1. **Always use responsive values** - Define both mobile and desktop sizes
2. **Test on both breakpoints** - Verify styling works correctly at different screen sizes
3. **Keep defaults in sync** - When updating component styling, update DEFAULT_EXPORT_CONFIG
4. **Use partial overrides** - Only override what you need to change
5. **Document custom exports** - Add clear descriptions in export metadata

## Example Exports

See `example-export-with-custom-styling.json` for a complete example export with custom styling.

## Migration Guide

### Before (Hardcoded Styling)

```typescript
<UniversalFlipCard
  question="What helps you feel safe?"
  foundation="Trust"
  vibe="chill"
  animationOverrides={{ /* only animation */ }}
/>
```

This would always use hardcoded Tailwind classes. No way to customize typography or spacing.

### After (With Styling Overrides)

```typescript
const exportConfig = await loadExport();

<UniversalFlipCard
  question="What helps you feel safe?"
  foundation="Trust"
  vibe="chill"
  animationOverrides={exportConfig.animation}
  stylingOverrides={exportConfig.styling}
/>
```

Now you get pixel-perfect recreation of the exported preset's styling.

## Troubleshooting

### Styling not applying

- Check that `stylingOverrides` prop is passed correctly
- Verify export JSON has `styling` property
- Ensure responsive values have both `mobile` and `desktop` keys

### Sizes don't match expected

- Check `isMobile` prop value - affects responsive value resolution
- Verify rem to px conversions (1rem = 16px)
- Test on actual mobile device, not just browser DevTools

### Text not using foundation color

- Ensure `useFoundationColor: true` in typography config
- Verify foundation color is passed to component
- Check color isn't being overridden by explicit `color` property

## Future Enhancements

- [ ] Visual preset editor in admin UI
- [ ] Live preview of styling changes
- [ ] Preset marketplace/library
- [ ] A/B testing different styling configurations
- [ ] Accessibility contrast checker for custom colors

---

**Questions?** Contact the RelationFlips engineering team or check the main documentation.
