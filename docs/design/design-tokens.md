# RelationFlips Design Token System

**Version:** 1.0.0  
**Last Updated:** 2024-12-03  
**Status:** Active

---

## Purpose

Technical specification of RelationFlips' design token system—the single source of truth for all design decisions. Tokens bridge design intent with implementation, ensuring consistency across platform.

---

## System Architecture

### Implementation Location
`lib/design-tokens.ts` - Complete token system

### Philosophy
Design tokens eliminate magic numbers and arbitrary values. Every color, spacing, animation timing, and visual property derives from centralized token system.

### Token Categories
1. Color System
2. Typography
3. Spacing & Layout
4. Animation & Timing
5. Shadow & Elevation
6. Border & Radius
7. Breakpoints
8. Card System Integration

---

## Color Tokens

### Brand Colors
- **Coral Primary:** #ff6f61
- **Soft Peach:** #ffd9c0
- **Deep Teal:** #2d7d7d

### Semantic Scales
Each brand color includes tonal scale (50-900) for flexibility:
- **50:** Lightest tint
- **100-200:** Light backgrounds
- **500:** Brand primary (most used)
- **600:** Hover states
- **900:** Darkest shade

### Neutral Palette
- **White:** #ffffff
- **Gray Scale:** 50-900 (#f9fafb to #111827)
- **Black:** #000000

### Foundation Colors
Complete 12 foundation color specifications in foundations.md

---

## Typography Tokens

### Font Families
- **Sans:** Geist Sans (default body text)
- **Mono:** Geist Mono (code, numbers)

### Type Scale
- **xs:** 12px
- **sm:** 14px
- **base:** 16px (body default)
- **lg:** 18px
- **xl:** 20px
- **2xl:** 24px (headings)
- **3xl:** 30px
- **4xl:** 36px

### Font Weights
- **normal:** 400
- **medium:** 500
- **semibold:** 600
- **bold:** 700

### Line Heights
- **tight:** 1.25
- **snug:** 1.375
- **normal:** 1.5
- **relaxed:** 1.625
- **loose:** 2

---

## Spacing Tokens

### Base Unit
4px scale for mathematical consistency

### Spacing Scale
- **0:** 0px
- **1:** 4px
- **2:** 8px
- **3:** 12px
- **4:** 16px
- **6:** 24px
- **8:** 32px
- **12:** 48px
- **16:** 64px
- **20:** 80px
- **24:** 96px

### Container Widths
- **sm:** 640px
- **md:** 768px
- **lg:** 1024px
- **xl:** 1280px
- **2xl:** 1536px

---

## Animation Tokens

### Timing Functions
- **linear:** Linear interpolation
- **easeIn:** cubic-bezier(0.4, 0, 1, 1)
- **easeOut:** cubic-bezier(0, 0, 0.2, 1)
- **easeInOut:** cubic-bezier(0.4, 0, 0.2, 1)
- **cardFlip:** cubic-bezier(0.4, 0.0, 0.2, 1)
- **bounce:** cubic-bezier(0.34, 1.56, 0.64, 1)
- **smooth:** cubic-bezier(0.25, 0.46, 0.45, 0.94)

### Duration Scale
- **instant:** 50ms
- **fast:** 200ms
- **DEFAULT:** 300ms
- **slow:** 500ms
- **slower:** 700ms
- **slowest:** 1000ms

### Transition Presets
- **buttonHover:** all 200ms easeOut
- **cardElevation:** transform, box-shadow 300ms easeInOut
- **cardFlip:** transform 600ms cardFlip
- **fadeIn:** opacity 300ms easeOut

---

## Shadow Tokens

### Elevation Levels
- **sm:** 0 1px 2px rgba(0,0,0,0.05)
- **DEFAULT:** 0 1px 3px rgba(0,0,0,0.1)
- **md:** 0 4px 6px rgba(0,0,0,0.1)
- **lg:** 0 10px 15px rgba(0,0,0,0.1)
- **xl:** 0 20px 25px rgba(0,0,0,0.1)
- **2xl:** 0 25px 50px rgba(0,0,0,0.25)

### Card Shadows
- **default:** 0 10px 40px rgba(0,0,0,0.1)
- **hover:** 0 20px 60px rgba(0,0,0,0.15)
- **active:** 0 5px 20px rgba(0,0,0,0.08)

---

## Border Tokens

### Border Widths
- **DEFAULT:** 1px
- **2:** 2px
- **4:** 4px
- **8:** 8px

### Border Radius
- **none:** 0
- **sm:** 0.125rem (2px)
- **DEFAULT:** 0.25rem (4px)
- **md:** 0.375rem (6px)
- **lg:** 0.5rem (8px)
- **xl:** 0.75rem (12px)
- **2xl:** 1rem (16px)
- **3xl:** 1.5rem (24px)
- **full:** 9999px (circles)

### Card Border Radius
1.5rem (24px) - premium rounded corners

---

## Breakpoint Tokens

### Responsive Scale (Mobile-First)
- **sm:** 640px (small tablets)
- **md:** 768px (tablets)
- **lg:** 1024px (desktops)
- **xl:** 1280px (large desktops)
- **2xl:** 1536px (ultra-wide)

### Mobile Optimization
70% of users are mobile - mobile-first approach mandatory

---

## Z-Index Tokens

### Layering System
- **base:** 0
- **dropdown:** 1000
- **sticky:** 1020
- **fixed:** 1030
- **modalBackdrop:** 1040
- **modal:** 1050
- **popover:** 1060
- **tooltip:** 1070

---

## Card System Integration

### Card Animation Tokens
Complete specifications in card-system.md

### Key References
- **Easing curves** from animation tokens
- **Shadow system** from shadow tokens
- **Border radius** from border tokens
- **Color gradients** from foundation colors

---

## Token Usage Principles

### Single Source of Truth
Never use arbitrary values in components - always reference token system

### Token Hierarchy
1. Use semantic tokens (e.g., `primary`, `secondary`)
2. Fall back to scale tokens (e.g., `coral-500`)
3. Never hardcode values

### Token Composition
Complex patterns combine multiple tokens:
```
Card = borderRadius.xl + shadow.cardDefault + color.white
```

---

## Implementation Guidelines

### Accessing Tokens
Import from centralized location:
```typescript
import { tokens } from '@/lib/design-tokens';
```

### Tailwind Integration
Tokens extend Tailwind configuration in `tailwind.config.ts`

### CSS Variables
Critical tokens available as CSS custom properties for runtime flexibility

---

## Maintenance Standards

### Adding New Tokens
1. Identify design pattern needing token
2. Add to appropriate category in design-tokens.ts
3. Document in this specification
4. Update semantic version
5. Propagate to Tailwind config if needed

### Deprecating Tokens
1. Mark as deprecated in code comments
2. Document migration path
3. Update affected components
4. Remove in next major version

### Token Evolution
Tokens evolve with design system - version all changes

---

## Quality Requirements

### Consistency
All tokens follow naming conventions and scaling patterns

### Accessibility
Color tokens meet WCAG AAA contrast requirements

### Performance
Token system adds zero runtime overhead

### Type Safety
Complete TypeScript definitions for all tokens

---

## Related Documentation

- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) - Complete design reference
- [foundations.md](foundations.md) - 12 foundation specifications
- [card-system.md](card-system.md) - Card animation system
- [brand-guidelines.md](brand-guidelines.md) - Brand application

---

## Version History

### 1.0.0 (2024-12-03)
- Initial token system documentation
- Complete token category specifications
- Usage principles established
- Integration guidelines documented
