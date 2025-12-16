# SECTION SEPARATORS - VISUAL GUIDE

**Professional, subtle separators that add depth and visual hierarchy**

---

## 🎨 6 Separator Variants

### **1. GRADIENT FADE** (Most Subtle)
```
────────────────────────────────
    (fades in from edges)
```
**Visual:** Single pixel line with gradient fade from transparent edges
**Best for:** Between similar content sections
**Subtlety:** ⭐⭐⭐⭐⭐ (Most subtle)
**Use case:** Hero → Product Cards, Testimonials → FAQ

---

### **2. SMOOTH WAVE** (Elegant)
```
         ╱╲    ╱╲    ╱╲
        ╱  ╲  ╱  ╲  ╱  ╲
       ╱    ╲╱    ╲╱    ╲
```
**Visual:** Soft SVG wave with coral-to-peach gradient
**Best for:** Major section transitions
**Subtlety:** ⭐⭐⭐⭐ (Noticeable but elegant)
**Use case:** Product Cards → Testimonials, Comparison → FAQ

---

### **3. DECORATIVE LINE** (Branded)
```
─────────── ❤️ ───────────
```
**Visual:** Gradient lines with centered heart icon in coral circle
**Best for:** Important section breaks
**Subtlety:** ⭐⭐⭐ (Visible, branded)
**Use case:** Before testimonials, before final CTA

---

### **4. RADIAL GLOW** (Atmospheric)
```
        ░░▒▒▓▓▒▒░░
      ░░░░▒▒▒▒▒▒░░░░
        ░░▒▒▓▓▒▒░░
```
**Visual:** Soft radial gradient (coral, very subtle)
**Best for:** Gentle section transitions
**Subtlety:** ⭐⭐⭐⭐⭐ (Extremely subtle)
**Use case:** Between cards and table, FAQ → CTA

---

### **5. DOT PATTERN** (Modern)
```
  · · · · · · · · · · · ·
  · · · · · · · · · · · ·
  · · · · · · · · · · · ·
```
**Visual:** Subtle coral dots with edge fade
**Best for:** Contemporary, modern feel
**Subtlety:** ⭐⭐⭐⭐ (Subtle texture)
**Use case:** Comparison → Testimonials

---

### **6. MESH FADE** (Sophisticated)
```
  ┌─┬─┬─┬─┬─┬─┬─┐
  ├─┼─┼─┼─┼─┼─┼─┤
  ├─┼─┼─┼─┼─┼─┼─┤  (fades top/bottom)
  └─┴─┴─┴─┴─┴─┴─┘
```
**Visual:** Grid pattern with top/bottom fade
**Best for:** Technical sections, tables
**Subtlety:** ⭐⭐⭐ (Visible pattern)
**Use case:** Before/after comparison table

---

## 📋 Usage Examples

### **Import:**
```tsx
import { 
  GradientSeparator,
  WaveSeparator,
  DecorativeSeparator,
  GlowSeparator,
  DotSeparator,
  MeshSeparator
} from '@/components/ui/SectionSeparator';
```

### **Basic Usage:**
```tsx
{/* Between sections */}
<PricingHero />
<GradientSeparator />
<ProductCards />
```

### **With Custom Styling:**
```tsx
<WaveSeparator className="my-8" />
```

### **Using Variant Prop:**
```tsx
import { SectionSeparator } from '@/components/ui/SectionSeparator';

<SectionSeparator variant="decorative-line" />
```

---

## 🎯 Recommended Usage for Pricing Page

```tsx
// Pricing Page with Separators

<PricingHero />

<GradientSeparator />  {/* Subtle transition */}

<ProductCards />

<WaveSeparator />  {/* Major section break */}

<PricingTestimonials />

<GlowSeparator />  {/* Soft transition */}

<ComparisonTable />

<DecorativeSeparator />  {/* Branded break */}

<PricingFAQ />

<GradientSeparator />  {/* Clean finish */}

<PricingCTA />
```

---

## 🎨 Design Philosophy

**Hierarchy:**
1. **Gradient Fade** - Default, most common (70% of separators)
2. **Wave/Decorative** - Major transitions (20%)
3. **Glow/Dots/Mesh** - Special cases (10%)

**Placement:**
- Hero → Cards: Gradient (subtle)
- Cards → Testimonials: Wave (major transition)
- Testimonials → Comparison: Glow (soft)
- Comparison → FAQ: Decorative (break)
- FAQ → CTA: Gradient (clean)

**Mobile Responsive:**
- All separators scale properly
- Waves adjust height: `h-8 sm:h-12`
- Patterns maintain aspect ratio
- No horizontal scroll issues

---

## 🎨 Color Customization

**Current colors:**
- Coral: `#ff6f61`
- Peach: `#ffd9c0`
- Gray: `gray-300`

**To customize:**
```tsx
// Change gradient colors in component
from-coral/20 to-peach/20  // Adjust opacity
via-gray-300               // Change gray shade
```

---

## ✨ Pro Tips

**Spacing:**
```tsx
{/* Add vertical spacing around separators */}
<div className="py-8">
  <GradientSeparator />
</div>
```

**Combination:**
```tsx
{/* Stack for stronger emphasis */}
<GradientSeparator />
<div className="h-4" />
<DecorativeSeparator />
```

**Sections with Backgrounds:**
```tsx
{/* Use glow for sections with colored backgrounds */}
<div className="bg-gray-50">
  <Content />
</div>
<GlowSeparator />  {/* Blends naturally */}
```

---

## 🚀 Quick Start

**Step 1:** Create component
- Save `SectionSeparator.tsx` to `/components/ui/`

**Step 2:** Import where needed
```tsx
import { GradientSeparator, WaveSeparator } from '@/components/ui/SectionSeparator';
```

**Step 3:** Add between sections
```tsx
<Section1 />
<GradientSeparator />
<Section2 />
```

---

## 📱 Mobile Preview

**Gradient:**
```
Mobile:  ──────────────────
Desktop: ──────────────────
```

**Wave:**
```
Mobile:  ∿∿∿∿∿∿∿∿∿∿∿∿∿∿
Desktop: ∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿
```

**Decorative:**
```
Mobile:  ────── ❤️ ──────
Desktop: ───────── ❤️ ─────────
```

All variants are fully responsive and look great on mobile!

---

**Result: Professional depth and visual hierarchy without distracting from content!** ✨
