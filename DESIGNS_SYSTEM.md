# RelationFlips™ Design System - Quick Reference

**Version:** 5.0.0  
**Last Updated:** 2024-12-01

---

## 📚 Table of Contents

1. [Brand Colors](#-brand-colors)
2. [12 Relationship Foundations](#-12-relationship-foundations)
3. [Background Gradients](#-background-gradients)
4. [Typography](#-typography)
5. [Animations](#-animations)
6. [Card Flip Animations](#-card-flip-animations-framer-motion)
7. [Common Patterns](#-common-patterns)
8. [Mobile Optimization](#-mobile-optimization)
9. [Icon System](#-icon-system)
10. [Performance Tips](#-performance-tips)

---

## 🎨 Brand Colors

### Primary - Coral (#ff6f61)
```tsx
// Backgrounds
bg-coral-50   // Lightest tint
bg-coral-100
bg-coral-200
bg-coral-500  // Brand primary ← USE THIS MOST
bg-coral-600  // Hover states
bg-coral-900  // Darkest

// Text
text-coral-500  // Brand primary text
text-coral-600  // Hover text
text-coral-700  // Active text

// Borders
border-coral-200  // Light borders
border-coral-500  // Primary borders
```

### Secondary - Soft Peach (#ffd9c0)
```tsx
bg-peach-50    // Very light backgrounds
bg-peach-400   // Brand secondary ← USE THIS
bg-peach-500   // Slightly deeper

text-peach-400
border-peach-200
```

### Accent - Deep Teal (#2d7d7d)
```tsx
bg-teal-600    // Brand accent ← USE THIS
bg-teal-700    // Hover states

text-teal-600
border-teal-600
```

### Neutrals
```tsx
// Backgrounds
bg-white       // Cards, modals
bg-gray-50     // Very light
bg-gray-100    // Page background ← DEFAULT
bg-gray-200    // Borders, dividers

// Text
text-gray-800  // Primary text ← DEFAULT
text-gray-600  // Secondary text
text-gray-400  // Muted text
```

---

## 🏛️ 12 Relationship Foundations

Each foundation has a unique color, icon, gradient, and category.

### Security & Reliability

**Trust** - Emerald (#059669)
```tsx
import { Shield } from '@/lib/icons';
import { foundationConfig } from '@/config/foundations';

// Foundation badge
<div className="bg-gradient-to-br from-emerald-600 to-green-700 rounded-lg p-4">
  <Shield className="w-6 h-6 text-white" />
  <p className="text-white font-semibold">Trust</p>
</div>

// Using config
<div style={{ backgroundColor: foundationConfig.trust.color }}>
  {/* Content */}
</div>
```

**Safety** - Deep Blue (#1e3a8a)
```tsx
import { ShieldCheck } from '@/lib/icons';

<div className="bg-gradient-to-br from-blue-800 to-blue-950 rounded-lg p-4">
  <ShieldCheck className="w-6 h-6 text-white" />
</div>
```

**Integrity** - Teal (#0f766e)
```tsx
import { Compass } from '@/lib/icons';

<div className="bg-gradient-to-br from-teal-700 to-teal-900 rounded-lg p-4">
  <Compass className="w-6 h-6 text-white" />
</div>
```

### Expression & Connection

**Communication** - Coral (#ff6f61)
```tsx
import { MessageCircle } from '@/lib/icons';

<div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg p-4">
  <MessageCircle className="w-6 h-6 text-white" />
</div>
```

**Honesty** - Yellow (#eab308)
```tsx
import { Eye } from '@/lib/icons';

<div className="bg-gradient-to-br from-yellow-500 to-amber-600 rounded-lg p-4">
  <Eye className="w-6 h-6 text-white" />
</div>
```

**Emotional Intelligence** - Cyan (#0891b2)
```tsx
import { HeartHandshake } from '@/lib/icons';

<div className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-lg p-4">
  <HeartHandshake className="w-6 h-6 text-white" />
</div>
```

### Intimacy & Bonding

**Intimacy** - Pink (#ec4899)
```tsx
import { Heart } from '@/lib/icons';

<div className="bg-gradient-to-br from-pink-500 to-pink-700 rounded-lg p-4">
  <Heart className="w-6 h-6 text-white" />
</div>
```

**Respect** - Amber (#78350f)
```tsx
import { Award } from '@/lib/icons';

<div className="bg-gradient-to-br from-amber-900 to-yellow-900 rounded-lg p-4">
  <Award className="w-6 h-6 text-white" />
</div>
```

**Boundaries** - Purple (#7c3aed)
```tsx
import { Target } from '@/lib/icons';

<div className="bg-gradient-to-br from-violet-600 to-purple-700 rounded-lg p-4">
  <Target className="w-6 h-6 text-white" />
</div>
```

### Development & Joy

**Playfulness** - Rose (#e11d48)
```tsx
import { Sparkles } from '@/lib/icons';

<div className="bg-gradient-to-br from-rose-600 to-pink-700 rounded-lg p-4">
  <Sparkles className="w-6 h-6 text-white" />
</div>
```

**Humor** - Lime (#84cc16)
```tsx
import { Smile } from '@/lib/icons';

<div className="bg-gradient-to-br from-lime-500 to-green-600 rounded-lg p-4">
  <Smile className="w-6 h-6 text-white" />
</div>
```

**Vision** - Indigo (#6366f1)
```tsx
import { Telescope } from '@/lib/icons';

<div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg p-4">
  <Telescope className="w-6 h-6 text-white" />
</div>
```

### Foundation Helper Functions

```tsx
import { 
  foundationConfig, 
  getFoundation,
  getAllFoundations,
  getFoundationsByCategory 
} from '@/config/foundations';

// Get specific foundation
const trust = getFoundation('trust');
console.log(trust.color); // #059669

// Get all foundations
const allFoundations = getAllFoundations();

// Get by category
const securityFoundations = getFoundationsByCategory('Security & Reliability');
// Returns: [trust, safety, integrity]

// Render foundation badge
const FoundationBadge = ({ foundationKey }) => {
  const foundation = getFoundation(foundationKey);
  const Icon = foundation.icon;
  
  return (
    <div className={foundation.bgGradient + " rounded-lg p-4"}>
      <Icon className="w-6 h-6 text-white" />
      <p className="text-white font-semibold">{foundation.name}</p>
    </div>
  );
};
```

---

## 🎭 Background Gradients

### Static Gradient (Instant Load)
```tsx
<div className="relationflips-bg-coral-peach-static min-h-screen">
  {/* Your content */}
</div>
```

### Animated Gradient (GPU Accelerated)
```tsx
<div className="relationflips-bg-coral-peach-animated min-h-screen">
  {/* Subtle 10s animation */}
</div>
```

### Legacy Patterns (From .com)
```tsx
<div className="relationflips-bg-coral-peach">     {/* Animated */}
<div className="relationflips-bg-peach-fade">      {/* Peach to gray */}
<div className="relationflips-bg-teal-fade">       {/* Teal to gray */}
<div className="relationflips-bg-coral-white">     {/* Coral tint to white */}
```

---

## 🔤 Typography

### Font Families
```tsx
font-sans  // Geist Sans (default)
font-mono  // Geist Mono (code, numbers)
```

### Text Sizes (Standard Tailwind)
```tsx
text-xs    // 12px
text-sm    // 14px
text-base  // 16px ← BODY DEFAULT
text-lg    // 18px
text-xl    // 20px
text-2xl   // 24px ← HEADINGS
text-3xl   // 30px
text-4xl   // 36px
```

---

## ✨ Animations

### Shimmer (Loading States)
```tsx
<div className="animate-shimmer">
  Loading...
</div>
```

### Pulse (Attention)
```tsx
<button className="animate-pulse-coral">
  New Message
</button>
```

### Gradient Flow (Background)
```tsx
// Automatic - built into relationflips-bg-coral-peach-animated
```

---

## 🃏 Card Flip Animations (Framer Motion)

### Helper Classes
```tsx
<div className="perspective-1000">           {/* Container */}
  <motion.div 
    className="preserve-3d backface-hidden"  {/* Card */}
  >
    {/* Card content */}
  </motion.div>
</div>
```

### Will-Change Optimization
```tsx
className="will-change-transform"           // For 3D transforms
className="will-change-opacity"            // For fade animations
className="will-change-transform-opacity"  // For both
```

---

## 🎯 Common Patterns

### Primary Button
```tsx
<button className="
  px-6 py-3 
  bg-coral-600 hover:bg-coral-700 
  text-white font-medium 
  rounded-lg 
  transition-colors
">
  Click Me
</button>
```

### Secondary Button
```tsx
<button className="
  px-6 py-3 
  bg-gray-100 hover:bg-gray-200 
  text-gray-900 font-medium 
  rounded-lg 
  transition-colors
">
  Cancel
</button>
```

### Card Container
```tsx
<div className="
  bg-white 
  rounded-xl 
  shadow-lg 
  p-6
  border border-gray-200
">
  {/* Card content */}
</div>
```

### Input Field
```tsx
<input className="
  w-full 
  px-4 py-3 
  bg-white 
  border border-gray-200 
  rounded-lg 
  text-gray-800 
  placeholder:text-gray-400
  focus:border-coral-500 
  focus:ring-2 
  focus:ring-coral-100
  transition-colors
" />
```

---

## 📱 Mobile Optimization

### Touch Targets (Minimum 44px)
```tsx
<button className="min-h-[44px] min-w-[44px]">
  👆
</button>
```

### Responsive Spacing
```tsx
// Mobile-first approach
<div className="p-4 md:p-6 lg:p-8">
  {/* Smaller padding on mobile */}
</div>
```

### Text Responsiveness
```tsx
<h1 className="text-2xl md:text-3xl lg:text-4xl">
  Heading
</h1>
```

---

## 🎨 Icon System

All icons are exported from `lib/icons.ts` using Lucide React.

### Usage

```tsx
// Import icons from centralized system
import { Heart, Shield, MessageCircle, Sparkles } from '@/lib/icons';

// Use in components
<Heart className="w-6 h-6 text-coral-500" />
<Shield className="w-8 h-8 text-emerald-600" />
```

### Available Icon Categories

**Navigation:**
- Menu, X, ChevronDown, ChevronUp, ChevronLeft, ChevronRight
- ArrowLeft, ArrowRight, Home

**User Actions:**
- Plus, Minus, Settings, User, LogOut, LogIn
- Edit, Trash2, Check, Copy, Download, Upload
- Search, Filter, Share2, RefreshCw

**Status & Feedback:**
- AlertCircle, AlertTriangle, CheckCircle
- Info, Loader2, XCircle, HelpCircle

**Foundations (12):**
- Shield (Trust), ShieldCheck (Safety), Compass (Integrity)
- MessageCircle (Communication), Eye (Honesty), HeartHandshake (Emotional Intelligence)
- Heart (Intimacy), Award (Respect), Target (Boundaries)
- Sparkles (Playfulness), Smile (Humor), Telescope (Vision)

**Media & Content:**
- Mic, Volume2, Play, Pause
- Image, FileText, File, Folder
- Calendar, Clock, Mail, Phone

**Special:**
- Crown (Premium), Lock/Unlock (Security)
- Gift (Rewards), Star (Favorites)
- BarChart, PieChart, Activity, Zap

### Icon Sizing

```tsx
// Standard sizes
w-4 h-4  // 16px - Small
w-5 h-5  // 20px - Default
w-6 h-6  // 24px - Medium
w-8 h-8  // 32px - Large
w-12 h-12 // 48px - XL
```

---

## 🚀 Performance Tips

1. **Use static gradients for initial load:**
   - `relationflips-bg-coral-peach-static` → fast
   - Switch to `animated` after load

2. **GPU acceleration for animations:**
   - Add `will-change-transform` to animated elements
   - Remove after animation completes

3. **Optimize card flips:**
   - Use `perspective-1000` on container
   - Use `preserve-3d` on card
   - Use `backface-hidden` on both sides

---

## 🎨 Foundation-Specific Colors (Coming in Week 4)

When questions database is migrated:

```tsx
// Trust - Emerald
bg-emerald-500

// Communication - Coral-Orange
bg-orange-500

// Intimacy - Pink
bg-pink-500

// Vision - Purple
bg-purple-500

// (Etc - 12 foundations total)
```

---

## ✅ Migration Checklist

- [x] Brand colors (coral/peach/teal)
- [x] Typography (Geist fonts)
- [x] Background gradients
- [x] Animations (shimmer, pulse, flow)
- [x] Card flip helpers
- [x] Mobile optimization
- [x] **12 Foundation colors** (trust, safety, communication, etc.)
- [x] **Foundation icons** (Shield, Heart, MessageCircle, etc.)
- [x] **Icon system** (lib/icons.ts centralized)
- [x] **Foundation config** (config/foundations.ts)
- [ ] Custom components (Week 3-4)
- [ ] Database integration (Week 4)

---

**Next:** Start FlipSession migration with complete design system in place.

**Files Created:**
1. `app/globals.css` - v4.2.0 (complete styles)
2. `tailwind.config.ts` - v2.0.0 (minimal config)
3. `config/foundations.ts` - v1.0.0 (12 foundations)
4. `lib/icons.ts` - v1.0.0 (icon system)
5. `DESIGN_SYSTEM.md` - v5.0.0 (complete reference)
