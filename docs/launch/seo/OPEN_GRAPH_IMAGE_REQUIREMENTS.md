# Open Graph Image Requirements

**Created:** 2026-02-03
**Version:** 1.0.0
**RelationFlips™** - Social Media Share Image Specifications

---

## 🎯 WHAT ARE OPEN GRAPH IMAGES?

Open Graph (OG) images are the preview images that appear when someone shares your website link on:
- Twitter/X
- Facebook
- LinkedIn
- Discord
- Slack
- iMessage
- WhatsApp

**Without OG images:** Links show generic preview or no image
**With OG images:** Links show branded, professional preview that increases click-through rates by 3-5x

---

## 📐 IMAGE SPECIFICATIONS

### **Primary OG Image (main.png)**

**Purpose:** Default image for all pages
**Dimensions:** 1200 x 630 pixels (exact)
**File Format:** PNG (preferred) or JPG
**File Size:** < 8MB (aim for < 500KB optimized)
**Location:** `/public/og/main.png`
**Color Mode:** RGB
**Resolution:** 72 DPI minimum

**Safe Zone:** Keep important text/logos within 1104 x 584 pixels (centered)
**Why:** Some platforms crop edges

---

### **Technical Requirements**

**Aspect Ratio:** 1.91:1 (exactly 1200x630)
- ✅ Correct: 1200 x 630
- ✅ Correct: 2400 x 1260 (2x for retina)
- ❌ Wrong: 1200 x 600 (will be cropped/stretched)

**File Naming:**
- Use lowercase
- Use hyphens (not underscores or spaces)
- Be descriptive

**Examples:**
- ✅ `main.png`
- ✅ `waitlist-og.png`
- ✅ `pricing-preview.png`
- ❌ `OG Image.png` (spaces, caps)
- ❌ `og_image_final_v2.png` (too long)

---

## 🎨 DESIGN GUIDELINES

### **Must Include:**

1. **RelationFlips™ Logo**
   - Visible and clear
   - Proper trademark symbol
   - Brand colors maintained

2. **Clear Value Proposition**
   - One headline or tagline
   - 5-8 words maximum
   - Large, readable font (60pt+ at 1200px width)

