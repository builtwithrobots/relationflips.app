# RelationFlips Animation Standards

**Version:** 1.0.0  
**Last Updated:** 2024-12-03  
**Status:** Active

---

## Purpose

Complete specification of RelationFlips' motion design language—the animation principles and standards that create our premium, emotionally intelligent user experience. All animations must meet 60fps performance standard.

---

## Animation Philosophy

### Motion as Emotional Intelligence

**Core Principle:** Animation is not decoration—it's psychological feedback that creates trust, reduces anxiety, and reinforces brand personality.

### Design Goals
- **Build Trust:** Predictable, smooth motion creates reliability
- **Reduce Anxiety:** Clear transitions prevent disorientation
- **Communicate State:** Motion shows what's happening and why
- **Delight Users:** Premium feel differentiates brand
- **Respect Vulnerability:** Gentle animations support emotional safety

---

## Performance Requirements

### 60fps Standard

**Mandatory Targets:**
- All animations run at 60fps (16.67ms per frame)
- No dropped frames during critical interactions
- Smooth performance on 3-year-old mobile devices
- Graceful degradation on slower devices

### GPU Acceleration

**Hardware Acceleration Strategy:**
- Use `transform` and `opacity` properties only when possible
- Apply `will-change` to animated elements
- Remove `will-change` after animation completes
- Avoid animating layout properties (width, height, top, left)

### Performance Testing
- Test on iPhone 12 (baseline iOS device)
- Test on Samsung Galaxy S21 (baseline Android)
- Monitor frame rate in Chrome DevTools
- Use React DevTools Profiler for component performance

---

## Easing Curves

### Premium Easing Library

**Standard Easings:**
- **linear:** No easing (rare use)
- **easeIn:** cubic-bezier(0.4, 0, 1, 1) - Accelerate into motion
- **easeOut:** cubic-bezier(0, 0, 0.2, 1) - Decelerate out of motion
- **easeInOut:** cubic-bezier(0.4, 0, 0.2, 1) - Smooth acceleration and deceleration

**Custom Brand Easings:**
- **outExpo:** [0.16, 1, 0.3, 1] - Elegant deceleration (card entry)
- **outQuart:** [0.25, 1, 0.5, 1] - Smooth deceleration (card exit)
- **outCubic:** [0.33, 1, 0.68, 1] - Buttery smooth (pile settlement)
- **flip:** [0.23, 1, 0.32, 1] - Card flip motion
- **bounce:** cubic-bezier(0.34, 1.56, 0.64, 1) - Playful bounce
- **smooth:** cubic-bezier(0.25, 0.46, 0.45, 0.94) - General transitions

### Easing Selection Guide

**Use outExpo when:**
- Objects enter from offscreen
- Dramatic, elegant motion needed
- Card entry animations

**Use outQuart when:**
- Objects exit naturally
- Smooth, professional transitions
- Card exit animations

**Use outCubic when:**
- Settling into final position
- Stacking animations
- Subtle movements

**Use bounce when:**
- Playful interactions
- Success feedback
- Attention-grabbing moments

---

## Duration Scale

### Standard Durations

**Instant (50ms):**
- Immediate feedback
- Hover state changes
- Rarely used

**Fast (200ms):**
- Button hover effects
- Quick transitions
- UI state changes

**Default (300ms):**
- Standard transitions
- Modal open/close
- Panel slides

**Slow (500ms):**
- Card flips
- Deliberate movements
- Important state changes

**Slower (700ms):**
- Card flip animations
- Complex transitions
- Multi-stage animations

**Slowest (1000ms+):**
- Page transitions
- Cinematic moments
- Hero animations

### Duration Guidelines

**Mobile Optimization:**
- Reduce durations by 20% on mobile for responsiveness
- Maximum 700ms for critical path interactions
- Quick feedback (<100ms) for touch interactions

**Context Matters:**
- Frequent interactions = faster animations
- Rare, important interactions = slower animations
- Loading states = indeterminate or >1s

---

## Spring Physics

### Framer Motion Spring Configurations

**Bouncy Spring:**
```
type: "spring"
stiffness: 300
damping: 20
mass: 0.8
```
**Use:** Playful interactions, success feedback

**Smooth Spring:**
```
type: "spring"
stiffness: 100
damping: 15
mass: 1
```
**Use:** Card interactions, general motion

**Snappy Spring:**
```
type: "spring"
stiffness: 400
damping: 25
mass: 0.5
```
**Use:** Quick responses, UI feedback

**Elastic Spring:**
```
type: "spring"
stiffness: 200
damping: 10
mass: 1.2
```
**Use:** Dramatic emphasis, attention

**Gentle Spring:**
```
type: "spring"
stiffness: 50
damping: 20
mass: 1
```
**Use:** Subtle movements, background

### When to Use Springs

**Springs work best for:**
- Interactive elements (buttons, cards)
- User-triggered animations
- Natural, organic motion
- Interruption-tolerant animations

**Avoid springs for:**
- Loading indicators
- Looping animations
- Precisely timed sequences
- Multi-stage choreography

---

## Animation Patterns

### Card System Animations

**Entry Animation:**
- **Duration:** 1.4 seconds
- **Distance:** -120px from top
- **Easing:** outExpo
- **Settle Delay:** 0.1 seconds
- **Purpose:** Elegant card arrival

**Exit Animation:**
- **Duration:** 0.6 seconds
- **Distance:** 12px downward
- **Scale:** 0.92 (slight shrink)
- **Easing:** outQuart
- **Delay Before Next:** 0.15 seconds
- **Purpose:** Subtle depth perception

**Flip Animation:**
- **Duration:** 0.7 seconds
- **Transform:** rotateY(180deg)
- **Easing:** flip curve
- **Purpose:** Card reveal

