# RelationFlips Component Library

**Version:** 1.0.0  
**Last Updated:** 2024-12-03  
**Status:** Active

---

## Purpose

Complete catalog of RelationFlips' reusable component library. Reference documentation for all UI components, their variants, props, and usage patterns.

---

## Component Architecture

### Design Philosophy

**Atomic Design Approach:**
- **Atoms:** Basic building blocks (Button, Input, Icon)
- **Molecules:** Simple component groups (Card, Modal, Form Field)
- **Organisms:** Complex UI sections (Header, Sidebar, Card Stack)
- **Templates:** Page-level structures

**Composition Over Configuration:**
- Components compose naturally
- Minimal prop drilling
- Sensible defaults
- Easy customization

---

## Core Components

### Button

**Location:** `components/ui/Button.tsx`

**Import:**
```typescript
import { Button } from '@/components/ui/Button';
```

**Variants:**

**Primary (Coral)**
```tsx
<Button variant="primary">Start Session</Button>
```
- Coral background (#ff6f61)
- White text
- Primary actions
- Main CTAs

**Secondary (Peach)**
```tsx
<Button variant="secondary">Learn More</Button>
```
- Soft peach background
- Coral text
- Secondary actions
- Supportive CTAs

**Accent (Teal)**
```tsx
<Button variant="accent">Explore</Button>
```
- Deep teal background
- White text
- Special features
- Premium actions

**Outline**
```tsx
<Button variant="outline">Cancel</Button>
```
- Transparent background
- Coral border
- Subtle emphasis
- Cancel actions

**Ghost**
```tsx
<Button variant="ghost">Skip</Button>
```
- Transparent background
- Coral text on hover
- Minimal presence
- Tertiary actions

**VibeCheck™ Variants:**
```tsx
<Button variant="chill">Chill</Button>   // Calm teal
<Button variant="bold">Bold</Button>     // Warm coral
<Button variant="wild">Wild</Button>     // Vibrant gradient
```

**Sizes:**
```tsx
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>
<Button size="icon"><Heart /></Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'chill' | 'bold' | 'wild'
- `size`: 'sm' | 'default' | 'lg' | 'xl' | 'icon'
- `disabled`: boolean
- `onClick`: () => void
- `children`: ReactNode

---

### Modal

**Location:** `components/ui/Modal.tsx`

**Import:**
```typescript
import { Modal } from '@/components/ui/Modal';
```

**Variants:**

**Success Modal**
```tsx
<Modal
  open={isOpen}
  onClose={handleClose}
  variant="success"
  title="Session Complete!"
  description="Your insights are ready"
  primaryAction={{
    label: "View Insights",
    onClick: handleView
  }}
/>
```

**Warning Modal**
```tsx
<Modal
  open={isOpen}
  onClose={handleClose}
  variant="warning"
  title="Unsaved Changes"
  description="You have unsaved changes. Continue?"
  primaryAction={{
    label: "Save Changes",
    onClick: handleSave
  }}
  secondaryAction={{
    label: "Discard",
    onClick: handleDiscard
  }}
/>
```

**Info Modal**
```tsx
<Modal
  open={isOpen}
  onClose={handleClose}
  variant="info"
  title="About VibeCheck™"
  description="Adjust question intensity in real-time"
  showCloseButton={true}
/>
```

**Props:**
- `open`: boolean - Modal visibility
- `onClose`: () => void - Close handler
- `variant`: 'success' | 'warning' | 'info'
- `size`: 'sm' | 'md' | 'lg'
- `title`: string
- `description`: string
- `primaryAction`: { label, onClick, variant }
- `secondaryAction`: { label, onClick }
- `showCloseButton`: boolean

---

### Card Components

#### FlipCard (Base)

**Location:** `components/cards/FlipCard.tsx`

**Import:**
```typescript
import { FlipCard } from '@/components/cards/FlipCard';
```

**Usage:**
```tsx
<FlipCard
  question="What makes you feel most loved?"
  foundation="intimacy"
  isFlipped={isFlipped}
  onFlip={handleFlip}
/>
```

**Props:**
- `question`: string
- `foundation`: FoundationKey
- `isFlipped`: boolean
- `onFlip`: () => void
- `animationState`: 'entry' | 'rest' | 'flip' | 'exit'

#### SessionCard

**Location:** `components/cards/variants/SessionCard.tsx`

**Description:** User-controlled flip card for session interactions

**Usage:**
```tsx
<SessionCard
  question="How do you handle disagreements?"
  foundation="communication"
  onFlip={handleFlip}
/>
```

#### HeroCard

**Location:** `components/cards/variants/HeroCard.tsx`

**Description:** Auto-playing demo card for homepage

**Usage:**
```tsx
<HeroCard
  questions={demoQuestions}
  autoPlay={true}
  interval={2500}
/>
```

---

### DiscardPile

**Location:** `components/cards/DiscardPile.tsx`

**Import:**
```typescript
import { DiscardPile } from '@/components/cards/DiscardPile';
```

**Usage:**
```tsx
<DiscardPile
  cards={discardedCards}
  maxVisible={3}
/>
```

**Props:**
- `cards`: FlipCard[]
- `maxVisible`: number (default: 3)
- `stackOffset`: number (default: 4)

---

## Form Components

### Input

**Standard Input:**
```tsx
<input
  type="text"
  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg
             text-gray-800 placeholder:text-gray-400
             focus:border-coral-500 focus:ring-2 focus:ring-coral-100
             transition-colors"
  placeholder="Enter your name"
/>
```

### Textarea

**Multi-line Input:**
```tsx
<textarea
  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg
             text-gray-800 placeholder:text-gray-400
             focus:border-coral-500 focus:ring-2 focus:ring-coral-100
             transition-colors resize-vertical"
  rows={4}
  placeholder="Share your thoughts..."
/>
```

### Select

**Dropdown Selection:**
```tsx
<select
  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg
             text-gray-800
             focus:border-coral-500 focus:ring-2 focus:ring-coral-100
             transition-colors"
>
  <option value="">Select foundation</option>
  <option value="trust">Trust</option>
  <option value="communication">Communication</option>
</select>
```

---

## Container Components

### Card Container

**Standard Card:**
```tsx
<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
  {/* Card content */}
</div>
```

**Feature Card (Peach):**
```tsx
<div className="bg-peach-400 rounded-2xl p-6 shadow-lg">
  <h3 className="text-xl font-semibold text-coral-600">
    Feature Title
  </h3>
  <p className="text-gray-700 mt-2">
    Feature description
  </p>
</div>
```

**Foundation Card:**
```tsx
<div className="bg-gradient-to-br from-emerald-600 to-green-700 
                rounded-2xl p-6 text-white">
  <Shield className="h-8 w-8 mb-3" />
  <h3 className="text-xl font-semibold">Trust</h3>
  <p className="text-emerald-50">Build reliability and safety</p>
</div>
```

### Container

**Page Container:**
```tsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  {/* Page content */}
</div>
```

**Narrow Container:**
```tsx
<div className="max-w-4xl mx-auto px-4 sm:px-6">
  {/* Focused content */}
</div>
```

---

## Navigation Components

### Header

**Location:** `components/marketing/Header.tsx`

**Features:**
- Sticky on scroll
- Background blur on scroll
- Mobile hamburger menu
- Desktop navigation links
- Smooth transitions

### Mobile Sidebar

**Location:** `app/dashboard/components/mobile-sidebar.tsx`

**Features:**
- Slide-in drawer
- Overlay backdrop
- Touch-friendly navigation
- Active state indicators
- Smooth animations

---

## Icon System

### Icon Component

**Location:** `lib/icons.ts`

**Import:**
```typescript
import { 
  Heart, Shield, MessageCircle, 
  Sparkles, Telescope, Award 
} from '@/lib/icons';
```

**Usage:**
```tsx
<Heart className="w-6 h-6 text-coral-500" />
<Shield className="w-8 h-8 text-emerald-600" />
```

**Standard Sizes:**
- `w-4 h-4` (16px) - Small
- `w-5 h-5` (20px) - Default
- `w-6 h-6` (24px) - Medium
- `w-8 h-8` (32px) - Large
- `w-12 h-12` (48px) - XL

**Foundation Icons:**
- Shield (Trust)
- ShieldCheck (Safety)
- Compass (Integrity)
- MessageCircle (Communication)
- Eye (Honesty)
- HeartHandshake (Emotional Intelligence)
- Heart (Intimacy)
- Award (Respect)
- Target (Boundaries)
- Sparkles (Playfulness)
- Smile (Humor)
- Telescope (Vision)

---

## Animation Components

### Framer Motion Wrappers

**Fade In:**
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>
```

**Slide In:**
```tsx
<motion.div
  initial={{ x: -100, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 0.4, ease: [0, 0, 0.2, 1] }}
>
  Content
</motion.div>
```

**Scale In:**
```tsx
<motion.div
  initial={{ scale: 0.9, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>
```

---

## Utility Components

### Loading States

**Spinner:**
```tsx
<div className="animate-spin rounded-full h-8 w-8 border-2 
                border-coral-500 border-t-transparent" />
```

**Shimmer:**
```tsx
<div className="animate-shimmer bg-gradient-to-r 
                from-transparent via-coral-100 to-transparent" />
```

**Pulse:**
```tsx
<div className="animate-pulse-coral">
  Loading content...
</div>
```

### Empty States

**No Content:**
```tsx
<div className="text-center py-12">
  <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4
                  flex items-center justify-center">
    <FileText className="w-8 h-8 text-gray-400" />
  </div>
  <h3 className="text-lg font-medium text-gray-900 mb-1">
    No sessions yet
  </h3>
  <p className="text-gray-500 mb-4">
    Start your first conversation
  </p>
  <Button variant="primary">Start Session</Button>
</div>
```

---

## Component Patterns

### Loading Pattern

**Component with Loading State:**
```tsx
function Component() {
  const [isLoading, setIsLoading] = useState(true);
  
  if (isLoading) {
    return <div className="animate-pulse">Loading...</div>;
  }
  
  return <div>Content</div>;
}
```

### Error Pattern

**Component with Error State:**
```tsx
function Component() {
  const [error, setError] = useState<string | null>(null);
  
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">{error}</p>
      </div>
    );
  }
  
  return <div>Content</div>;
}
```

### Success Pattern

**Component with Success Feedback:**
```tsx
function Component() {
  const [success, setSuccess] = useState(false);
  
  return (
    <>
      <Button onClick={handleAction}>Save</Button>
      {success && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-green-600 flex items-center gap-2 mt-2"
        >
          <CheckCircle className="w-5 h-5" />
          Saved successfully
        </motion.div>
      )}
    </>
  );
}
```

---

## Responsive Patterns

### Mobile-First Layout

**Stack on Mobile, Grid on Desktop:**
```tsx
<div className="flex flex-col md:grid md:grid-cols-2 gap-6">
  <div>Column 1</div>
  <div>Column 2</div>
</div>
```

### Responsive Text

**Scale Text with Screen Size:**
```tsx
<h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">
  Heading
</h1>
```

### Responsive Spacing

**Increase Padding on Larger Screens:**
```tsx
<div className="p-4 md:p-6 lg:p-8">
  Content
</div>
```

---

## Accessibility Patterns

### Focus States

**Button with Focus:**
```tsx
<button className="px-4 py-2 bg-coral-600 text-white rounded-lg
                   focus:outline-none focus:ring-2 focus:ring-coral-500
                   focus:ring-offset-2">
  Click Me
</button>
```

### ARIA Labels

**Icon Button:**
```tsx
<button aria-label="Close modal">
  <X className="w-5 h-5" />
</button>
```

**Decorative Icon:**
```tsx
<Heart className="w-6 h-6" aria-hidden="true" />
```

### Screen Reader Text

**Visually Hidden:**
```tsx
<span className="sr-only">Loading...</span>
<div className="animate-spin" aria-hidden="true" />
```

---

## Component Development Guidelines

### Creating New Components

**File Structure:**
```
components/
  [category]/
    ComponentName.tsx       - Component implementation
    ComponentName.test.tsx  - Unit tests
    index.ts               - Exports
```

**Component Template:**
```tsx
// File: components/ui/NewComponent.tsx
// Created: YYYY-MM-DD
// Version: 1.0.0
// RelationFlips™ - [Purpose]

import { ComponentProps } from 'react';

interface NewComponentProps extends ComponentProps<'div'> {
  // Props
}

export function NewComponent({ ...props }: NewComponentProps) {
  return (
    <div {...props}>
      {/* Implementation */}
    </div>
  );
}
```

### Component Checklist

**Before Deploying:**
- [ ] TypeScript strict mode compliant
- [ ] Responsive design tested
- [ ] Accessibility audit passed
- [ ] Focus states implemented
- [ ] Loading states handled
- [ ] Error states handled
- [ ] Animation performance verified
- [ ] Mobile touch targets (44px min)
- [ ] Documentation updated

---

## Component Documentation Standards

### Props Documentation

**Required for Each Component:**
- Prop name and type
- Description of purpose
- Default value (if any)
- Required vs optional
- Usage examples

### Usage Examples

**Minimum Examples:**
- Basic usage
- Common variants
- Edge cases
- Accessibility considerations

---

## Component Versioning

### Semantic Versioning

**Version Format:** MAJOR.MINOR.PATCH

**Increment Rules:**
- **MAJOR:** Breaking changes to props/API
- **MINOR:** New features, backward compatible
- **PATCH:** Bug fixes, no API changes

**Version Header:**
```typescript
// Version: 2.1.0
// Last Version: 2.0.0
// CHANGES: Added new variant, improved accessibility
```

---

## Testing Standards

### Component Testing

**Required Tests:**
- Renders without errors
- Props work as expected
- User interactions handled
- Accessibility compliance
- Edge cases covered

**Test Example:**
```tsx
describe('Button', () => {
  it('renders with primary variant', () => {
    render(<Button variant="primary">Click</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
  
  it('handles click events', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalled();
  });
});
```

---

## Performance Optimization

### Component Optimization

**Memo for Expensive Renders:**
```tsx
export const ExpensiveComponent = memo(({ data }) => {
  // Expensive render logic
});
```

**Lazy Loading:**
```tsx
const HeavyComponent = lazy(() => import('./HeavyComponent'));

<Suspense fallback={<Loading />}>
  <HeavyComponent />
</Suspense>
```

**Code Splitting:**
```tsx
const AdminPanel = dynamic(() => import('./AdminPanel'), {
  loading: () => <Loading />
});
```

---

## Related Documentation

- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) - Visual specifications
- [design-tokens.md](design-tokens.md) - Design tokens
- [animation-standards.md](animation-standards.md) - Animation patterns
- [accessibility.md](accessibility.md) - Accessibility requirements
- [mobile-optimization.md](mobile-optimization.md) - Mobile standards

---

## Version History

### 1.0.0 (2024-12-03)
- Initial component library documentation
- Core components cataloged
- Usage patterns documented
- Development guidelines established
- Testing standards defined
