# Emergency Rollback Guide

## 🚨 Quick Reference

**When in doubt, rollback first, debug later.**

### Instant Rollback Commands

```bash
# Vercel CLI (fastest)
vercel rollback

# Or specify deployment
vercel rollback https://relationflips-abc123.vercel.app
```

---

## When to Rollback

### ⚠️ CRITICAL - Rollback Immediately

- [ ] **Site completely down** (500 errors, won't load)
- [ ] **Authentication broken** (users cannot sign in)
- [ ] **Database connection failures** (>50% of requests failing)
- [ ] **Data loss or corruption detected**
- [ ] **Security vulnerability discovered and exploited**
- [ ] **Payment processing completely broken** (if applicable)
- [ ] **Critical user data exposed**

**Action**: Rollback NOW, communicate later

### ⚠️ HIGH - Consider Rollback

- [ ] **Major feature completely broken** (FlipSession won't start)
- [ ] **Error rate spike** (>5% of requests)
- [ ] **Performance degradation** (>70% slower than baseline)
- [ ] **Email delivery failure** (verification emails not sending)
- [ ] **Critical user flow blocked** (can't complete sign-up)

**Action**: Assess severity, rollback if affecting >10% of users

### ⚠️ MEDIUM - Fix Forward Instead

- [ ] **Minor UI bugs** (styling issues, alignment)
- [ ] **Non-critical feature issues** (nice-to-have feature broken)
- [ ] **Performance degradation** (<30% slower)
- [ ] **Analytics tracking issues**
- [ ] **Single browser compatibility issue**

**Action**: Create hotfix, deploy patch

---

## Rollback Decision Tree

```
Is the site down or unusable?
├─ YES → ROLLBACK IMMEDIATELY
└─ NO → Continue

Can users sign up/sign in?
├─ NO → ROLLBACK IMMEDIATELY
└─ YES → Continue

Is there data loss or corruption?
├─ YES → ROLLBACK IMMEDIATELY
└─ NO → Continue

Is the error rate >5%?
├─ YES → ROLLBACK (assess severity)
└─ NO → Continue

Are >10% of users affected?
├─ YES → ROLLBACK (assess severity)
└─ NO → FIX FORWARD (create hotfix)
```

---

## Rollback Methods

### Method 1: Vercel Dashboard (Recommended)

**Time**: ~2 minutes
**Skill Level**: Anyone

**Steps**:
1. Go to https://vercel.com/dashboard
2. Select RelationFlips project
3. Click "Deployments" tab
4. Find last working deployment (look for green checkmark)
5. Click three-dot menu (⋯) on that deployment
6. Click "Promote to Production"
7. Confirm promotion
8. Wait ~60 seconds for global propagation
9. Verify site is working: https://relationflips.app

**Verification**:
```bash
curl -I https://relationflips.app
# Should return HTTP/2 200

# Check deployment ID matches
vercel ls --prod
```

---

### Method 2: Vercel CLI (Fastest)

**Time**: ~30 seconds
**Skill Level**: Developers

**Steps**:
```bash
# 1. List recent deployments
vercel ls

# Output will look like:
# ✓ relationflips-abc123.vercel.app  ... Production  main  2m ago
# ✓ relationflips-xyz789.vercel.app  ... Preview     main  10m ago (last stable)

# 2. Rollback to previous deployment
vercel rollback

# Or specify exact deployment
vercel rollback https://relationflips-xyz789.vercel.app

# 3. Confirm rollback
# Press Y when prompted

# 4. Verify
curl -I https://relationflips.app
```

**Pro Tip**: Keep last 5 deployment URLs in a pinned Slack message for quick access.

---

### Method 3: Git Revert (When Vercel rollback fails)

**Time**: ~5 minutes
**Skill Level**: Developers

**Steps**:
```bash
# 1. Identify problematic commit
git log --oneline -10

# Output:
# abc123 (HEAD -> main) Bad commit that broke site
# xyz789 Last working commit
# ...

# 2. Revert the bad commit (creates new commit)
git revert abc123

# 3. Push to main (triggers auto-deploy)
git push origin main

# 4. Monitor Vercel deployment
vercel logs --follow

# 5. Verify site is working
curl -I https://relationflips.app
```

**Alternative**: Reset to previous commit (destructive)
```bash
# WARNING: Only use if revert doesn't work
git reset --hard xyz789
git push --force origin main
```

---

### Method 4: Environment Variable Rollback

**Time**: ~2 minutes
**Use Case**: Feature flag causing issues

**Steps**:
1. Go to Vercel dashboard → Settings → Environment Variables
2. Find problematic variable (e.g., `FEATURE_FLIP_SESSION_ENABLED`)
3. Change value to disable feature (`false`)
4. Click "Save"
5. Redeploy: Dashboard → Deployments → Latest → Redeploy

**Example**:
```bash
# Disable feature via env var
FEATURE_FLIP_SESSION_ENABLED=false
FEATURE_VOICE_RECORDING=false
FEATURE_SOCIAL_SHARING=false
```

---

## Post-Rollback Checklist

### Immediate Actions (0-15 minutes)

- [ ] **Verify rollback successful**
  ```bash
  curl -I https://relationflips.app
  curl https://relationflips.app/api/health
  ```

- [ ] **Test critical flows**
  - [ ] Homepage loads
  - [ ] Sign up works
  - [ ] Sign in works
  - [ ] FlipSession starts

- [ ] **Update status page** (if you have one)
  ```
  Status: Investigating → Identified → Monitoring → Resolved
  ```

- [ ] **Notify team** (Slack, email)
  ```
  @channel ROLLBACK COMPLETE
  - Rolled back to: [deployment-url]
  - Reason: [brief description]
  - Current status: Monitoring
  - Next steps: Root cause analysis
  ```

### Communication (15-30 minutes)

- [ ] **Internal**: Post in team Slack
  ```
  🚨 Production Rollback

  What happened: [Brief description of issue]
  Impact: [% of users affected, duration]
  Action taken: Rolled back to [deployment-url]
  Status: Site is stable, monitoring continues
  Next: Investigating root cause, will share findings in #engineering
  ```

- [ ] **External**: Update users if needed
  - If >15 min downtime → Send email to active users
  - If authentication affected → Send apology email
  - If data affected → Immediate communication required

**Email Template** (if downtime >15 min):
```
Subject: Brief Service Interruption - Now Resolved

Hi [Name],

We experienced a brief service interruption today from [TIME] to [TIME] (approximately [DURATION]).

✅ The issue has been resolved and RelationFlips is fully operational.
✅ Your data is safe and secure.
✅ No action is required on your part.

We apologize for any inconvenience. If you experience any issues, please contact us at help@relationflips.app.

Thank you for your patience.

The RelationFlips Team
```

### Investigation (30+ minutes)

- [ ] **Create incident report**
  ```markdown
  ## Incident Report: [YYYY-MM-DD]

  **Severity**: Critical / High / Medium
  **Duration**: [START] - [END] ([DURATION])
  **Impact**: [% users affected]

  ### Timeline
  - HH:MM - Issue detected
  - HH:MM - Rollback initiated
  - HH:MM - Rollback complete
  - HH:MM - Verification complete

  ### Root Cause
  [What went wrong]

  ### Resolution
  [What was done]

  ### Prevention
  [How to prevent in future]

  ### Action Items
  - [ ] Fix underlying issue
  - [ ] Add test coverage
  - [ ] Update monitoring
  ```

- [ ] **Reproduce issue in staging**
  - Deploy bad code to staging
  - Identify exact failure point
  - Document steps to reproduce

- [ ] **Create fix PR**
  - Write failing test first
  - Implement fix
  - Verify test passes
  - Get code review

- [ ] **Plan re-deployment**
  - Deploy fix to staging
  - Run full test suite
  - Manual QA testing
  - Gradual rollout (if possible)

---

## Rollback Verification

### Critical Checks (Run Immediately)

```bash
# 1. Site is accessible
curl -I https://relationflips.app
# Expected: HTTP/2 200

# 2. API health check
curl https://relationflips.app/api/health
# Expected: {"status":"ok"}

# 3. Authentication working
# Manual test: Sign in to dashboard

# 4. Database connectivity
# Check Vercel logs for database errors
vercel logs --since 5m | grep -i "database"

# 5. Error rate normal
# Check Sentry dashboard (should be <1%)

# 6. Performance acceptable
# Check Vercel Speed Insights (response time <500ms)
```

### User-Facing Verification

- [ ] Homepage loads in <2 seconds
- [ ] Navigation menu functional
- [ ] Sign up form works
- [ ] Sign in form works
- [ ] FlipSession can be started
- [ ] Images load correctly
- [ ] No console errors (check browser DevTools)

### Data Integrity Check

```sql
-- Check recent sign-ups (should exist)
SELECT COUNT(*) FROM users
WHERE created_at > NOW() - INTERVAL '1 hour';

-- Check for data corruption (should be none)
SELECT COUNT(*) FROM flip_sessions
WHERE created_at IS NULL OR user_id IS NULL;

-- Check recent activity (should have entries)
SELECT COUNT(*) FROM events
WHERE timestamp > NOW() - INTERVAL '1 hour';
```

---

## Prevention Strategies

### Before Future Deployments

1. **Staging Environment**
   - Always deploy to staging first
   - Run smoke tests in staging
   - Leave in staging for 30+ minutes

2. **Gradual Rollouts** (Advanced)
   - Deploy to 10% of users first
   - Monitor for 1 hour
   - Gradually increase to 100%

3. **Feature Flags**
   - Gate new features behind flags
   - Enable for team first
   - Gradually roll out to users

4. **Automated Tests**
   - E2E tests for critical flows
   - Integration tests for APIs
   - Unit tests for business logic
   - Minimum 80% coverage

5. **Monitoring**
   - Set up alerts BEFORE deploying
   - Monitor during deployment
   - Keep monitoring for 1 hour after

### Rollback Preparedness

1. **Keep deployment URLs handy**
   ```bash
   # Pin in Slack
   Last 5 stable deployments:
   1. https://relationflips-abc123.vercel.app (main, 2024-01-20)
   2. https://relationflips-def456.vercel.app (main, 2024-01-19)
   3. https://relationflips-ghi789.vercel.app (main, 2024-01-18)
   ...
   ```

2. **Document rollback procedure**
   - Print this guide
   - Practice rollback in staging
   - Time how long it takes

3. **Set up alerts**
   - Error rate >5% → Slack alert
   - Response time >1s → Slack alert
   - Database errors → PagerDuty/SMS

---

## Rollback Scenarios & Solutions

### Scenario 1: Authentication Completely Broken

**Symptoms**:
- Users can't sign in
- "Invalid session" errors
- Clerk errors in console

**Immediate Action**:
```bash
# Rollback immediately
vercel rollback

# Verify Clerk keys (check for test vs. live)
echo $CLERK_SECRET_KEY | grep "sk_live"
```

**Root Cause Check**:
- Wrong Clerk API keys (test instead of live)
- Clerk configuration changed
- Session management updated incorrectly

---

### Scenario 2: Database Connection Failures

**Symptoms**:
- "Database connection timeout"
- API routes returning 500 errors
- Supabase errors in logs

**Immediate Action**:
```bash
# Check Supabase status
curl https://status.supabase.com

# If Supabase is up, rollback code
vercel rollback

# If Supabase is down, wait for recovery
# Enable maintenance mode (if available)
```

**Root Cause Check**:
- Connection string changed
- Connection pool exhausted
- Migration broke schema
- Supabase outage

---

### Scenario 3: Performance Degradation

**Symptoms**:
- Site slow but functional
- Response times >2 seconds
- High CPU/memory usage

**Immediate Action**:
```bash
# If >70% slower, rollback
vercel rollback

# If 30-70% slower, investigate first
vercel logs --follow | grep "timeout"

# Check database queries
# (Review Supabase Performance dashboard)
```

**Root Cause Check**:
- N+1 query problem introduced
- Missing database index
- Large payload serialization
- External API timeout

---

### Scenario 4: JavaScript Error Breaking UI

**Symptoms**:
- Console errors in browser
- UI components not rendering
- "undefined is not a function"

**Immediate Action**:
```bash
# Check error rate in Sentry
# If affecting >10% of users, rollback
vercel rollback

# If affecting <10%, can fix forward
# Deploy hotfix patch
```

**Root Cause Check**:
- Dependency version mismatch
- TypeScript type error missed
- Browser compatibility issue
- Missing null check

---

## Emergency Contacts

### Platform Support

| Service | Contact | SLA |
|---------|---------|-----|
| Vercel | support@vercel.com | 1 hour (Pro plan) |
| Clerk | support@clerk.com | 2 hours (Pro plan) |
| Supabase | Dashboard → Support | 4 hours (Pro plan) |

### Team On-Call

| Role | Name | Phone | Backup |
|------|------|-------|--------|
| Engineering Lead | ________ | ________ | ________ |
| DevOps | ________ | ________ | ________ |
| Product Manager | ________ | ________ | ________ |

---

## Rollback Log Template

**Date**: __________
**Time**: __________
**Initiated By**: __________
**Severity**: Critical / High / Medium

**Rollback Details**:
- From: [deployment URL]
- To: [deployment URL]
- Method: Vercel Dashboard / CLI / Git Revert
- Duration: _____ minutes

**Reason**:
```
_________________________________________________________________
```

**Verification**:
- [ ] Site accessible
- [ ] Critical flows tested
- [ ] Error rate normal
- [ ] Performance acceptable

**Communication**:
- [ ] Team notified (Slack)
- [ ] Users notified (if needed)
- [ ] Status page updated

**Next Steps**:
```
_________________________________________________________________
_________________________________________________________________
```

---

## Post-Incident Review Template

**Incident Date**: __________
**Reviewed By**: __________
**Attendees**: __________

### What Went Wrong?
```
_________________________________________________________________
_________________________________________________________________
```

### What Went Right?
```
_________________________________________________________________
_________________________________________________________________
```

### Timeline
| Time | Event |
|------|-------|
| ____ | Issue deployed |
| ____ | Issue detected |
| ____ | Rollback initiated |
| ____ | Rollback complete |
| ____ | Verification done |

### Action Items
- [ ] _______________________________ (Owner: ______, Due: ______)
- [ ] _______________________________ (Owner: ______, Due: ______)
- [ ] _______________________________ (Owner: ______, Due: ______)

---

**Last Updated**: 2026-01-25
**Version**: 1.0.0
**Next Review**: After first rollback (learn and improve)