3. **Brand Colors**
   - Coral/Pink gradient (#ff6f61)
   - Clean white or subtle background
   - Consistent with website design

### **Design Best Practices:**

**Text Readability:**
- Font size: 60-100pt at 1200px width
- High contrast (dark text on light background or vice versa)
- Sans-serif fonts work best (Inter, Helvetica, Arial)

**Composition:**
- Center important elements
- Use rule of thirds for visual interest
- Don't place critical elements near edges

**Branding:**
- Logo in corner or center
- Consistent color palette
- Professional, polished look

**Avoid:**
- ❌ Too much text (5-8 words max)
- ❌ Small, unreadable fonts
- ❌ Low-contrast text
- ❌ Cluttered design
- ❌ Stock photos that don't match brand
- ❌ Stretching or distorting logos

---

## 📂 FILE STRUCTURE

### **Current Setup (Phase 1):**

```
public/
├── og/
│   └── main.png          ← Primary OG image (1200x630)
├── robots.txt
└── sitemap.xml
```

### **Future Additions (Phase 3 - Optional):**

```
public/
├── og/
│   ├── main.png              ← Default (homepage, general)
│   ├── waitlist.png          ← Waitlist-specific
│   ├── pricing.png           ← Pricing page-specific
│   ├── features.png          ← Features page-specific
│   └── twitter-card.png      ← Twitter-optimized (1200x628)
├── robots.txt
└── sitemap.xml
```

---

## 🚀 IMPLEMENTATION CHECKLIST

### **Step 1: Create the Image**

**Option A: Design Tool (Recommended)**
- Use Figma, Canva, or Photoshop
- Create 1200x630px artboard
- Export as PNG

**Option B: Use a Template**
- Search "Open Graph image template 1200x630"
- Customize with RelationFlips branding

**Option C: Hire Designer**
- Provide brand guidelines
- Request 1200x630 PNG
- Budget: $50-200 for professional design

### **Step 2: Optimize the Image**

**Before Uploading:**
1. Verify dimensions are exactly 1200 x 630
2. Compress image (aim for < 300KB)
   - Use TinyPNG.com (free)
   - Or ImageOptim (Mac)
   - Or Squoosh.app (web-based)
3. Test contrast and readability

**Optimization Tools:**
- [TinyPNG](https://tinypng.com) - Free PNG compression
- [Squoosh](https://squoosh.app) - Google's image optimizer
- [ImageOptim](https://imageoptim.com) - Mac app

### **Step 3: Upload to Project**

1. Create folder: `/public/og/`
2. Save image as: `main.png`
3. Verify file path: `/public/og/main.png`

### **Step 4: Verify Implementation**

**Check if OG tags are working:**

1. **Open Graph Debugger (Facebook)**
   - Go to: https://developers.facebook.com/tools/debug
   - Enter: `https://relationflips.app/waitlist`
   - Click "Debug"
   - Image should appear

2. **Twitter Card Validator**
   - Go to: https://cards-dev.twitter.com/validator
   - Enter: `https://relationflips.app/waitlist`
   - Preview should show image

3. **LinkedIn Post Inspector**
   - Go to: https://www.linkedin.com/post-inspector
   - Enter: `https://relationflips.app/waitlist`
   - Check preview

**If image doesn't show:**
- Clear cache in validator tools (use "Fetch new information" button)
- Verify file is accessible: `https://relationflips.app/og/main.png`
- Check file size is < 8MB
- Verify dimensions are exactly 1200x630

---

## 📝 CONTENT SUGGESTIONS

### **Main OG Image (main.png) - Recommended Copy:**

**Option 1: Value Proposition**
```
Relationship Intelligence
Beyond Conversation Cards
```

**Option 2: Feature Highlight**
```
AI Analyzes Both Perspectives
Reveal Hidden Patterns
```

**Option 3: Brand Focus**
```
RelationFlips™
Evolved Conversation Cards for Couples
```

**Design Elements:**
- RelationFlips logo (top corner or centered)
- Gradient background (brand colors)
- 1-2 lines of large, bold text
- Subtle card imagery or abstract shapes

---

## 🎨 DESIGN INSPIRATION

### **Examples of Great OG Images:**

**Tech/SaaS:**
- Clean backgrounds
- Bold headlines
- Product screenshots
- Minimal design

**Consumer Apps:**
- Lifestyle imagery
- Emotional connection
- Clear value prop
- Vibrant colors

**RelationFlips Style:**
- Professional yet warm
- Couples-focused (subtle)
- Modern, clean design
- Trust-building

---

## 🔧 TECHNICAL IMPLEMENTATION

### **Already Implemented (✅ Done):**

The metadata is already set up in:
- `app/layout.tsx` (root metadata)
- `app/waitlist/page.tsx` (waitlist-specific)

**Code reference:**
```typescript
openGraph: {
  images: [
    {
      url: '/og/main.png',
      width: 1200,
      height: 630,
      alt: 'RelationFlips - Relationship Intelligence Platform',
    },
  ],
}
```

**What this means:**
- Code is ready
- Just need to create `/public/og/main.png` image
- Image will automatically appear in social shares

---

## 🚨 TEMPORARY SOLUTION (Until Image Ready)

### **Option 1: Use Placeholder**

If you don't have an image yet:
1. Create simple placeholder with brand colors
2. Use online tool: https://placekitten.com/1200/630 (just an example)
3. Replace with professional image later

### **Option 2: Remove OG Image**

Temporarily comment out OG image in metadata:
```typescript
// images: [
//   {
//     url: '/og/main.png',
//     width: 1200,
//     height: 630,
//   },
// ],
```

**Not recommended** - Social shares will look generic

---

## ✅ TESTING CHECKLIST

Once image is uploaded:

- [ ] Image file exists at `/public/og/main.png`
- [ ] Image dimensions are exactly 1200 x 630 pixels
- [ ] Image file size is < 500KB (optimized)
- [ ] Image accessible at: `https://relationflips.app/og/main.png`
- [ ] Facebook OG Debugger shows image correctly
- [ ] Twitter Card Validator shows image correctly
- [ ] LinkedIn Post Inspector shows image correctly
- [ ] Text is readable on mobile preview
- [ ] Logo is visible and clear
- [ ] Brand colors are accurate

---

## 📊 EXPECTED IMPACT

**Before OG Images:**
- Link shares: Generic browser icon
- Click-through rate: 1-2%
- Professional appearance: Low

**After OG Images:**
- Link shares: Branded preview
- Click-through rate: 3-8%
- Professional appearance: High

**Estimated Improvement:** 3-5x more clicks from social shares

---

## 🎓 LEARNING RESOURCES

**Open Graph Protocol:**
- https://ogp.me

**Testing Tools:**
- Facebook: https://developers.facebook.com/tools/debug
- Twitter: https://cards-dev.twitter.com/validator
- LinkedIn: https://www.linkedin.com/post-inspector

**Design Tools:**
- Figma (free): https://figma.com
- Canva (free): https://canva.com
- Photoshop (paid): https://adobe.com/photoshop

**Image Optimization:**
- TinyPNG: https://tinypng.com
- Squoosh: https://squoosh.app

---

## 📞 NEED HELP?

**If you need design assistance:**

1. **DIY Option:**
   - Use Canva (free)
   - Search "Open Graph template"
   - Customize with RelationFlips branding

2. **Professional Option:**
   - Fiverr: $25-100 for OG image design
   - Upwork: $50-200 for professional design
   - 99designs: $200-500 for design contest

3. **Freelancer Brief:**
   - "Need 1200x630px Open Graph image"
   - "Brand: RelationFlips (relationship app)"
   - "Style: Modern, clean, warm, professional"
   - "Include logo and value proposition"
   - "Deliver: PNG, < 500KB, source files"

---

## 📌 PRIORITY

**Current Status:** ⚠️ Image file missing (but code is ready)
**Impact if not fixed:** Social shares will be generic
**Urgency:** Medium (before marketing campaigns)
**Time to fix:** 1-3 hours (design + optimize + upload)

---

**Next Step:** Create or commission `/public/og/main.png` (1200x630px)

---

**End of Open Graph Image Requirements**
