# UniversalFlipCard - Quick Reference

**Version:** 1.0.0 | **Created:** 2024-12-05

---

## 🎯 Essential URLs

- **Testing Page:** `www.relationflips.app/admin/decktesting`
- **GitHub Repo:** Your relationflips-app repo
- **Vercel Dashboard:** Your deployment dashboard

---

## 📂 Key Files

```
components/universal-flip-card/
├── UniversalFlipCard.tsx           ← Main component
├── DiscardPile.tsx                 ← Pile animation
├── config/animations.ts            ← ADJUST TIMING HERE
└── config/foundations.ts           ← Foundation colors

app/admin/decktesting/
└── page.tsx                        ← Testing environment
```

---

## ⚡ Quick Commands

### Testing & Adjustment
```
1. Visit: /admin/decktesting
2. Adjust sliders
3. Test on mobile
4. Export settings
5. Tell Claude: "Update to these values"
```

### Basic Usage
```typescript
import { UniversalFlipCard } from '@/components/universal-flip-card';

<UniversalFlipCard
  question="Your question here"
  foundation="Communication"
  vibe="chill"
/>
```

### With Navigation
```typescript
<UniversalFlipCard
  question={card.question}
  foundation={card.foundation}
  vibe={card.vibe}
  showNavigation={true}
  canNavigateNext={true}
  onNext={loadNext}
/>
```

### With Pile
```typescript
<div className="relative" style={{ aspectRatio: '5/7' }}>
  <UniversalFlipCard {...props} />
  <DiscardPile discardPile={used} />
</div>
```

---

## 🎨 12 Foundations

| Foundation | Color |
|-----------|-------|
| Trust | Emerald `#059669` |
| Safety | Blue `#1e3a8a` |
| Boundaries | Purple `#7c3aed` |
| Communication | Coral `#ff6f61` |
| Respect | Red `#dc2626` |
| Intimacy | Pink `#ec4899` |
| Playfulness | Rose `#e11d48` |
| Humor | Lime `#84cc16` |
| Vision | Indigo `#6366f1` |
| Honesty | Yellow `#eab308` |
| Emotional Intelligence | Cyan `#0891b2` |
| Integrity | Teal `#0f766e` |

---

## 🔧 Common Adjustments

### Make Flip Faster
```typescript
// config/animations.ts
flip: { duration: 0.5 }  // Faster
```

### Make Discard Slower
```typescript
// config/animations.ts
exit: { duration: 0.8 }  // Slower
```

### Change Entry Distance
```typescript
// config/animations.ts
entry: { distance: -150 }  // Start higher
```

---

## 📱 Testing Workflow

```
1. Deploy → Wait 30s
2. Visit /admin/decktesting
3. Adjust sliders
4. Test on phone (real device!)
5. Find perfect timing
6. Export settings
7. Update config
8. Deploy again
9. Perfect! ✅
```

---

## 🚨 Troubleshooting

| Problem | Solution |
|---------|----------|
| Page 404 | Check path: `/app/admin/decktesting/page.tsx` |
| Card blank | Check imports: `@/components/universal-flip-card` |
| Wrong colors | Foundation name case-sensitive |
| Build error | Share error with Claude |
| Animations weird | Reset to defaults, test again |

---

## 💬 Ask Claude

### Animation Issues
```
"Claude, flip is too slow. Make it 0.6s"
"Claude, update animations.ts with these values: [values]"
```

### Color Changes
```
"Claude, change Trust to a darker green"
"Claude, show me all foundation colors"
```

### Integration Help
```
"Claude, how do I use this in my hero section?"
"Claude, show example with Supabase data"
```

### Build Errors
```
"Claude, I'm getting this error: [paste error]"
```

---

## 🎯 Props Cheat Sheet

```typescript
// Required
question: string
foundation: string
vibe: 'chill' | 'bold' | 'wild'

// Navigation
showNavigation?: boolean
canNavigateNext?: boolean
canNavigatePrev?: boolean

// Callbacks
onFlip?: () => void
onNext?: () => void
onPrev?: () => void
onDiscard?: () => void

// Animation
cardRotation?: number        // 0 or 180
animationState?: string      // 'entering' | 'showing' | 'exiting'
animationOverrides?: object  // Custom timing
```

---

## 📊 Default Timing Values

```typescript
Flip:     0.7s
Discard:  0.6s
Entry:    1.4s
Rest:     2.5s
```

*Adjust in testing environment, then lock in config*

---

## ✅ Deployment Checklist

```
□ Files uploaded to GitHub
□ Vercel deployed successfully
□ /admin/decktesting accessible
□ Card displays correctly
□ Tested on mobile device
□ Perfect timing found
□ Settings exported
□ Config updated
□ Final deployment done
□ Everything perfect! 🎉
```

---

## 🚀 Next Features

1. ✅ **Done:** UniversalFlipCard system
2. 🔄 **Testing:** Perfect animations
3. 📋 **Next:** Replace hero DemoCard
4. 🔮 **Future:** Build Standard sessions
5. 🔮 **Future:** Build Plus sessions
6. 🔮 **Future:** Build FlipJournal

---

**Keep this handy for quick reference!**
