# Launch Day SEO Migration Guide

**Created:** 2026-01-26  
**Version:** 1.0.0  
**RelationFlips™** - SEO-Safe Launch Strategy

---

## 🎯 WHAT THIS GUIDE DOES

When you're ready to launch, you'll move your waitlist content from `/waitlist` to `/` (homepage). This guide ensures you **don't lose the SEO authority** you've built over 3-6 months.

**Goal:** Transfer 90-95% of SEO rankings to the new homepage  
**Method:** 301 Permanent Redirect  
**Timeline:** Full SEO recovery in 4-8 weeks

---

## ⚠️ CRITICAL TIMING RULE

**DO NOT do this migration until:**
- ✅ `/waitlist` is ranking well (position 1-30 for target keywords)
- ✅ You have consistent organic traffic (50+ visitors/day)
- ✅ Google Search Console shows stable indexing (no errors)

**If you launch too early (before SEO matures):**
- You'll move a page that has no SEO authority yet
- Nothing to transfer = wasted effort

**Recommended Wait Time:** 3-6 months after SEO implementation

---

## 📋 PRE-MIGRATION CHECKLIST

Before you start the migration:

### **Check Google Search Console**

1. Go to **"Performance"** report
2. Verify you're getting impressions for:
   - "date night conversation cards"
   - "couples conversation cards"
   - "RelationFlips" (branded)

3. Go to **"Coverage"** report
4. Verify `/waitlist` shows as "Valid" (indexed)

5. Go to **"Performance"** → **"Pages"** tab
6. Confirm `/waitlist` is your top-performing page

**If any of these are NOT true, WAIT before migrating.**

---

### **Export Current Rankings (Baseline)**

1. In Google Search Console, go to **"Performance"**
2. Set date range to last 28 days
3. Click **"Export"** (top right)
4. Save as `pre-migration-rankings.csv`

**Why:** You'll compare this to post-migration performance to track recovery

---

### **Check for External Links**

1. In Google Search Console, go to **"Links"** (left sidebar)
2. Click **"Top linking sites"**
3. Note how many sites link to `/waitlist`

**If you have 10+ external links to /waitlist:**
- These are valuable SEO assets
- 301 redirect will transfer this authority to homepage

---

## 🚀 MIGRATION STEPS

### **Step 1: Move Content to Homepage**

**Copy the JSX content from waitlist to homepage:**

```typescript
// app/page.tsx
// Version: 5.0.0 - Launch Day Migration
// CHANGES: Moved waitlist content to homepage, removed redirect

import { HeroSection } from '@/components/landing/HeroSection';
import { FounderBanner } from '@/components/landing/FounderBanner';
import { ProblemSolution } from '@/components/landing/ProblemSolution';
import { ComparisonSection } from '@/components/landing/ComparisonSection';
import { FoundationsGrid } from '@/components/landing/FoundationsGrid';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { FinalCTA } from '@/components/landing/FinalCTA';
import type { Metadata } from 'next';

// COPY ALL METADATA FROM app/waitlist/page.tsx
export const metadata: Metadata = {
  title: "RelationFlips™ - Date Night Conversation Cards | VibeCheck Technology",
  description: "Transform date nights with psychology-backed conversation cards. Double the questions of physical decks with VibeCheck™ technology that prevents awkward moments. Never boring.",
  
  keywords: [
    "date night conversation cards",
    "date night question cards", 
    "conversation cards for couples",
    "relationship conversation cards",
    "psychology backed conversation cards",
    "smart conversation cards",
    "couples question cards"
  ],
  
  authors: [{ name: "RelationFlips" }],
  creator: "RelationFlips",
  publisher: "RelationFlips",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://relationflips.app/', // CHANGED from /waitlist
    siteName: 'RelationFlips',
    title: 'RelationFlips™ - Date Night Conversation Cards That Prevent Awkward Moments',
    description: 'Psychology-backed conversation cards with VibeCheck™ technology. Double the questions of physical decks. Transform date nights from boring to unforgettable.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RelationFlips - Smart Date Night Conversation Cards',
      },
    ],
  },
  
  twitter: {
    card: 'summary_large_image',
    title: 'RelationFlips™ - Date Night Conversation Cards',
    description: 'Psychology-backed conversation cards with VibeCheck™ technology. Double the questions of physical decks.',
    images: ['/images/og-image.png'],
    creator: '@relationflips',
  },
  
  alternates: {
    canonical: 'https://relationflips.app/', // CHANGED from /waitlist
  },
};

export default function HomePage() {
  // REMOVE any redirect logic
  
  // Schema.org Product markup
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "RelationFlips",
    "description": "Psychology-backed date night conversation cards with VibeCheck™ technology. Double the questions of physical decks with smart rotation that prevents repetition.",
    "brand": {
      "@type": "Brand",
      "name": "RelationFlips"
    },
    "category": "Relationship Intelligence Platform",
    "offers": {
      "@type": "Offer",
      "price": "24.99",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock", // CHANGED from PreOrder
      "url": "https://relationflips.app/"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "1",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      
      <main className="min-h-screen">
        {/* COPY ALL CONTENT FROM WAITLIST PAGE */}
        <HeroSection />
        <FounderBanner />
        <ProblemSolution />
        <ComparisonSection />
        <FoundationsGrid />
        <FeaturesSection />
        <FinalCTA />
      </main>
    </>
  );
}
```

