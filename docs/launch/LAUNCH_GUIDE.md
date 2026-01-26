# RelationFlips Launch Guide

## Overview

This guide walks you through the complete process of launching RelationFlips from the pre-release waitlist campaign to the live production application.

**Current State**: Pre-release with gated access
- ✅ Everyone can view `/waitlist` landing page and sign up via Clerk
- ✅ Authenticated non-admin users can access `/launch-updates` to see waitlist status
- ✅ Only admin users can access the full site (`/`, `/dashboard`, `/pricing`, etc.)
- ⚠️ IP whitelist partially deprecated (removed from header 2026-01-26, still in middleware)

**Target State**: Full production application accessible to all authenticated users

---

## Table of Contents

1. [Pre-Launch Checklist](#pre-launch-checklist)
2. [Launch Process](#launch-process)
3. [Post-Launch Verification](#post-launch-verification)
4. [Rollback Plan](#rollback-plan)
5. [Monitoring & Support](#monitoring--support)

---

## Pre-Launch Checklist

### 1. Content & Design ✅

- [ ] All landing page components reviewed and approved
- [ ] Copy/messaging finalized (no typos, correct branding)
- [ ] All images optimized (WebP, compressed)
- [ ] Mobile responsiveness tested on real devices
- [ ] Accessibility audit completed (WCAG 2.1 AA)
- [ ] Browser compatibility verified (Chrome, Safari, Firefox, Edge)

### 2. Functionality ✅

- [ ] All CTAs tested (Join Waitlist, navigation, etc.)
- [ ] Clerk authentication flows working
- [ ] Email notifications configured and tested
- [ ] Redirect URLs verified (sign-up → /waitlist)
- [ ] Error pages tested (404, 500)
- [ ] Form validation working correctly
- [ ] Cookie consent functional

### 3. Backend & Database ✅

- [ ] Database migrations completed
- [ ] Supabase RLS policies reviewed
- [ ] API endpoints tested with production data
- [ ] Rate limiting configured
- [ ] Database backups automated and verified
- [ ] Connection pooling configured

### 4. Security ✅

- [ ] Environment variables secured (no secrets in code)
- [ ] HTTPS enforced across all routes
- [ ] CORS policies configured correctly
- [ ] CSP headers implemented
- [ ] SQL injection prevention verified
- [ ] XSS protection enabled
- [ ] CSRF tokens implemented (Clerk handles this)
- [ ] Sensitive data encrypted at rest
- [ ] Security headers configured (see below)

### 5. Performance ✅

- [ ] Lighthouse score >90 (Performance, Best Practices)
- [ ] Core Web Vitals passing (LCP, FID, CLS)
- [ ] Images lazy-loaded
- [ ] Bundle size optimized (<200KB initial)
- [ ] CDN configured (Vercel Edge Network)
- [ ] Database queries optimized (indexes added)
- [ ] API response times <500ms
- [ ] Caching strategy implemented

### 6. Analytics & Monitoring ✅

- [ ] PostHog/Google Analytics configured
- [ ] Error tracking setup (Sentry/LogRocket)
- [ ] Uptime monitoring enabled (Vercel, UptimeRobot)
- [ ] Performance monitoring active
- [ ] Conversion tracking implemented
- [ ] User behavior tracking configured
- [ ] Custom events defined and tested

### 7. Legal & Compliance ✅

- [ ] Privacy Policy published and accessible
- [ ] Terms of Service published and accessible
- [ ] Cookie consent banner functional
- [ ] GDPR compliance verified (if EU users)
- [ ] CCPA compliance verified (if CA users)
- [ ] Data retention policies documented
- [ ] User data export/deletion flows tested

### 8. Email & Communications ✅

- [ ] Transactional emails tested (welcome, verification)
- [ ] Email templates mobile-responsive
- [ ] Unsubscribe links functional
- [ ] Email deliverability tested (not in spam)
- [ ] Support email address monitored
- [ ] Social media accounts active

### 9. Payment & Billing (If Applicable) 💰

- [ ] Stripe/payment processor configured
- [ ] Subscription plans created
- [ ] Webhook endpoints tested
- [ ] Failed payment handling tested
- [ ] Refund process documented
- [ ] Invoice generation working
- [ ] Tax calculation configured

### 10. Content Management ✅

- [ ] All 12 foundations documented
- [ ] Question library reviewed for quality
- [ ] Inappropriate content filtered
- [ ] Content moderation system in place
- [ ] User-generated content guidelines published

---

## Launch Process

### Phase 1: Pre-Launch (1-2 Days Before)

#### 1.1 Database Preparation

```bash
# 1. Create production database backup
# (Supabase handles this automatically, verify in dashboard)

# 2. Run final migrations
npm run db:migrate

# 3. Seed production data (if needed)
npm run db:seed:prod
```

#### 1.2 Environment Variables Review

**Remove Pre-Release Variables:**
```bash
# Remove IP whitelist (no longer used)
# Delete this variable from Vercel dashboard

# Verify Clerk production keys
CLERK_SECRET_KEY=sk_live_... # Must be LIVE key
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_... # Must be LIVE key

# Update redirect URLs for production
NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/dashboard

# Verify PostHog production key
NEXT_PUBLIC_POSTHOG_KEY=phc_...
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
```

**Add Production-Only Variables:**
```bash
# Analytics
NEXT_PUBLIC_GA_TRACKING_ID=G-...

# Error tracking
NEXT_PUBLIC_SENTRY_DSN=https://...

# API rate limiting
RATE_LIMIT_MAX_REQUESTS=100
RATE_LIMIT_WINDOW_MS=60000
```

#### 1.3 Update ConditionalHeader/Footer

**Current Implementation:**

```typescript
// components/ConditionalHeader.tsx (CURRENT PRE-RELEASE CODE)
export function ConditionalHeader({ isAdmin }: ConditionalHeaderProps) {
  const pathname = usePathname();

  const hideHeader = pathname?.startsWith('/dashboard') ||
                     pathname?.startsWith('/sign-in') ||
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked') ||
                     pathname?.startsWith('/rfadmin') ||
                     pathname?.startsWith('/flip-session');

  if (hideHeader) {
    return null;
  }

  // Shows PreReleaseHeader on /waitlist and /launch-updates for non-admin users
  const showPreReleaseHeader = (pathname === '/waitlist' || pathname === '/launch-updates') && !isAdmin;

  if (showPreReleaseHeader) {
    return <PreReleaseHeader />;
  }

  return <Header isAdmin={isAdmin} />;
}
```

**Option A: Disable Pre-Release Header/Footer** (Recommended)

```typescript
// components/ConditionalHeader.tsx (FOR LAUNCH)
export function ConditionalHeader({ isAdmin }: ConditionalHeaderProps) {
  const pathname = usePathname();

  const hideHeader = pathname?.startsWith('/dashboard') ||
                     pathname?.startsWith('/sign-in') ||
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked') ||
                     pathname?.startsWith('/rfadmin') ||
                     pathname?.startsWith('/flip-session');

  if (hideHeader) {
    return null;
  }

  // LAUNCH: Set to false to disable pre-release header
  const showPreReleaseHeader = false;

  if (showPreReleaseHeader) {
    return <PreReleaseHeader />;
  }

  return <Header isAdmin={isAdmin} />;
}
```

```typescript
// components/ConditionalFooter.tsx (FOR LAUNCH)
export function ConditionalFooter({ isAdmin }: ConditionalFooterProps) {
  const pathname = usePathname();

  const hideFooter = pathname?.startsWith('/dashboard') ||
                     pathname?.startsWith('/sign-in') ||
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked') ||
                     pathname?.startsWith('/rfadmin') ||
                     pathname?.startsWith('/flip-session');

  if (hideFooter) {
    return null;
  }

  // LAUNCH: Set to false to disable pre-release footer
  const showPreReleaseFooter = false;

  if (showPreReleaseFooter) {
    return <PreReleaseFooter />;
  }

  return <Footer />;
}
```

**Option B: Remove Pre-Release Components Entirely**

```typescript
// components/ConditionalHeader.tsx (ALTERNATIVE)
export function ConditionalHeader({ isAdmin }: ConditionalHeaderProps) {
  const pathname = usePathname();

  const hideHeader = pathname?.startsWith('/dashboard') ||
                     pathname?.startsWith('/sign-in') ||
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked') ||
                     pathname?.startsWith('/rfadmin') ||
                     pathname?.startsWith('/flip-session');

  if (hideHeader) {
    return null;
  }

  return <Header isAdmin={isAdmin} />;
}
```

#### 1.4 Update Middleware Access Control (middleware.ts)

**Critical:** The middleware currently restricts most routes to admin-only access. For launch, you need to remove these restrictions.

**Current Pre-Release Restrictions:**

```typescript
// middleware.ts (CURRENT PRE-RELEASE CODE)

// 1. Non-admins visiting / are redirected to /waitlist (lines 88-123)
if (pathname === '/') {
  if (!userId) {
    return NextResponse.redirect(new URL('/waitlist', request.url));
  }
  // Check if admin...
  if (!isAdmin) {
    return NextResponse.redirect(new URL('/waitlist', request.url));
  }
}

// 2. IP whitelist check for /launch-updates (lines 126-150)
if (isLaunchUpdatesRoute(request)) {
  if (!userId) {
    // Check IP whitelist and allow unauthenticated access...
  }
}

// 3. Admin-only restriction for all other routes (lines 193-198)
if (!isAdmin) {
  return NextResponse.redirect(new URL('/launch-updates', request.url));
}
```

**For Launch - Remove These Restrictions:**

```typescript
// middleware.ts (FOR LAUNCH)

// Step 1: Remove the special case for / redirect (DELETE lines 88-123)
// Just let / be handled like any other public route

// Step 2: Remove IP whitelist logic for /launch-updates (DELETE lines 126-150)
// /launch-updates should just require authentication like other routes

// Step 3: Remove admin-only restriction (DELETE lines 193-198)
// DELETE THIS BLOCK:
// if (!isAdmin) {
//   return NextResponse.redirect(new URL('/launch-updates', request.url));
// }

// Step 4: Update public routes to include marketing pages
const isPublicRoute = createRouteMatcher([
  '/',                    // Homepage now public
  '/waitlist',            // Keep for historical access
  '/pricing',             // Add marketing pages
  '/about',               // Add if you have this
  '/features',            // Add if you have this
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/webhooks(.*)',
  // Remove: '/api/auth/ip-check' - no longer needed
]);

// Step 5: Remove IP whitelist environment variable
// Delete IP_WHITELIST from Vercel dashboard
```

**After these changes:**
- ✅ Unauthenticated users can access public marketing pages
- ✅ Authenticated users (admin or not) can access the app
- ✅ No more redirects to `/waitlist` or `/launch-updates`
- ✅ Clean, production-ready access control

#### 1.5 Update Landing Page (/app/page.tsx)

**Replace pre-release landing page with production homepage:**

```typescript
// app/page.tsx
// Option 1: Keep waitlist components but update messaging
// Option 2: Replace with full product showcase
// Option 3: Create new production landing page

// Decision: [Choose based on your launch strategy]
```

**Recommended Approach:**
1. Keep existing modular components
2. Update messaging from "Join Waitlist" → "Get Started"
3. Change CTAs to "Start Free Trial" or "Sign Up Now"
4. Remove "First 100 Founders" banner
5. Update copy from future tense → present tense

#### 1.6 Deploy to Staging

```bash
# 1. Create staging environment
vercel env pull .env.staging

# 2. Test staging deployment
vercel --env=staging

# 3. Run smoke tests on staging
npm run test:e2e:staging

# 4. Verify all critical flows:
#    - Sign up → email verification → dashboard
#    - FlipSession creation and completion
#    - Payment processing (if applicable)
#    - Password reset flow
```

### Phase 2: Launch Day 🚀

#### 2.1 Morning Pre-Launch (6-8 hours before)

**1. Final Code Review**
```bash
# Pull latest from main branch
git checkout main
git pull origin main

# Verify no breaking changes
npm run build
npm run test

# Check for console errors
npm run lint
```

**2. Database Final Check**
```bash
# Verify migrations are current
npm run db:status

# Create final backup
# (Handled by Supabase automatically)
```

**3. DNS & Domain Verification**
```bash
# Verify DNS records
dig relationflips.app
dig www.relationflips.app

# Check SSL certificate
curl -I https://relationflips.app

# Verify redirects
curl -I http://relationflips.app # Should redirect to HTTPS
curl -I http://www.relationflips.app # Should redirect to main domain
```

#### 2.2 Launch Deployment

**1. Merge Launch Changes**
```bash
# Create launch branch
git checkout -b launch/production-v1

# Make changes from Phase 1.3 and 1.4
# Commit changes
git add .
git commit -m "Launch: Enable production header/footer and update landing page"

# Create PR and get approval
gh pr create --title "Launch: Production v1" --body "Launching RelationFlips to production"

# Merge to main
gh pr merge --squash
```

**2. Deploy to Production**
```bash
# Option A: Vercel Dashboard
# - Go to Vercel dashboard
# - Click "Deploy" on main branch
# - Wait for build to complete
# - Verify deployment URL

# Option B: CLI
vercel --prod

# Option C: Automatic (if CI/CD configured)
# - Push to main triggers automatic deployment
git push origin main
```

**3. Verify Deployment**
```bash
# Check deployment status
vercel ls

# Verify site is live
curl -I https://relationflips.app

# Check health endpoint (if you have one)
curl https://relationflips.app/api/health
```

#### 2.3 Smoke Testing (30 minutes)

**Critical User Flows:**

1. **Anonymous User Journey**
   - [ ] Visit homepage
   - [ ] Navigate to features section
   - [ ] Click "Get Started"
   - [ ] Complete sign-up flow
   - [ ] Verify email
   - [ ] Land on dashboard

2. **Authenticated User Journey**
   - [ ] Sign in with existing account
   - [ ] Start FlipSession
   - [ ] Complete card flip
   - [ ] View library
   - [ ] Access pricing page
   - [ ] Update profile

3. **Payment Flow** (If Applicable)
   - [ ] Select subscription plan
   - [ ] Enter payment details (use test mode)
   - [ ] Complete checkout
   - [ ] Verify subscription active
   - [ ] Check email confirmation

4. **Mobile Testing**
   - [ ] Repeat critical flows on mobile
   - [ ] Test responsive design
   - [ ] Verify touch interactions

#### 2.4 Monitor Launch

**Real-Time Monitoring:**

```bash
# Watch Vercel deployment logs
vercel logs --follow

# Monitor error rate (Sentry dashboard)
# - Open Sentry dashboard
# - Watch for spikes in error rate

# Track analytics (PostHog/GA)
# - Monitor real-time users
# - Track conversion events
# - Watch for drop-offs
```

**Key Metrics to Watch (First 24 Hours):**
- Sign-up conversion rate
- Error rate (<1% acceptable)
- Average response time (<500ms)
- Bounce rate (<40% acceptable)
- Core Web Vitals (all green)

### Phase 3: Post-Launch (24-48 Hours)

#### 3.1 Notify Waitlist Users

**Email Campaign:**
```
Subject: 🎉 RelationFlips is Live!

Hi [Name],

We're thrilled to announce that RelationFlips is officially live!

As a founding member, you now have full access to:
✅ FlipSession™ - Interactive conversation sessions
✅ 12 Relationship Foundations
✅ [List key features]
✅ Exclusive founder pricing (40% off forever)

[CTA Button: Start Your First Session]

Thank you for being part of our journey.

The RelationFlips Team
```

**Notify Methods:**
1. Email blast to all waitlist users
2. Social media announcement
3. Product Hunt launch (if planned)
4. Press release (if planned)

#### 3.2 Enable Production Features

**Feature Flags to Enable:**
```typescript
// Enable features that were hidden during pre-release
const FEATURE_FLAGS = {
  flipSession: true,
  library: true,
  pricing: true,
  store: true,
  socialSharing: true,
  voiceRecording: true,
  progressTracking: true,
};
```

#### 3.3 Monitor & Optimize

**Day 1-3 Focus:**
- Monitor server resources (CPU, memory, database connections)
- Watch for performance bottlenecks
- Review user feedback and support tickets
- Fix critical bugs immediately
- Optimize slow queries

**Weekly Focus:**
- Analyze user behavior patterns
- A/B test key flows
- Improve conversion rates
- Gather user feedback
- Plan feature iterations

---

## Post-Launch Verification

### Checklist (Run After Deployment)

#### Technical Verification ✅

```bash
# 1. SSL/HTTPS
curl -I https://relationflips.app | grep "HTTP/2 200"

# 2. Headers
curl -I https://relationflips.app | grep "x-frame-options"
curl -I https://relationflips.app | grep "content-security-policy"

# 3. API Health
curl https://relationflips.app/api/health

# 4. Database Connectivity
# (Check Vercel dashboard → Integrations → Supabase)

# 5. Authentication
# (Manually test sign-up/sign-in flows)
```

#### User-Facing Verification ✅

- [ ] Homepage loads in <2 seconds
- [ ] All navigation links work
- [ ] Forms submit successfully
- [ ] Images load correctly
- [ ] Videos/animations play smoothly
- [ ] Mobile menu functional
- [ ] Search functionality works (if applicable)

#### Integration Verification ✅

- [ ] Clerk authentication working
- [ ] Email delivery functional
- [ ] Supabase queries executing
- [ ] PostHog tracking events
- [ ] Stripe webhooks firing (if applicable)
- [ ] Error tracking reporting to Sentry

#### SEO Verification ✅

```bash
# Check meta tags
curl https://relationflips.app | grep "<title>"
curl https://relationflips.app | grep "og:title"
curl https://relationflips.app | grep "description"

# Check robots.txt
curl https://relationflips.app/robots.txt

# Check sitemap
curl https://relationflips.app/sitemap.xml

# Google Search Console
# - Verify site ownership
# - Submit sitemap
# - Check for crawl errors
```

---

## Rollback Plan

### When to Rollback 🚨

**Critical Issues:**
- Authentication completely broken (users cannot sign in)
- Database connection failures (>50% of requests)
- Payment processing failures (if applicable)
- Data loss or corruption
- Security vulnerability discovered
- Site down for >15 minutes

**Non-Critical Issues** (Fix forward instead):
- UI/UX bugs
- Minor feature issues
- Performance degradation (<30%)
- Analytics tracking issues

### Rollback Process

#### Option 1: Instant Rollback (Vercel)

```bash
# 1. Open Vercel dashboard
# 2. Go to Deployments
# 3. Find previous stable deployment
# 4. Click "Promote to Production"
# 5. Verify rollback successful

# OR via CLI:
vercel rollback [deployment-url]
```

#### Option 2: Git Revert

```bash
# 1. Identify bad commit
git log --oneline -10

# 2. Revert to previous commit
git revert [bad-commit-hash]

# 3. Push to main (triggers auto-deploy)
git push origin main

# 4. Verify deployment
vercel ls
```

#### Option 3: Feature Flag Disable

```typescript
// Disable problematic feature via environment variable
FEATURE_FLIP_SESSION_ENABLED=false

# Redeploy with updated env var
vercel --prod
```

### Post-Rollback Actions

1. **Communicate with users**
   - Post status update on website
   - Send email if authentication was affected
   - Update social media

2. **Investigate root cause**
   - Review error logs
   - Reproduce issue in staging
   - Create bug fix PR

3. **Test fix thoroughly**
   - Deploy to staging
   - Run full test suite
   - Manual QA testing

4. **Re-deploy when ready**
   - Follow launch process again
   - Monitor closely
   - Have rollback plan ready

---

## Monitoring & Support

### Monitoring Tools

**Uptime Monitoring:**
- Vercel Analytics (included)
- UptimeRobot (free tier)
- Pingdom (paid)

**Error Tracking:**
- Sentry (recommended)
- LogRocket (session replay)
- Vercel Error Logs

**Performance Monitoring:**
- Vercel Speed Insights
- Lighthouse CI
- WebPageTest

**User Analytics:**
- PostHog (product analytics)
- Google Analytics
- Mixpanel

### Support Channels

**Launch Week Support:**
- Dedicated support email monitored 24/7
- Slack/Discord for immediate team communication
- On-call engineer rotation

**Ongoing Support:**
- Support email: help@relationflips.app
- In-app chat (if implemented)
- Social media monitoring
- Community forum (if applicable)

### Incident Response

**Severity Levels:**

1. **P0 (Critical)** - Site down, data loss
   - Response time: <15 minutes
   - Resolution time: <1 hour
   - Communication: Immediate status page update

2. **P1 (High)** - Major feature broken, security issue
   - Response time: <1 hour
   - Resolution time: <4 hours
   - Communication: Email to affected users

3. **P2 (Medium)** - Minor feature issues, performance degradation
   - Response time: <4 hours
   - Resolution time: <24 hours
   - Communication: Internal tracking

4. **P3 (Low)** - UI bugs, enhancement requests
   - Response time: <24 hours
   - Resolution time: Next sprint
   - Communication: Acknowledged in ticket

---

## Additional Resources

### Documentation
- [IP Whitelist Guide](../IP_WHITELIST.md)
- [Environment Variables](../ENVIRONMENT_VARIABLES.md)
- [API Documentation](../API.md)

### External Links
- [Vercel Deployment Docs](https://vercel.com/docs)
- [Clerk Production Checklist](https://clerk.com/docs/deployments/production-checklist)
- [Next.js Production Checklist](https://nextjs.org/docs/going-to-production)

### Team Contacts
- Engineering Lead: [Name/Email]
- DevOps: [Name/Email]
- Support Lead: [Name/Email]
- Product Manager: [Name/Email]

---

## Quick Reference

### Launch Commands
```bash
# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs --follow

# Rollback
vercel rollback [url]
```

### Emergency Contacts
- Vercel Support: support@vercel.com
- Clerk Support: support@clerk.com
- Database Issues: Supabase dashboard

### Post-Launch Checklist Summary
- [ ] All deployments successful
- [ ] Smoke tests passing
- [ ] Monitoring dashboards green
- [ ] Support team notified
- [ ] Waitlist users emailed
- [ ] Social media announced
- [ ] Analytics tracking verified
- [ ] Team celebration scheduled 🎉

---

**Last Updated**: 2026-01-25
**Version**: 1.0.0
**Maintained by**: Engineering Team
