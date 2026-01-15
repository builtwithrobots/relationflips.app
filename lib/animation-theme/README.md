# Animation Theme System

> **Quick Reference** for building components with brand-consistent animations.

## Overview

The animation theme system provides centralized control over all card and UI animations site-wide. It ensures brand consistency while allowing per-component customization.

## Quick Start

### 1. Register Your Component

Go to `/rfadmin/deck-animation` → **Components tab** → **Add Component**

Or via SQL:
```sql
INSERT INTO component_animation_registry (
  component_key,
  display_name,
  category,
  is_enabled,
  scale_factor
) VALUES (
  'your-component-key',    -- Unique identifier (kebab-case)
  'Your Component Name',   -- Human-readable name for admin UI
  'banner',                -- Category (see below)
  true,                    -- Enabled by default
  1.0                      -- Scale factor (1.0 = use preset values as-is)
);
```

### 2. Use the Hook

```tsx
'use client';

import { useAnimationTheme } from '@/lib/animation-theme';
import { motion } from 'framer-motion';

export function YourComponent() {
  const { config, isEnabled } = useAnimationTheme('your-component-key');

  if (!isEnabled) {
    return <StaticContent />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: config.entry.distance }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: config.entry.duration,
        ease: config.entry.ease,
      }}
    >
      {/* Your content */}
    </motion.div>
  );
}
```

### 3. Ensure Provider is Wrapped

The `AnimationThemeProvider` should wrap your app in the root layout:

```tsx
// app/layout.tsx
import { AnimationThemeProvider } from '@/lib/animation-theme';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AnimationThemeProvider>
          {children}
        </AnimationThemeProvider>
      </body>
    </html>
  );
}
```

---

## Workflow: Requesting Animated Components from Claude

### Step 1: Register in Admin UI

Go to `/rfadmin/deck-animation` → **Components tab** → **Add Component**

| Field | Example Value |
|-------|---------------|
| Component Key | `landing-hero-card` |
| Display Name | `Landing Hero Card` |
| Category | `Banners` |
| Scale Factor | `1.2` |

### Step 2: Prompt Claude

Use this format:

```
Build a [component type] for [location/purpose].

- Component key: `[the-key-you-registered]`
- File location: `[where the file should live]`
- Layout: [describe the layout]
- Content: [describe what goes in it]
```

### Example Prompt

```
Build a hero banner for the landing page.

- Component key: `landing-hero-card`
- File location: `app/(marketing)/components/HeroBanner.tsx`
- Layout: Left side has headline, subtext, and CTA. Right side has animated flip card.
- Content: Headline about connecting with your partner, coral CTA button.
```

### What Claude Will Do

1. Create the component file at the specified location
2. Import `useAnimationTheme` from `@/lib/animation-theme`
3. Call `const { config, isEnabled } = useAnimationTheme('landing-hero-card')`
4. Apply animation config to framer-motion transitions
5. Handle `isEnabled` check for when animations are disabled

---

## Categories

| Category | Use For |
|----------|---------|
| `flip-card` | 3D flip cards with front/back faces |
| `deck-pile` | Stacked card pile animations |
| `selector-card` | Grid items with hover/tap states |
| `product-card` | Pricing/store cards |
| `banner` | Hero sections, full-width reveals |
| `slideout` | Panels sliding from edge |
| `uncategorized` | Default for new components |

---

## Config Object Reference

The `config` object from `useAnimationTheme()` contains:

```typescript
{
  entry: {
    duration: number,    // Entry animation duration (seconds)
    distance: number,    // Y-axis travel distance (pixels)
    ease: number[],      // Cubic-bezier easing [x1, y1, x2, y2]
  },
  exit: {
    duration: number,    // Exit animation duration
    distance: number,    // Exit Y-axis travel (usually negative)
  },
  flip: {
    duration: number,    // Card flip duration
    ease: number[],      // Flip easing curve
  },
  pile: {
    maxVisible: number,  // Max cards shown in pile
    spacing: number,     // Horizontal spacing between pile cards
    yOffset: number,     // Vertical offset for pile cards
    stagger: number,     // Stagger delay for pile animations
  },
  rest: number,          // Rest duration between auto-play cycles (ms)
}
```

---

## Scale Factor

The `scale_factor` multiplies timing values:

| Scale | Effect |
|-------|--------|
| `0.5` | 50% faster, 50% shorter distances |
| `1.0` | Use preset values exactly |
| `1.5` | 50% slower, 50% longer distances |
| `2.0` | 2x slower, 2x longer distances |

**Recommendations:**
- Hero banners: `1.2` - `1.5` (more dramatic)
- Sidebar widgets: `0.7` - `0.8` (snappier)
- Main content: `1.0` (standard)

---

## Admin Management

### Location
`/rfadmin/deck-animation`

### Presets Tab
- Create, edit, delete animation presets
- Real-time visual preview
- **Publish** to make changes live (requires explicit action)

### Components Tab
- View all registered components by category
- Enable/disable individual components
- Adjust scale factors
- Add new components
- Delete components (with confirmation)

---

## API Endpoints

### Public (no auth required)
- `GET /api/animation-theme/preset` - Get published preset
- `GET /api/animation-theme/components` - Get component registry

### Admin Only
- `GET/POST/PUT/DELETE /api/admin/animation-theme/presets` - Manage presets
- `GET/PUT/POST/DELETE /api/admin/animation-theme/components` - Manage components
- `POST /api/admin/animation-theme/publish` - Publish a preset

---

## Database Tables

### `animation_presets`
Stores animation configurations (timing, easing, pile settings).

### `component_animation_registry`
Tracks components with their assigned presets and settings.

---

## Example: Hero Banner with Flip Card

```tsx
'use client';

import { useAnimationTheme } from '@/lib/animation-theme';
import { UniversalFlipCard } from '@/components/universal-flip-card';
import { motion } from 'framer-motion';

export function HeroBanner() {
  const { config, isEnabled } = useAnimationTheme('landing-hero-card');

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-20">
      {/* Left: Copy */}
      <div className="flex flex-col justify-center">
        <h1 className="text-5xl font-bold">
          Connect Deeper with Your Partner
        </h1>
        <p className="mt-4 text-xl text-gray-600">
          Thoughtful questions that spark meaningful conversations.
        </p>
        <button className="mt-8 px-8 py-4 bg-coral-500 text-white rounded-xl">
          Start Free
        </button>
      </div>

      {/* Right: Animated Card */}
      <motion.div
        initial={isEnabled ? { opacity: 0, y: config.entry.distance } : {}}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: config.entry.duration,
          ease: config.entry.ease,
          delay: 0.3, // Slight delay after page load
        }}
        className="flex items-center justify-center"
      >
        <div className="w-[400px] h-[560px]">
          <UniversalFlipCard
            question="What made you fall in love with me?"
            foundation="Intimacy"
            vibe="chill"
            animationOverrides={{
              flip: { duration: config.flip.duration },
              entry: { duration: config.entry.duration },
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
```

---

## Troubleshooting

### Component not receiving config
1. Verify `AnimationThemeProvider` wraps your component
2. Check component is registered in database
3. Verify `component_key` matches exactly (case-sensitive)

### Animations not updating
1. Check if preset is **published** (not just saved)
2. Verify component's `is_enabled` is true
3. Clear browser cache / hard refresh

### Hook returns default values
- Component works standalone if no provider found (graceful fallback)
- Check browser console for fetch errors
