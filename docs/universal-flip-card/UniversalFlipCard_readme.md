# UniversalFlipCard System

**Version:** 1.0.0  
**Created:** 2024-12-05  
**RelationFlips™ - Reusable Card Component System**

## 🎯 Overview

The UniversalFlipCard system is a comprehensive, reusable card component architecture designed for RelationFlips. It provides consistent animations, brand styling, and flexibility across all features while maintaining a single source of truth for card behavior.

---

## 📦 What's Included

### Components
- **UniversalFlipCard** - Main card component with flip animations
- **DiscardPile** - Animated card stacking system

### Configuration
- **animations.ts** - Centralized timing values
- **foundations.ts** - 12 relationship foundation colors
- **gestures.ts** - Swipe and tap detection thresholds

### Hooks
- **useCardAnimation** - Animation state management
- **useReducedMotion** - Accessibility support

### Testing
- **/admin/decktesting** - Live testing environment

---

## 🚀 Quick Start

### Basic Usage

```typescript
import { UniversalFlipCard } from '@/components/universal-flip-card';

<UniversalFlipCard
  question="What makes you feel valued?"
  foundation="Respect"
  vibe="chill"
  onFlip={() => console.log('Card flipped!')}
/>
```

### With Navigation

```typescript
<UniversalFlipCard
  question={currentCard.question}
  foundation={currentCard.foundation}
  vibe={currentCard.vibe}
  showNavigation={true}
  canNavigateNext={true}
  canNavigatePrev={true}
  onNext={loadNextCard}
  onPrev={loadPrevCard}
/>
```

### With Discard Pile

```typescript
import { UniversalFlipCard, DiscardPile } from '@/components/universal-flip-card';

<div className="relative" style={{ aspectRatio: '5/7' }}>
  <UniversalFlipCard {...cardProps} />
  <DiscardPile discardPile={usedCards} />
</div>
```

---

## 🎨 Props Reference

### UniversalCardProps

```typescript
interface UniversalCardProps {
  // Required
  question: string;              // Question text to display
  foundation: string;            // One of 12 foundations
  vibe: 'chill' | 'bold' | 'wild';  // Intensity level
  
  // Animation
  cardRotation?: number;         // 0 (front) or 180 (back)
  animationState?: CardAnimationState;  // 'entering' | 'showing' | 'exiting'
  
  // Navigation
  showNavigation?: boolean;      // Show prev/next arrows
  canNavigateNext?: boolean;     // Enable next button
  canNavigatePrev?: boolean;     // Enable prev button
  
  // Callbacks
  onFlip?: () => void;          // Fired when card flips
  onNext?: () => void;          // Fired when next clicked
  onPrev?: () => void;          // Fired when prev clicked
  onDiscard?: () => void;       // Fired when card discarded
  
  // Customization
  className?: string;            // Additional CSS classes
  animationOverrides?: AnimationOverrides;  // Custom timing
}
```

---

## 🔧 Testing Environment

### Access
Visit: `www.relationflips.app/admin/decktesting`

### Features
- **Live Preview** - See changes in real-time
- **Animation Controls** - Adjust flip, discard, entry speeds
- **Vibe Switching** - Test all three vibe levels
- **Mobile/Desktop Toggle** - Test responsive behavior
- **Side-by-Side Comparison** - Compare current vs default
- **Export Settings** - Copy values to config

### Workflow
1. Visit testing page
2. Adjust sliders to find perfect timing
3. Test on real mobile device
4. Export settings when satisfied
5. Update `config/animations.ts`
6. Deploy to production

---

## ⚙️ Configuration

### Adjusting Animation Timing

Edit `config/animations.ts`:

```typescript
export const ANIMATION_CONFIG = {
  entry: {
    duration: 1.4,      // Card entrance speed
    distance: -120,     // Starting height
  },
  exit: {
    duration: 0.6,      // Discard speed
    distance: 12,       // Drop distance
    scale: 0.92,        // Shrink amount
  },
  flip: {
    duration: 0.7,      // Flip speed
  },
  pile: {
    duration: 0.4,      // Pile settle speed
  },
  rest: 2500  // Auto-play delay (ms)
};
```

### Adding New Foundation Colors

Edit `config/foundations.ts`:

```typescript
export const foundationColors: Record<string, string> = {
  'Trust': '#059669',
  'NewFoundation': '#your-color',
  // ... other foundations
};
```

---

## 📱 Usage Examples

### Hero Demo (Auto-Play)

```typescript
import { useCardAnimation } from '@/components/universal-flip-card/hooks';

const {
  currentCard,
  cardRotation,
  animationState,
  discardPile
} = useCardAnimation({
  cards: demoCards,
  autoPlay: true
});

<UniversalFlipCard
  question={currentCard.question}
  foundation={currentCard.foundation}
  vibe={currentCard.vibe}
  cardRotation={cardRotation}
  animationState={animationState}
/>
<DiscardPile discardPile={discardPile} />
```