---

### **Step 2: Set Up 301 Redirect on Old Waitlist Page**

**Update the waitlist page to redirect to homepage:**

```typescript
// app/waitlist/page.tsx
// Version: 5.0.0 - Launch Day Redirect
// CHANGES: Permanent redirect to homepage (transfers SEO authority)

import { redirect } from 'next/navigation';

export default function WaitlistPage() {
  // 301 Permanent Redirect - tells Google this page has moved permanently
  // This transfers ~90-95% of SEO authority to the new location
  redirect('/', 301);
}
```

**Why 301 (not 302):**
- 301 = **Permanent** redirect (transfers SEO authority)
- 302 = **Temporary** redirect (does NOT transfer SEO authority)
- Always use 301 for SEO migrations

---

### **Step 3: Update Sitemap**

**Edit `public/sitemap.xml`:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <!-- CHANGED: Homepage is now primary page -->
  <url>
    <loc>https://relationflips.app/</loc>
    <lastmod>2026-XX-XX</lastmod> <!-- UPDATE to launch date -->
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>

  <!-- REMOVED: /waitlist is no longer listed (redirects to /) -->
  
  <!-- Legal pages remain the same -->
  <url>
    <loc>https://relationflips.app/privacy</loc>
    <lastmod>2026-XX-XX</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>

  <!-- ADD: New product pages -->
  <url>
    <loc>https://relationflips.app/pricing</loc>
    <lastmod>2026-XX-XX</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>

</urlset>
```

---

### **Step 4: Deploy Changes**

1. Commit all changes to GitHub
2. Push to main branch
3. Vercel auto-deploys
4. Wait for deployment to complete (2-3 minutes)

---

### **Step 5: Verify Redirect Works**

**Test the redirect:**

1. Open incognito browser window
2. Go to: `https://relationflips.app/waitlist`
3. Confirm it redirects to: `https://relationflips.app/`
4. Check browser network tab (F12 → Network)
5. Confirm you see **301 Moved Permanently** status

**If redirect doesn't work:**
- Check deployment logs in Vercel
- Verify code is correct in waitlist/page.tsx
- Clear browser cache and try again

---

### **Step 6: Update Google Search Console**

**Resubmit Sitemap:**

1. Go to Google Search Console
2. Navigate to **"Sitemaps"**
3. Your old sitemap will still be listed
4. Click **"Refresh"** or remove and resubmit
5. Google will re-crawl within 24-48 hours

**Request Indexing for Homepage:**

1. Go to **"URL Inspection"** (top of GSC)
2. Enter: `https://relationflips.app/`
3. Click **"Request Indexing"**
4. Google prioritizes crawling this page

**Check Redirect Recognition:**

1. In URL Inspection, check: `https://relationflips.app/waitlist`
2. Google should show: "URL is a redirect"
3. Target: `https://relationflips.app/`

**If Google doesn't recognize redirect within 7 days:**
- Request indexing for both URLs
- Wait another week
- Contact Google Search Central support if still not working

---

## 📊 POST-MIGRATION MONITORING

### **Week 1: Validation Phase**

**Daily Checks:**

1. **Coverage Report** (GSC)
   - `/` should show as "Valid" (indexed)
   - `/waitlist` should show as "Redirect"
   - No new errors

2. **Performance Report** (GSC)
   - Traffic might drop 10-20% initially (normal)
   - Impressions should stay relatively stable
   - Clicks might dip slightly

**Expected Status:**
- ✅ Homepage indexed
- ✅ Redirect recognized
- ⚠️ Rankings drop 5-15% (temporary)

---

### **Week 2-4: Recovery Phase**

**Weekly Checks:**

1. **Performance → Queries**
   - Track "date night conversation cards" position
   - Should stabilize within 2-4 weeks
   - May drop from position 15 → 20, then recover to 12-15

