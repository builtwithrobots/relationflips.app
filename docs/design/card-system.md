# RelationFlips Universal Card System

**Version:** 1.0.0  
**Last Updated:** 2024-12-03  
**Status:** Active

---

## Purpose

Specification for RelationFlips' universal flip card animation system—our creative moat. Single source of truth for consistent card behavior across hero, session app, marketing pages, and FAQ sections.

---

## System Architecture

### Core Philosophy
One animation system, infinite contexts. All card animations derive from centralized specifications to ensure brand consistency and premium feel.

### Implementation Location
`lib/card-system.ts` - Complete card system
`lib/design-tokens.ts` - Integrated token reference

### Component Structure
```
/components/cards/
  FlipCard.tsx          - Base component (all contexts)
  DiscardPile.tsx       - Pile visualization
  /variants/
    HeroCard.tsx        - Auto-play demonstration
    SessionCard.tsx     - User-controlled interaction
```

---

## Animation Specifications

### Easing Curves
- **outExpo:** [0.16, 1, 0.3, 1] - Elegant deceleration
- **outQuart:** [0.25, 1, 0.5, 1] - Smooth deceleration
- **outCubic:** [0.33, 1, 0.68, 1] - Buttery smooth
- **flip:** [0.23, 1, 0.32, 1] - Card flip motion

### Entry Animation
- **Duration:** 1.4 seconds
- **Distance:** -120 pixels (from top)
- **Easing:** outExpo
- **Settle Delay:** 0.1 seconds

### Exit Animation
- **Duration:** 0.6 seconds
- **Distance:** 12 pixels (downward)
- **Scale:** 0.92 (slight shrink)
- **Easing:** outQuart
- **Delay Before Next:** 0.15 seconds

### Flip Animation
- **Duration:** 0.7 seconds
- **Easing:** flip curve
- **Transform:** 180-degree Y-axis rotation

### Pile Settlement
- **Duration:** 0.4 seconds
- **Easing:** outCubic
- **Stagger:** 0.02 seconds per card

### Rest Duration
2.5 seconds between card transitions

---

## Visual Specifications

### Card Dimensions
- **Border Radius:** 1.5rem (24px)
- **Perspective:** 1000px (container)
- **Preserve 3D:** Applied to card elements
- **Backface Hidden:** Both card faces

### Shadow System
- **Default:** 0 10px 40px rgba(0,0,0,0.1)
- **Hover:** 0 20px 60px rgba(0,0,0,0.15)
- **Active:** 0 5px 20px rgba(0,0,0,0.08)

### Color System
- **Face Background:** White (#ffffff)
- **Back Background:** Coral gradient
- **Text Primary:** Gray-800 (#1f2937)
- **Text Secondary:** Gray-600 (#4b5563)

---

## Performance Optimizations

### GPU Acceleration
- `will-change: transform` on animated elements
- Remove after animation completion
- Hardware acceleration for 3D transforms

### Mobile Optimization
- Touch-friendly gesture support
- Reduced motion support via prefers-reduced-motion
- 60fps target on all devices

### Loading Strategy
- Eager load first card
- Lazy load subsequent cards
- Preload next card during interaction

---

## Behavior Variants

### Hero Variant
- **Auto-play:** Enabled
- **Loop:** Infinite
- **User Control:** Disabled
- **Purpose:** Demonstration and engagement

### Session Variant
- **Auto-play:** Disabled
- **User Triggered:** Tap/click flip
- **State Persistence:** Maintains flip state
- **Purpose:** Interactive question display

### Marketing Variant
- **Auto-play:** Optional
- **Hover Effects:** Enhanced
- **Call-to-Action:** Integrated
- **Purpose:** Feature highlights

---

## Accessibility

### Keyboard Navigation
- Tab to focus card
- Enter/Space to flip
- Arrow keys for multi-card navigation

### Screen Reader Support
- ARIA labels for card state
- Announce content on flip
- Focus management on state change

### Motion Preferences
- Respect prefers-reduced-motion
- Instant flip for reduced motion users
- Maintain functionality without animation

---

## Technical Requirements

### Dependencies
- Framer Motion (animation library)
- TypeScript (strict mode)
- React 19

### Browser Support
- Modern browsers (last 2 versions)
- Mobile Safari (iOS 14+)
- Chrome Android (last 2 versions)

### Type Safety
Complete TypeScript types in `app/(features)/flip-session/types.ts`

---

## Integration Guidelines

### Adding Card to New Context
1. Import base FlipCard component
2. Define context-specific behavior
3. Apply card system specifications
4. Test across device sizes

### Customizing Animation
Edit `lib/card-system.ts` CARD_ANIMATIONS object - changes propagate everywhere

### Creating New Variant
1. Create file in `/components/cards/variants/`
2. Import and extend FlipCard
3. Override specific behaviors only
4. Document variant purpose

---

## Quality Standards

### Animation Requirements
- 60fps smooth performance
- No jank on mobile devices
- Buttery smooth flip motion
- Subtle depth perception

### Brand Consistency
- Matches design system colors
- Uses foundation gradients appropriately
- Maintains typography standards
- Follows spacing system

### Testing Checklist
- [ ] Smooth on iPhone (Safari)
- [ ] Smooth on Android (Chrome)
- [ ] Desktop hover states
- [ ] Keyboard navigation
- [ ] Screen reader compatibility
- [ ] Reduced motion support

---

## Related Documentation

- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) - Complete design reference
- [design-tokens.md](design-tokens.md) - Token system
- [animation-standards.md](animation-standards.md) - Motion design language

---

## Version History

### 1.0.0 (2024-12-03)
- Initial card system documentation
- Complete animation specifications
- Variant definitions
- Performance and accessibility standards