### Standard Session (Manual Control)

```typescript
const [currentCard, setCurrentCard] = useState<Card>(null);
const [isFlipped, setIsFlipped] = useState(false);

<UniversalFlipCard
  question={currentCard.question}
  foundation={currentCard.foundation}
  vibe={selectedVibe}
  showNavigation={true}
  canNavigateNext={hasNextCard}
  canNavigatePrev={hasPrevCard}
  onFlip={() => setIsFlipped(!isFlipped)}
  onNext={loadNextCard}
  onPrev={loadPrevCard}
/>

{isFlipped && (
  <div className="mt-6">
    <WhyItMatters text={currentCard.whyItMatters} />
    <BookRecommendations book={currentCard.bookRecommendation} />
  </div>
)}
```

### Plus Session (with STT)

```typescript
<div className="flex flex-col">
  <UniversalFlipCard
    question={currentCard.question}
    foundation={currentCard.foundation}
    vibe={selectedVibe}
    onDiscard={handleDiscard}
  />
  
  <STTInput 
    onResponse={handleVoiceResponse}
    participants={participants}
  />
  
  {showInsights && (
    <AIInsights responses={responses} />
  )}
</div>
```

---

## 🎯 Design System

### 12 Relationship Foundations

| Foundation | Color | Hex |
|-----------|-------|-----|
| Trust | Emerald | `#059669` |
| Safety | Deep Blue | `#1e3a8a` |
| Boundaries | Purple | `#7c3aed` |
| Communication | Coral | `#ff6f61` |
| Respect | Red | `#dc2626` |
| Intimacy | Pink | `#ec4899` |
| Playfulness | Rose | `#e11d48` |
| Humor | Lime | `#84cc16` |
| Vision | Indigo | `#6366f1` |
| Honesty | Yellow | `#eab308` |
| Emotional Intelligence | Cyan | `#0891b2` |
| Integrity | Teal | `#0f766e` |

### Vibe Levels
- **chill** - Comfortable, safe questions
- **bold** - Deeper, more vulnerable questions
- **wild** - Intense, adventurous questions

---

## ♿ Accessibility

The UniversalFlipCard system respects `prefers-reduced-motion`:

```typescript
import { useReducedMotion } from '@/components/universal-flip-card/hooks';

const prefersReducedMotion = useReducedMotion();
// Animations automatically reduced if user preference detected
```

---

## 🔄 Migration Guide

### From Hero DemoCard

**Before:**
```typescript
import { DemoCard } from '@/components/hero/shared/DemoCard';

<DemoCard 
  card={card}
  cardRotation={rotation}
  animationState={state}
/>
```

**After:**
```typescript
import { UniversalFlipCard } from '@/components/universal-flip-card';

<UniversalFlipCard
  question={card.question}
  foundation={card.foundation}
  vibe={card.vibe}
  cardRotation={rotation}
  animationState={state}
/>
```

### From Session FlipCard

**Before:**
```typescript
import { FlipCard } from '@/app/(features)/flip-session/components/session/FlipCard';

<FlipCard
  card={displayCard}
  onNext={handleNext}
  canNavigateNext={true}
/>
```

**After:**
```typescript
import { UniversalFlipCard } from '@/components/universal-flip-card';

<UniversalFlipCard
  question={displayCard.question}
  foundation={displayCard.foundation}
  vibe={displayCard.vibe}
  showNavigation={true}
  canNavigateNext={true}
  onNext={handleNext}
/>
```

---

## 🐛 Troubleshooting

### Card Not Animating
- Check `animationState` is being updated
- Verify `cardRotation` changes between 0 and 180
- Ensure Framer Motion is installed

### Colors Not Showing
- Verify foundation name matches exactly (case-sensitive)
- Check `config/foundations.ts` for available foundations

### Performance Issues
- Reduce `maxVisible` prop on DiscardPile (default: 5)
- Enable reduced motion for testing
- Check for unnecessary re-renders

---

## 📝 Version History

### 1.0.0 (2024-12-05)
- Initial release
- UniversalFlipCard component
- DiscardPile component
- Animation configuration system
- Foundation colors (12 foundations)
- Testing environment
- Accessibility support

---

## 🤝 Contributing

### When Adding Features
1. Test in `/admin/decktesting` first
2. Maintain backward compatibility
3. Update this README
4. Follow existing patterns

### When Adjusting Animations
1. Use testing environment
2. Test on real mobile devices
3. Lock in final values in config
4. Document changes

---

## 📞 Support

For questions or issues with UniversalFlipCard:
1. Check testing environment at `/admin/decktesting`
2. Review this README
3. Check config files for current values

---

**Built with ❤️ for RelationFlips™**