2. **Performance → Pages**
   - `/` should be climbing in clicks/impressions
   - `/waitlist` should show declining traffic (redirecting)

**Expected Status:**
- ✅ Rankings stabilizing
- ✅ 70-80% of original traffic recovered
- ⚠️ Some keyword fluctuations (normal)

---

### **Week 5-8: Full Recovery Phase**

**Weekly Checks:**

1. **Compare to Pre-Migration Baseline**
   - Open your `pre-migration-rankings.csv`
   - Export current Performance data
   - Compare keyword positions

2. **Look for Growth**
   - You should be back to pre-migration levels
   - Possibly better (homepage has more authority than subpage)

**Expected Status:**
- ✅ 90-100% of rankings recovered
- ✅ Traffic back to pre-migration levels or higher
- ✅ All keywords stable

---

## 🚨 TROUBLESHOOTING

### **Problem 1: Rankings Dropped >30%**

**Cause:** Google hasn't recognized the redirect yet  
**Fix:**
1. Verify redirect is 301 (not 302)
2. Re-request indexing in GSC for both URLs
3. Check robots.txt isn't blocking homepage
4. Wait another 2 weeks

---

### **Problem 2: Homepage Not Indexed After 2 Weeks**

**Cause:** Crawling backlog or technical issue  
**Fix:**
1. URL Inspection → Request Indexing
2. Check Coverage report for errors
3. Verify sitemap lists homepage correctly
4. Check page loads properly (no 500 errors)

---

### **Problem 3: Traffic Dropped >50%**

**Cause:** Possible technical issue or algorithm update  
**Fix:**
1. Check Vercel deployment logs (any downtime?)
2. Test site loads fast (<2 seconds)
3. Verify all images/assets load
4. Check Google Search Central blog for algorithm updates
5. Compare to competitors (industry-wide issue?)

---

### **Problem 4: Waitlist Still Indexed (Not Redirecting)**

**Cause:** Google hasn't re-crawled yet  
**Fix:**
1. Request indexing for `/waitlist` in GSC
2. Google will see redirect and update index
3. Can take 2-4 weeks for full update

---

## ✅ SUCCESS CRITERIA

**After 8 weeks, you should see:**

- ✅ Homepage ranking for all target keywords
- ✅ Traffic equal to or better than pre-migration
- ✅ `/waitlist` showing as redirect in GSC
- ✅ No coverage errors
- ✅ Improved click-through rates (homepage more authoritative)

---

## 📈 EXPECTED TIMELINE

```
Week 1:  Rankings drop 10-20% → Normal
Week 2:  Rankings stabilize → Recovery begins
Week 4:  Rankings 80% recovered → On track
Week 8:  Rankings 95%+ recovered → Success
```

**If recovery takes longer than 8 weeks:**
- Check for technical issues
- Verify redirect is working
- Ensure no Google penalties (Manual Actions in GSC)
- Consider consulting SEO expert

---

## 💡 PRO TIPS

### **Preserve URL Structure**

If you have other important pages:
- `/pricing` → Keep same URL
- `/features` → Keep same URL
- `/blog/post-title` → Keep same URL

**Never change URLs unless absolutely necessary.**

---

### **Build New Pages Strategically**

After migration, add new pages to sitemap:
- `/pricing` (priority 0.8)
- `/features` (priority 0.7)
- `/testimonials` (priority 0.5)

This expands your SEO footprint.

---

### **Monitor Competitors**

After migration:
1. Search "date night conversation cards" weekly
2. Note your position vs competitors
3. If competitors surge, analyze their changes
4. Adjust your SEO strategy accordingly

---

## 🎯 FINAL CHECKLIST

Before migration:
- [ ] `/waitlist` is ranking well (position 1-30)
- [ ] Consistent organic traffic (50+ visitors/day)
- [ ] Pre-migration rankings exported
- [ ] External links verified in GSC

During migration:
- [ ] Content moved to homepage (app/page.tsx)
- [ ] Metadata copied to homepage
- [ ] 301 redirect set up on /waitlist
- [ ] Sitemap updated (removed /waitlist, added /)
- [ ] Changes deployed to Vercel
- [ ] Redirect tested and verified (301 status)

After migration:
- [ ] Sitemap resubmitted to GSC
- [ ] Homepage indexing requested
- [ ] Redirect recognized by Google
- [ ] Coverage report shows no errors
- [ ] Performance monitored weekly for 8 weeks

---

**You're ready for a SEO-safe launch!** 🚀

Remember: Rankings will dip temporarily (10-20%), but recover within 4-8 weeks. This is normal and expected. Stay patient and monitor weekly.
