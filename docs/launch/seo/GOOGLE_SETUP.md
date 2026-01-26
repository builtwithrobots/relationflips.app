# Google Search Console Setup Guide

**Created:** 2026-01-26  
**Version:** 1.0.0  
**RelationFlips™** - Elite SEO Implementation

---

## 🎯 WHAT IS GOOGLE SEARCH CONSOLE?

Google Search Console (GSC) is a **free tool** that lets you:
- Tell Google your site exists (faster indexing)
- Monitor how Google crawls your site
- See which keywords you rank for
- Identify and fix crawling errors
- Track search performance over time

**Without GSC:** Google might take 3-6 months to find and index your site  
**With GSC:** Google indexes your site within days/weeks

**Time to Set Up:** 15 minutes  
**Cost:** FREE

---

## 📋 STEP-BY-STEP SETUP

### **Step 1: Create Google Search Console Account**

1. Go to: https://search.google.com/search-console
2. Click **"Start Now"**
3. Sign in with your Google account (create one if needed)

---

### **Step 2: Add Your Property**

**You'll see two options:**

#### **Option A: Domain Property (RECOMMENDED)**
- Verifies all subdomains and protocols (http/https)
- Requires DNS verification (slightly technical)
- **Use this if:** You want complete coverage

#### **Option B: URL Prefix Property**
- Verifies specific URL only (just HTTPS version)
- Easier verification via HTML file or meta tag
- **Use this if:** You want quick setup

**For RelationFlips, choose Option B (URL Prefix):**

1. Select **"URL prefix"**
2. Enter: `https://relationflips.app`
3. Click **"Continue"**

---

### **Step 3: Verify Ownership**

Google will show you **5 verification methods**. Pick the easiest:

#### **Method 1: HTML File Upload (RECOMMENDED - Easiest for Vercel)**

1. Download the verification HTML file (Google provides it)
2. Upload to your `public/` folder in your repository
3. Commit and push to GitHub
4. Vercel will deploy automatically
5. Verify file is accessible: `https://relationflips.app/google[xxxxx].html`
6. Click **"Verify"** in Google Search Console

**File location:**
```
public/
  ├── google[xxxxx].html  ← verification file
  ├── robots.txt
  └── sitemap.xml
```

#### **Method 2: HTML Meta Tag (Alternative)**

1. Google gives you a meta tag like:
   ```html
   <meta name="google-site-verification" content="xxxxx" />
   ```

2. Add to your `app/waitlist/page.tsx` metadata:
   ```typescript
   export const metadata: Metadata = {
     title: "...",
     description: "...",
     verification: {
       google: "xxxxx", // Your verification code
     },
   };
   ```

3. Deploy to Vercel
4. Click **"Verify"** in Google Search Console

#### **Method 3: Google Analytics (If You Have It)**

If you already use Google Analytics on your site:
1. Select **"Google Analytics"**
2. Google auto-verifies if you're the Analytics admin
3. Done

---

### **Step 4: Submit Your Sitemap**

Once verified:

1. In Google Search Console, go to **"Sitemaps"** (left sidebar)
2. Enter: `sitemap.xml`
3. Click **"Submit"**

**What happens:**
- Google starts crawling your pages within 24-48 hours
- You'll see indexing status in GSC dashboard
- Pages start appearing in search results over next 2-8 weeks

---

### **Step 5: Request Indexing (Optional - Speeds Up Process)**

To get indexed even faster:

1. Go to **"URL Inspection"** (top of GSC)
2. Enter: `https://relationflips.app/waitlist`
3. Click **"Request Indexing"**
4. Google prioritizes this page for crawling

**Do this for:**
- `/waitlist` (your main pre-launch page)
- `/privacy` (if it exists)

---

## 📊 MONITORING YOUR PROGRESS

### **Week 1-2: Crawling Phase**

**What to Check:**
1. Go to **"Coverage"** report
2. Look for "Valid" pages (should show `/waitlist`)
3. Check for errors (red indicators)

**Normal Status:**
- "Valid" pages: 1-2 (waitlist + legal pages)
- "Excluded" pages: Some (auth-required pages like /dashboard)
- "Errors": 0 (if you see errors, investigate)

---

### **Week 3-4: Indexing Phase**

**What to Check:**
1. Go to **"Performance"** report
2. Look for impressions (how many times your site appeared in search)
3. Look for clicks (how many people clicked)

**Normal Status:**
- Impressions: 10-50/day (mostly branded searches like "RelationFlips")
- Clicks: 0-5/day
- Position: 1-3 for branded keywords, 30-100 for generic keywords

