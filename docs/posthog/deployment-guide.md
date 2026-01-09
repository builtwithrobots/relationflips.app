# PostHog + Session Recordings Deployment Guide

**Version:** 1.0.0  
**Created:** 2026-01-09  
**Status:** Production Ready  
**Estimated Time:** 1-2 hours

---

## 🎯 What You're Deploying

1. **PostHog Analytics** - Track user behavior and feature usage
2. **Session Recordings** - Watch how users interact with RelationFlips
3. **Cookie Consent Banner** - Privacy-compliant toast corner notification
4. **Privacy Policy Update** - Session recording disclosure
5. **Event Tracking** - Key user action monitoring

---

## ✅ Pre-Deployment Checklist

- [x] PostHog account created (posthog.com)
- [x] API key obtained: `phc_piIyKla2IXZGLtByL3EJtWCa1N6jqV9A2zOQp9E3Izg`
- [x] Host URL confirmed: `https://us.i.posthog.com`
- [ ] Environment variables added to Vercel
- [ ] PostHog provider integrated into app
- [ ] Cookie consent banner added
- [ ] Privacy policy updated
- [ ] Event tracking implemented
- [ ] Testing completed

---

## 📦 Step 1: Install PostHog SDK

**If not already installed, run:**

```bash
npm install posthog-js
```

**Verify in package.json:**
```json
{
  "dependencies": {
    "posthog-js": "^1.96.1" // or latest version
  }
}
```

---

## 🔐 Step 2: Add Environment Variables to Vercel

### Via Vercel Dashboard:

1. Go to: https://vercel.com/your-project/settings/environment-variables

2. Add these two variables:

```
NEXT_PUBLIC_POSTHOG_KEY=phc_piIyKla2IXZGLtByL3EJtWCa1N6jqV9A2zOQp9E3Izg
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
```

3. Select environments:
   - ✅ Production
   - ✅ Preview
   - ✅ Development

4. Click "Save"

### Verify in Local .env.local:

