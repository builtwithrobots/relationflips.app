# Brand Default Animation Settings

## Single Source of Truth

All card animation settings across the RelationFlips app use **`ANIMATION_CONFIG`** as the single source of truth.

**File:** `components/universal-flip-card/config/animations.ts`

## How It Works

### 1. Centralized Configuration

The `ANIMATION_CONFIG` object contains all brand default animation values:

```typescript
export const ANIMATION_CONFIG = {
  entry: { duration: 1.4, distance: -180, ... },
  exit: { duration: 0.6, distance: 12, ... },
  flip: { duration: 0.7, ... },
  pile: { duration: 0.4, stagger: 0.02, randomness: { skewY: 2.5 } },
  discardPile: {
    maxVisible: 20,   // Max cards visible in pile
    spacing: 3,       // Pixel spacing between cards
    yOffset: 20,      // Y offset for pile positioning
    initialSize: 0    // Pre-populate pile with N cards
  },
  rest: 2500  // Time showing question before auto-flip
};
```

### 2. Components Use These Defaults

All components automatically use these brand defaults:

**Components:**
- `UniversalFlipCard` - Uses flip, entry animation settings
- `DiscardPile` - Uses exit, pile, discardPile settings
- `useCardAnimation` hook - Uses all settings

**Pages:**
- `/waitlist` hero section - Uses all brand defaults
- `/flip-session` - Uses all brand defaults
- `/admin/decktesting` - Loads and can export brand defaults

### 3. Testing Brand Defaults

**Deck Testing Page:** `/admin/decktesting`

1. Opens with current brand defaults loaded from `ANIMATION_CONFIG`
2. Adjust sliders to test new values
3. Click "Reset to Defaults" to restore `ANIMATION_CONFIG` values
4. Click "Download Settings" to export your adjusted settings

### 4. Updating Brand Defaults

To change the brand defaults site-wide:

1. Test your desired settings in `/admin/decktesting`
2. Download the settings JSON
3. Update values in `components/universal-flip-card/config/animations.ts`
4. Commit the changes

**All pages will automatically use the new defaults** - no other changes needed!

## Where Brand Defaults Are Used

### ✅ Automatically Uses Brand Defaults

These components/pages automatically pull from `ANIMATION_CONFIG`:

- **Landing Page Hero** (`/waitlist`)
  - CardFlipDemo component
  - No overrides specified

- **Flip Sessions** (`/flip-session`)
  - UniversalFlipCard component
  - DiscardPile component
  - useCardAnimation hook

- **Deck Testing** (`/admin/decktesting`)
  - Loads initial state from ANIMATION_CONFIG
  - Reset button restores ANIMATION_CONFIG values

### 🔧 Can Override Brand Defaults

Some components allow overrides for special use cases:

```typescript
// Example: Custom animation for a specific feature
<UniversalFlipCard
  {...props}
  animationOverrides={{
    flip: { duration: 1.2 },  // Slower flip for this feature
    exit: { duration: 0.4 }   // Faster exit
  }}
/>
```

## Settings Breakdown

### Animation Timings

| Setting | Default | Purpose |
|---------|---------|---------|
| `entry.duration` | 1.4s | Card entrance animation |
| `exit.duration` | 0.6s | Card exit/discard animation |
| `flip.duration` | 0.7s | Card flip animation |
| `pile.duration` | 0.4s | Pile settlement animation |
| `rest` | 2500ms | Time before auto-flip/auto-next |

### Discard Pile Layout

| Setting | Default | Purpose |
|---------|---------|---------|
| `discardPile.maxVisible` | 20 | Max cards visible (performance) |
| `discardPile.spacing` | 3px | Gap between stacked cards |
| `discardPile.yOffset` | 20px | Vertical offset from top |
| `discardPile.initialSize` | 0 | Pre-populate pile (usually 0) |

### Visual Effects

| Setting | Default | Purpose |
|---------|---------|---------|
| `entry.distance` | -180px | Start position above viewport |
| `exit.distance` | 12px | Drop distance to pile |
| `pile.randomness.skewY` | ±2.5° | Casual shuffle look |
| `pile.stagger` | 0.02s | Stagger between cards |

## Development Workflow

### Testing New Animations

1. Go to `/admin/decktesting`
2. Adjust sliders to find perfect values
3. Test across different vibes (chill, bold, wild)
4. Test on mobile and desktop views
5. Download settings when satisfied

### Applying New Defaults

1. Open `components/universal-flip-card/config/animations.ts`
2. Update values in `ANIMATION_CONFIG`
3. Version bump the file (update version comment)
4. Commit with clear message about what changed

```typescript
// Example commit message:
// "Update brand defaults: Slower entry (1.4s → 1.6s) for more elegance"
```

### Verifying Changes

After updating `ANIMATION_CONFIG`:

1. Check `/waitlist` - Hero animation should update
2. Check `/flip-session` - Session cards should update
3. Check `/admin/decktesting` - Should load with new defaults
4. Test on mobile and desktop

## Important Notes

⚠️ **Never hardcode animation values in components**
- Always use `ANIMATION_CONFIG` defaults
- Only override when absolutely necessary for a specific feature

✅ **Brand consistency**
- All card animations should feel the same across the app
- Only deviate from defaults for intentional UX differentiation

🎯 **Performance**
- `discardPile.maxVisible` prevents rendering too many cards
- Keep this at 20 for optimal performance

## Questions?

- **Q: Where do I change the brand defaults?**
  - A: `components/universal-flip-card/config/animations.ts`

- **Q: How do I test before committing?**
  - A: Use `/admin/decktesting` to preview changes

- **Q: Will my changes affect existing flip sessions?**
  - A: Yes - all components use the same defaults unless overridden

- **Q: Can I have different animations for different pages?**
  - A: Yes, use `animationOverrides` prop, but prefer consistent brand defaults

---

**Last Updated:** 2026-01-26
**Version:** 1.0.0