**Pile Settlement:**
- **Duration:** 0.4 seconds
- **Easing:** outCubic
- **Stagger:** 0.02 seconds per card
- **Purpose:** Natural stacking

### Button Interactions

**Hover State:**
```
Scale: 1.02
Duration: 200ms
Easing: easeOut
```

**Active State:**
```
Scale: 0.98
Duration: 100ms
Easing: easeOut
```

**Loading State:**
```
Opacity pulse: 1 → 0.5 → 1
Duration: 1.5s
Loop: infinite
```

### Modal Animations

**Open:**
```
Backdrop: opacity 0 → 1 (200ms)
Modal: scale 0.95 → 1, opacity 0 → 1 (300ms)
Easing: easeOut
Stagger: 50ms between backdrop and modal
```

**Close:**
```
Modal: scale 1 → 0.95, opacity 1 → 0 (200ms)
Backdrop: opacity 1 → 0 (250ms)
Easing: easeIn
```

### Page Transitions

**Navigation:**
```
Exit: opacity 1 → 0, translateY 0 → -20px (200ms)
Enter: opacity 0 → 1, translateY 20px → 0 (300ms)
Delay: 100ms between exit and enter
```

### Loading States

**Shimmer Effect:**
```
Gradient animation across element
Duration: 2 seconds
Loop: infinite
Easing: linear
```

**Pulse:**
```
Opacity: 1 → 0.5 → 1
Duration: 2 seconds
Loop: infinite
Easing: cubic-bezier(0.4, 0, 0.6, 1)
```

**Spinner:**
```
Rotation: 0deg → 360deg
Duration: 1 second
Loop: infinite
Easing: linear
```

---

## Micro-Interactions

### Hover Effects

**Links:**
```
Color change: 200ms easeOut
Underline slide: 300ms easeOut
```

**Cards:**
```
Elevation increase: 300ms easeOut
Subtle scale: 1 → 1.02 (200ms)
```

**Icons:**
```
Color shift: 200ms easeOut
Rotation for interactive icons: 300ms smooth spring
```

### Focus States

**Keyboard Navigation:**
```
Outline appearance: 150ms easeOut
Ring animation: scale 0.95 → 1 (200ms)
Clear, high-contrast indicator
```

### Success Feedback

**Form Submission:**
```
Button: scale 1 → 1.1 → 1 (bouncy spring)
Checkmark: scale 0 → 1.2 → 1 (elastic spring)
Color change: 300ms easeOut
```

### Error Feedback

**Shake Animation:**
```
translateX: 0 → -10px → 10px → 0
Duration: 400ms
Easing: easeOut
Haptic feedback (mobile)
```

---

## Accessibility Considerations

### Reduced Motion Support

**Respect User Preferences:**
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Alternative Approaches:**
- Instant state changes instead of animations
- Cross-fade instead of complex motion
- Maintain functionality without animation

### Motion Sickness Prevention

**Avoid:**
- Parallax effects with high depth
- Rapid, large-scale movements
- Spinning or rotating page elements
- Zooming animations

**Safe Patterns:**
- Fade transitions
- Subtle slides (<100px)
- Opacity changes
- Small-scale transforms

---

## Implementation Guidelines

### Framer Motion Best Practices

**Component Structure:**
```tsx
import { motion } from 'framer-motion';

const Component = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3, ease: [0, 0, 0.2, 1] }}
  >
    Content
  </motion.div>
);
```

**Reusable Variants:**
```tsx
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

<motion.div variants={fadeInUp} />
```

**Performance Optimization:**
```tsx
// Add layout prop for shared element transitions
<motion.div layout />

// Use layoutId for element morphing
<motion.div layoutId="unique-id" />

// Optimize with will-change
<motion.div style={{ willChange: 'transform' }} />
```

### CSS Animation Alternatives

**When to Use CSS:**
- Simple hover effects
- Looping animations
- No JavaScript dependency needed
- Maximum performance required

**CSS Best Practices:**
```css
/* Use transform and opacity only */
.element {
  transition: transform 300ms ease-out, opacity 300ms ease-out;
}

/* GPU acceleration */
.element {
  transform: translateZ(0);
  will-change: transform;
}

/* Remove will-change after animation */
.element:hover {
  will-change: auto;
}
```

---

## Testing Standards

### Animation Quality Checklist

**Visual:**
- [ ] Smooth at 60fps
- [ ] No jank or stuttering
- [ ] Appropriate easing applied
- [ ] Duration feels natural
- [ ] Works across devices

**Performance:**
- [ ] GPU accelerated
- [ ] No layout thrashing
- [ ] Minimal repaints
- [ ] Battery-efficient on mobile
- [ ] Respects reduced motion

**Accessibility:**
- [ ] Functions without animation
- [ ] Clear focus indicators
- [ ] Screen reader compatible
- [ ] Keyboard navigable
- [ ] Motion sickness safe

---

## Animation Governance

### Review Requirements

**Before Deployment:**
- CDO approval for new animation patterns
- Motion Designer review for complex sequences
- Performance testing on target devices
- Accessibility audit completed

### Documentation Updates

**When Adding New Animations:**
1. Document timing and easing
2. Specify use cases
3. Note performance considerations
4. Update this specification
5. Add to design token system

---

## Related Documentation

- [card-system.md](card-system.md) - Card animation specifications
- [design-tokens.md](design-tokens.md) - Animation token system
- [mobile-optimization.md](mobile-optimization.md) - Mobile performance
- [brand-guidelines.md](brand-guidelines.md) - Motion as brand expression

---

## Version History

### 1.0.0 (2024-12-03)
- Initial animation standards documentation
- 60fps performance requirements
- Complete easing curve library
- Animation pattern specifications
- Accessibility guidelines