Create `/home/claude/.env.local` (if it doesn't exist):

```
NEXT_PUBLIC_POSTHOG_KEY=phc_piIyKla2IXZGLtByL3EJtWCa1N6jqV9A2zOQp9E3Izg
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
```

---

## 🏗️ Step 3: Integrate PostHog Provider

### File: `app/layout.tsx`

**Add PostHog Provider to your root layout:**

```typescript
// File: app/layout.tsx
import { PostHogProvider } from './providers/posthog-provider'
import { CookieConsent } from '@/components/cookie-consent'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClerkProvider>
          <PostHogProvider>
            {children}
            <CookieConsent />
          </PostHogProvider>
        </ClerkProvider>
      </body>
    </html>
  )
}
```

**Key changes:**
1. Import `PostHogProvider` from your providers
2. Wrap `{children}` with `<PostHogProvider>`
3. Add `<CookieConsent />` at the end (shows banner)

---

## 🍪 Step 4: Deploy Cookie Consent Banner

**File location:** `/components/cookie-consent.tsx` ✅ (already created)

**What it does:**
- Shows toast corner banner on first visit
- Lets users accept/decline session recordings
- Saves preference to localStorage
- Respects "Do Not Track" browser settings
- Auto-dismisses if user declines

**No additional setup needed** - it's automatically rendered in layout.tsx

---

## 📄 Step 5: Update Privacy Policy

### File: `app/privacy/page.tsx`

**Add the new section 6 about cookies and session recordings:**

1. Open `/docs/privacy-policy-session-recordings-section.md` (created in this session)
2. Copy the entire section
3. Insert into `app/privacy/page.tsx` after "Section 5: How We Use Your Information"
4. Renumber all following sections (old 6 → 7, old 7 → 8, etc.)

**Update metadata:**
```typescript
export const metadata = {
  title: 'Privacy Policy | RelationFlips',
  description: 'Privacy Policy including session recordings disclosure'
};
```

**Update "Last Updated" date:**
```tsx
<p className="text-sm text-gray-500 mb-8">
  Last Updated: January 9, 2026 | Version 3.0
</p>
```

---

## 📊 Step 6: Add Event Tracking to Key Pages

**File:** `/lib/analytics/events.ts` ✅ (already exists)

### Example: Track Session Started

**In your session page component:**

```typescript
// File: app/sessions/page.tsx (or wherever you handle sessions)
import { trackSessionStarted } from '@/lib/analytics/events';

function SessionPage() {
  const handleStartSession = (foundation: string, vibe: string) => {
    // Track the event
    trackSessionStarted({
      foundation,
      vibe: vibe as 'chill' | 'spicy' | 'wild',
      mode: 'host_guest',
      question_count: selectedQuestions.length,
    });
    
    // ... rest of your session logic
  };
  
  return (
    // Your component JSX
  );
}
```

### Example: Track Book Clicked

**In your book card component:**

```typescript
// File: components/books/book-card.tsx (or similar)
import { trackBookRecommendationClicked } from '@/lib/analytics/events';

function BookCard({ book }) {
  const handleClick = () => {
    trackBookRecommendationClicked({
      book_title: book.title,
      book_id: book.id,
      foundation: book.foundation,
      vibe: book.vibe,
      source: 'browse',
    });
    
    // Navigate to book details
  };
  
  return (
    <div onClick={handleClick}>
      {/* Your book card JSX */}
    </div>
  );
}
```

### Priority Events to Add First:

1. **User Journey:**
   - `trackSignupCompleted` (after Clerk signup)
   - `trackOnboardingCompleted` (after intro flow)

2. **Core Engagement:**
   - `trackSessionStarted` (when user starts FlipSession)
   - `trackQuestionAnswered` (each question answered)
   - `trackSessionCompleted` (session finished)

3. **Monetization:**
   - `trackStandardPurchaseClicked` (checkout button)
   - `trackStandardPurchaseCompleted` (after Stripe success)
   - `trackPlusSubscriptionCreated` (Plus signup)

4. **Affiliate:**
   - `trackBookRecommendationClicked` (book card clicked)
   - `trackAmazonLinkClicked` (Amazon/Audible link)

---

## 🚀 Step 7: Deploy to Production

### GitHub Commit:

```bash
# Add all files
git add .

# Commit with descriptive message
git commit -m "feat: Add PostHog analytics with session recordings and cookie consent"

# Push to main (triggers Vercel deploy)
git push origin main
```

### Verify Deployment:

1. **Vercel Dashboard:**
   - Go to: https://vercel.com/your-project
   - Wait for "Building..." → "Ready"
   - Click "Visit" to see live site

2. **Check Environment Variables:**
   - Settings → Environment Variables
   - Verify both PostHog vars are set

---

## ✅ Step 8: Testing Checklist

### Test Cookie Consent Banner:

1. **Visit site in incognito mode:**
   - [ ] Banner appears after 2 seconds
   - [ ] Positioned in bottom-right corner
   - [ ] Coral/teal branding looks good
   - [ ] "Accept" button works
   - [ ] "Decline" button works
   - [ ] Close (X) button works
   - [ ] Banner doesn't show again after choice

2. **Test localStorage:**
   - Open DevTools → Application → Local Storage
   - Look for `rf-cookie-consent` key
   - Value should be `accepted` or `declined`

### Test PostHog Integration:

1. **Check PostHog Dashboard:**
   - Go to: https://us.posthog.com
   - Navigate to: Events → Live Events
   - Should see real-time events appearing

2. **Verify Session Recordings:**
   - PostHog → Session Replay
   - Should see new recordings (if you accepted cookies)
   - Click a recording to watch playback
   - Verify typed text is masked

3. **Test Event Tracking:**
   - Perform actions on your site (start session, click book, etc.)
   - Check PostHog → Events
   - Look for your custom events (e.g., `session_started`)

### Test Privacy Features:

1. **Verify Masking:**
   - Watch a session recording in PostHog
   - Type in a question answer field
   - Recording should show `***` instead of text
   - Partner names should be masked
   - Voice transcripts should be hidden

2. **Test Opt-Out:**
   - Clear cookies (DevTools → Application → Clear site data)
   - Revisit site
   - Click "Decline" on banner
   - Verify no recordings appear in PostHog

3. **Test Do Not Track:**
   - Enable DNT in browser settings
   - Clear cookies and revisit site
   - Session recordings should not start

---

## 📊 Step 9: Configure PostHog Dashboard

### Create Key Dashboards:

1. **User Journey Funnel:**
   ```
   Signup → Onboarding → First Session → Second Session → Purchase
   ```

2. **Engagement Dashboard:**
   - Sessions started (daily/weekly)
   - Questions answered
   - Foundations used
   - Vibe distribution

3. **Monetization Dashboard:**
   - Trial starts
   - Standard purchases
   - Plus subscriptions
   - Conversion rates

4. **Affiliate Dashboard:**
   - Books clicked
   - Amazon links clicked
   - Click-through rate by foundation

### Set Up Alerts:

1. **Error Spike Alert:**
   - Trigger: More than 10 errors in 1 hour
   - Action: Email notification

2. **Conversion Drop Alert:**
   - Trigger: Conversion rate drops >20%
   - Action: Slack notification

---

## 🎯 Step 10: Watch First Sessions

### Immediate Actions:

1. **Watch 10-20 session recordings:**
   - Look for UX friction points
   - Identify confusing navigation
   - Note rage clicks (repeated clicking = frustration)
   - See mobile vs desktop patterns

2. **Document Issues:**
   - Create GitHub issues for bugs found
   - Screenshot confusing interactions
   - Note timestamp of issues in recordings

3. **Quick Wins:**
   - Fix obvious button placement issues
   - Adjust mobile tap targets
   - Clarify confusing copy
   - Improve loading states

---

## 🔍 Monitoring & Maintenance

### Daily:
- [ ] Check PostHog for error spikes
- [ ] Review 2-3 session recordings
- [ ] Monitor key conversion metrics

### Weekly:
- [ ] Analyze funnel drop-off points
- [ ] Review feature adoption rates
- [ ] Check affiliate click-through rates
- [ ] Identify UX improvements from recordings

### Monthly:
- [ ] Deep dive into user behavior patterns
- [ ] A/B test hypotheses from session data
- [ ] Report insights to stakeholders
- [ ] Archive old recordings (auto-deleted at 90 days)

---

## 🚨 Troubleshooting

### Issue: Events not appearing in PostHog

**Solution:**
1. Verify environment variables are set in Vercel
2. Check browser console for PostHog errors
3. Ensure API key is correct
4. Wait 5 minutes for events to propagate

### Issue: Session recordings not showing

**Solution:**
1. Verify user accepted cookies (not declined)
2. Check user doesn't have DNT enabled
3. Ensure `session_recording` config in provider
4. Check PostHog project settings → Session Replay enabled

### Issue: Cookie banner not appearing

**Solution:**
1. Check `localStorage.getItem('rf-cookie-consent')` is null
2. Clear localStorage and try again
3. Verify `<CookieConsent />` added to layout.tsx
4. Check browser console for React errors

### Issue: All text visible in recordings (not masked)

**Solution:**
1. Verify `maskAllInputs: true` in posthog-provider.tsx
2. Add `data-sensitive` or CSS class to sensitive elements
3. Check PostHog session replay settings
4. Wait for next recording (current one already captured)

---

## 📈 Success Metrics

### Week 1:
- [ ] 100+ events captured
- [ ] 20+ session recordings reviewed
- [ ] 2-3 UX improvements shipped
- [ ] No privacy complaints

### Month 1:
- [ ] Conversion funnel mapped
- [ ] 5+ UX friction points fixed
- [ ] A/B test running
- [ ] Session recording insights documented

### Quarter 1:
- [ ] 15%+ conversion improvement
- [ ] Feature adoption tracked
- [ ] User behavior patterns documented
- [ ] Data-driven product roadmap

---

## 📞 Support

**PostHog Issues:**
- Docs: https://posthog.com/docs
- Support: support@posthog.com
- Community: https://posthog.com/community

**RelationFlips Issues:**
- Create GitHub issue
- Tag with `analytics` label
- Include PostHog event screenshot

---

## ✅ Deployment Complete!

Once you've completed all steps, you'll have:

- ✅ Full analytics tracking
- ✅ Session recordings with privacy protection
- ✅ Cookie consent compliance
- ✅ Updated privacy policy
- ✅ Event tracking infrastructure
- ✅ Dashboard monitoring setup

**Next:** Watch your first 50 session recordings and document insights! 🎉

---

**Version History:**

- **1.0.0** (2026-01-09): Initial deployment guide