---

### **Month 2-3: Ranking Phase**

**What to Check:**
1. **"Performance"** → **"Queries"** tab
2. See which keywords you're ranking for
3. Track position improvements over time

**Expected Keywords (by Month 3):**
- "RelationFlips" → Position 1-3
- "date night conversation cards" → Position 20-50
- "couples conversation cards" → Position 30-60

---

## 🚨 COMMON ISSUES & FIXES

### **Issue 1: "URL is not on Google"**

**Cause:** Page not indexed yet  
**Fix:** Request indexing via URL Inspection tool  
**Timeline:** Wait 3-7 days after request

---

### **Issue 2: "Sitemap could not be read"**

**Cause:** Sitemap file not accessible or has errors  
**Fix:** 
1. Test sitemap: `https://relationflips.app/sitemap.xml`
2. Verify it loads in browser
3. Check for XML syntax errors
4. Resubmit in GSC

---

### **Issue 3: "Server error (5xx)"**

**Cause:** Your site had downtime when Google tried to crawl  
**Fix:** 
1. Check Vercel deployment status
2. Validate site loads properly
3. Request re-crawling via "Validate Fix" in GSC

---

### **Issue 4: "Submitted URL blocked by robots.txt"**

**Cause:** Your robots.txt is blocking the URL  
**Fix:**
1. Check `public/robots.txt`
2. Make sure `/waitlist` is NOT in Disallow list
3. Resubmit sitemap

---

## 🎯 LAUNCH DAY CHANGES (FUTURE)

When you launch and move content from `/waitlist` to `/`:

### **Step 1: Update Sitemap**
1. Edit `public/sitemap.xml`
2. Change `/waitlist` to `/`
3. Update `lastmod` date
4. Deploy to Vercel

### **Step 2: Resubmit Sitemap**
1. Go to GSC **"Sitemaps"**
2. You'll see old sitemap
3. It auto-updates when Google re-crawls
4. Or remove and resubmit manually

### **Step 3: Request New URL Indexing**
1. URL Inspection: `https://relationflips.app/`
2. Click **"Request Indexing"**
3. This tells Google the homepage is now the main page

### **Step 4: Monitor 301 Redirect**
1. Wait 1-2 weeks
2. Check Coverage report
3. You should see:
   - `/` marked as "Valid"
   - `/waitlist` showing as "Redirect"
4. Rankings temporarily drop 5-10% (normal)
5. Full recovery within 4-8 weeks

---

## 📈 SUCCESS METRICS

### **Week 1: Verification Complete**
- ✅ Property verified
- ✅ Sitemap submitted
- ✅ No errors in Coverage report

### **Week 4: Initial Indexing**
- ✅ Pages indexed (Coverage shows "Valid")
- ✅ Branded impressions appearing (Performance report)
- ✅ 5-10 clicks/day from brand searches

### **Month 3: Keyword Rankings**
- ✅ Ranking for 10+ keywords
- ✅ Position 30-50 for "date night conversation cards"
- ✅ 50-100 impressions/day
- ✅ 10-25 clicks/day

### **Month 6: Established Presence**
- ✅ Ranking for 50+ keywords
- ✅ Position 10-20 for "date night conversation cards"
- ✅ 200-500 impressions/day
- ✅ 50-100 clicks/day

---

## 🔗 HELPFUL RESOURCES

**Google Search Console Help:**
- https://support.google.com/webmasters

**Google's SEO Starter Guide:**
- https://developers.google.com/search/docs/beginner/seo-starter-guide

**Google Search Central:**
- https://developers.google.com/search

**Sitemap Protocol:**
- https://www.sitemaps.org/protocol.html

---

## ✅ QUICK CHECKLIST

Before you start:
- [ ] Google account created
- [ ] Site deployed on Vercel at relationflips.app
- [ ] robots.txt in public folder
- [ ] sitemap.xml in public folder

Setup (15 min):
- [ ] Google Search Console account created
- [ ] Property added (URL prefix: https://relationflips.app)
- [ ] Ownership verified (HTML file or meta tag)
- [ ] Sitemap submitted
- [ ] Initial pages indexed (URL Inspection → Request Indexing)

Monitoring (ongoing):
- [ ] Check Coverage report weekly (look for errors)
- [ ] Check Performance report monthly (track rankings)
- [ ] Fix any crawl errors immediately
- [ ] Update sitemap when adding new pages

---

**You're now set up for elite-level SEO monitoring!** 🚀

Google will start crawling your site within 24-48 hours. Check back in 3-7 days to see your first indexed pages.
