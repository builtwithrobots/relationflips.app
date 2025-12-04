# RelationFlips 12 Foundations

**Version:** 1.0.0  
**Last Updated:** 2024-12-03  
**Status:** Active

---

## Purpose

Complete specification of RelationFlips' 12 relationship foundations—the psychology-backed principles that form our competitive moat. Each foundation includes unique color identity, icon, gradient, category grouping, and clinical description.

---

## Foundation System

### Category: Psychological Safety & Regulation

**Trust**
- **Color:** #059669 (Emerald)
- **Icon:** Shield
- **Gradient:** from-emerald-600 to-green-700
- **Accent:** #10b981
- **Description:** Building reliability and emotional safety

**Safety**
- **Color:** #1e3a8a (Deep Blue)
- **Icon:** ShieldCheck
- **Gradient:** from-blue-800 to-blue-950
- **Accent:** #2563eb
- **Description:** Creating secure emotional environments

**Boundaries**
- **Color:** #7c3aed (Purple)
- **Icon:** Target
- **Gradient:** from-violet-600 to-purple-700
- **Accent:** #8b5cf6
- **Description:** Healthy limits and personal space

**Integrity**
- **Color:** #0f766e (Teal)
- **Icon:** Compass
- **Gradient:** from-teal-700 to-teal-900
- **Accent:** #14b8a6
- **Description:** Alignment between values and actions

---

### Category: Expression & Connection

**Communication**
- **Color:** #ff6f61 (Coral)
- **Icon:** MessageCircle
- **Gradient:** from-orange-500 to-red-500
- **Accent:** #fb7185
- **Description:** Clear, honest, loving dialogue

**Honesty**
- **Color:** #eab308 (Yellow)
- **Icon:** Eye
- **Gradient:** from-yellow-500 to-amber-600
- **Accent:** #fbbf24
- **Description:** Authenticity and transparency

**Emotional Intelligence**
- **Color:** #0891b2 (Cyan)
- **Icon:** HeartHandshake
- **Gradient:** from-cyan-600 to-blue-700
- **Accent:** #06b6d4
- **Description:** Awareness and regulation of emotions

---

### Category: Intimacy & Bonding

**Intimacy**
- **Color:** #ec4899 (Pink)
- **Icon:** Heart
- **Gradient:** from-pink-500 to-pink-700
- **Accent:** #f472b6
- **Description:** Deep emotional and physical connection

**Respect**
- **Color:** #78350f (Amber)
- **Icon:** Award
- **Gradient:** from-amber-900 to-yellow-900
- **Accent:** #92400e
- **Description:** Honoring differences and individual worth

---

### Category: Development & Joy

**Playfulness**
- **Color:** #e11d48 (Rose)
- **Icon:** Sparkles
- **Gradient:** from-rose-600 to-pink-700
- **Accent:** #fb7185
- **Description:** Maintaining joy and lightness

**Humor**
- **Color:** #84cc16 (Lime)
- **Icon:** Smile
- **Gradient:** from-lime-500 to-green-600
- **Accent:** #a3e635
- **Description:** Using lightness to navigate challenges

**Vision**
- **Color:** #6366f1 (Indigo)
- **Icon:** Telescope
- **Gradient:** from-indigo-500 to-purple-600
- **Accent:** #818cf8
- **Description:** Aligning dreams and future direction

---

## Implementation Reference

### Configuration Location
`lib/constants/foundations.ts` or `config/foundations.ts`

### Icon System
All icons sourced from Lucide React via centralized `lib/icons.ts`

### Type Definitions
- **FoundationKey:** 'trust' | 'safety' | 'boundaries' | 'integrity' | 'communication' | 'honesty' | 'emotional_intelligence' | 'intimacy' | 'respect' | 'playfulness' | 'humor' | 'vision'
- **FoundationCategory:** 'Psychological Safety & Regulation' | 'Expression & Connection' | 'Intimacy & Bonding' | 'Development & Joy'

---

## Design System Integration

### Color Palette Strategy
Each foundation color is carefully selected using emotional color psychology:
- **Cool tones** (blues, teals) → Safety, trust, emotional regulation
- **Warm tones** (coral, yellow, rose) → Expression, connection, joy
- **Rich tones** (pink, purple, indigo) → Intimacy, depth, vision

### Gradient Application
All gradients use `bg-gradient-to-br` (bottom-right diagonal) for consistent visual flow across platform

### Icon Consistency
Icons chosen for immediate recognition and emotional resonance with foundation meaning

---

## Category Groupings

### Psychological Safety & Regulation (4 foundations)
Foundation of relationship health—establishing secure base for vulnerability

### Expression & Connection (4 foundations)
How partners communicate, understand, and connect authentically

### Intimacy & Bonding (2 foundations)
Deep connection through emotional closeness and mutual honor

### Development & Joy (3 foundations)
Growth-oriented foundations maintaining lightness and shared vision

---

## Related Documentation

- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) - Complete design reference with implementation examples
- [brand-guidelines.md](brand-guidelines.md) - Brand voice and visual identity
- [design-tokens.md](design-tokens.md) - Technical token system

---

## Version History

### 1.0.0 (2024-12-03)
- Initial documentation creation
- Complete 12 foundation specifications
- Category groupings established
- Color psychology rationale documented
