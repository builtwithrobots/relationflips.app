# Early Adopter Management Guide

**Last Updated**: 2026-02-11
**Version**: 1.0.0
**Maintained by**: Engineering Team

---

## Overview

This guide explains how Early Adopters are managed in RelationFlips, particularly how their Plus trial benefits are deferred until the official Plus tier launch.

**Early Adopter Package ($15.99 one-time)**:
- ✅ RelationFlips Standard™ lifetime ownership (immediate)
- ✅ Early Adopter badge and member number (immediate)
- ⏳ 30-day Plus trial (deferred until Plus launch)
- ✅ Exclusive founder pricing and perks

---

## Database Schema

### Early Adopter Fields (`profiles` table)

| Field | Type | Description | Initial Value |
|-------|------|-------------|---------------|
| `is_early_adopter` | `boolean` | Early Adopter status | `true` |
| `early_adopter_number` | `integer` | Sequential member number | Auto-incremented |
| `early_adopter_joined_at` | `timestamp` | Purchase timestamp | `NOW()` |
| `purchased_products` | `text[]` | Owned products | `["standard"]` |
| `plus_trial_ends_at` | `timestamp` | Plus trial expiry | `NULL` ⚠️ |

**Important**: `plus_trial_ends_at` is intentionally set to `NULL` for Early Adopters until Plus launches.

---

## Current Implementation

### Stripe Webhook Handler (`/app/api/webhooks/stripe/route.ts`)

When an Early Adopter purchases ($15.99 via Stripe), the webhook:

```typescript
// Lines 143-178 in /app/api/webhooks/stripe/route.ts
if (productType === 'early_adopter') {
  console.log('🌟 Processing Early Adopter purchase');

  const currentProducts = user.purchased_products || [];
  const updatedProducts = [...new Set([...currentProducts, 'standard'])];

  // Get the next early adopter number
  const { data: maxNumberData } = await supabase
    .from('profiles')
    .select('early_adopter_number')
    .order('early_adopter_number', { ascending: false, nullsFirst: false })
    .limit(1)
    .single();

  const nextNumber = (maxNumberData?.early_adopter_number || 0) + 1;

  await supabase
    .from('profiles')
    .update({
      stripe_customer_id: session.customer as string,
      is_early_adopter: true,
      early_adopter_number: nextNumber,
      early_adopter_joined_at: new Date().toISOString(),
      purchased_products: updatedProducts, // Includes Standard
      // Plus trial will be granted at launch (plus_trial_ends_at stays NULL)
      trial_ends_at: user.trial_ends_at || new Date('2000-01-01').toISOString(),
      updated_at: new Date().toISOString()
    })
    .eq('id', userId);

  console.log(`✅ Early Adopter #${nextNumber} activated for user: ${userId} (Standard lifetime + Plus trial pending launch)`);
}
```

**Key Points**:
1. ✅ `is_early_adopter` → `true`
2. ✅ `early_adopter_number` → Auto-incremented (1, 2, 3...)
3. ✅ `early_adopter_joined_at` → Current timestamp
4. ✅ `purchased_products` → `["standard"]`
5. ⚠️ **`plus_trial_ends_at` → `NULL`** (NOT set yet)

---

## Why Plus Trial is NULL

**Rationale**: The Plus tier has not been publicly released yet. By keeping `plus_trial_ends_at` as `NULL`:

1. **Deferred Activation**: Early Adopters don't "start the clock" on their 30-day trial until Plus is ready
2. **Synchronized Launch**: All Early Adopters get their trial simultaneously when Plus launches
3. **Fair Treatment**: No one loses trial days during the pre-launch period
4. **Control**: Admins can choose exactly when to activate trials

**Before the fix (2026-02-11)**:
- ❌ Early Adopters automatically got `plus_trial_ends_at = NOW() + 30 days`
- ❌ Trial would expire before Plus even launched
- ❌ Trial days wasted during pre-launch

**After the fix (current)**:
- ✅ `plus_trial_ends_at` stays `NULL` until manually activated
- ✅ Early Adopters get full 30 days when Plus launches
- ✅ Controlled, synchronized activation

---

## Activating Plus Trials at Launch

### When to Activate

Activate Plus trials when:
- ✅ Plus tier features are fully developed and tested
- ✅ Plus subscription pricing is live in Stripe
- ✅ Plus benefits are documented and communicated
- ✅ Support team is prepared for Plus-related questions
- ✅ You're ready for Early Adopters to experience Plus

### Activation SQL Query

Run this query in **Supabase SQL Editor** when Plus launches:

```sql
-- Activate 30-day Plus trials for all Early Adopters
UPDATE profiles
SET
  plus_trial_ends_at = NOW() + INTERVAL '30 days',
  updated_at = NOW()
WHERE is_early_adopter = true
  AND plus_trial_ends_at IS NULL;
```

**This will**:
- Set `plus_trial_ends_at` to 30 days from now
- Only affect Early Adopters who haven't received their trial yet
- Skip users who already have an active or expired trial

### Verify Activation

```sql
-- Check how many Early Adopters received trials
SELECT
  COUNT(*) as activated_trials,
  MIN(plus_trial_ends_at) as earliest_expiry,
  MAX(plus_trial_ends_at) as latest_expiry
FROM profiles
WHERE is_early_adopter = true
  AND plus_trial_ends_at IS NOT NULL
  AND plus_trial_ends_at > NOW();
```

### View All Early Adopter Statuses

```sql
SELECT
  early_adopter_number,
  email,
  is_early_adopter,
  early_adopter_joined_at,
  purchased_products,
  plus_trial_ends_at,
  subscription_status,
  CASE
    WHEN plus_trial_ends_at IS NULL THEN 'Trial Pending'
    WHEN plus_trial_ends_at > NOW() THEN 'Trial Active'
    ELSE 'Trial Expired'
  END as trial_status
FROM profiles
WHERE is_early_adopter = true
ORDER BY early_adopter_number ASC;
```

---

## Manual Management

### Adding a Test Early Adopter (Manual Entry)

```sql
-- Manually grant Early Adopter status to a user (testing/admin purposes)
UPDATE profiles
SET
  is_early_adopter = true,
  early_adopter_number = 1, -- Use next available number
  early_adopter_joined_at = NOW(),
  purchased_products = ARRAY['standard'],
  plus_trial_ends_at = NULL, -- Keep NULL until Plus launches
  updated_at = NOW()
WHERE email = 'test@example.com';
```

### Extending a Plus Trial (Customer Support)

```sql
-- Extend Plus trial by 14 additional days for a specific user
UPDATE profiles
SET
  plus_trial_ends_at = plus_trial_ends_at + INTERVAL '14 days',
  updated_at = NOW()
WHERE email = 'user@example.com'
  AND is_early_adopter = true;
```

### Granting Permanent Plus Access (Compensation/VIP)

```sql
-- Set trial to far future date (effectively permanent)
UPDATE profiles
SET
  plus_trial_ends_at = NOW() + INTERVAL '100 years',
  updated_at = NOW()
WHERE email = 'vip@example.com'
  AND is_early_adopter = true;
```

---

## Early Adopter User Experience

### Before Plus Launch

**What Early Adopters See**:
- ✅ Access to all Standard features (lifetime)
- ✅ "Early Adopter #X" badge
- ✅ `/launch-updates` page with "Access FlipSession™ Beta" button
- ℹ️ Messaging about upcoming Plus trial

**What They DON'T See**:
- ❌ Plus features (not available yet)
- ❌ Plus trial countdown
- ❌ "Upgrade to Plus" prompts

### After Plus Launch (Trial Active)

**What Early Adopters See**:
- ✅ All Standard features (lifetime)
- ✅ All Plus features (for 30 days)
- ✅ Trial countdown: "X days remaining in your Plus trial"
- ✅ Option to subscribe to Plus after trial ends

**Trial Expiry Reminder Email** (recommended):
- Send at 7 days remaining
- Send at 1 day remaining
- Send on expiry day with special Early Adopter upgrade offer

---

## Post-Trial Behavior

### After 30-Day Plus Trial Expires

**Automatic Downgrade**:
```typescript
// Check if Plus trial has expired
const hasPlusTrial = user.plus_trial_ends_at && new Date(user.plus_trial_ends_at) > new Date();

if (!hasPlusTrial && user.subscription_status !== 'plus') {
  // User has Standard only (Early Adopters retain Standard lifetime)
  return 'standard';
}
```

**Early Adopters Retain**:
- ✅ Standard lifetime access (never expires)
- ✅ Early Adopter badge and number
- ✅ Special upgrade pricing for Plus (if offered)

**Early Adopters Lose**:
- ❌ Plus-exclusive features (after trial expires)
- ❌ Advanced analytics
- ❌ Priority support (if Plus-only)

---

## Monitoring & Analytics

### Track Early Adopter Conversions

```sql
-- See how many Early Adopters converted to paid Plus subscriptions
SELECT
  COUNT(*) as total_early_adopters,
  COUNT(CASE WHEN subscription_status = 'plus' THEN 1 END) as converted_to_plus,
  ROUND(
    100.0 * COUNT(CASE WHEN subscription_status = 'plus' THEN 1 END) / COUNT(*),
    2
  ) as conversion_rate_percent
FROM profiles
WHERE is_early_adopter = true;
```

### Plus Trial Usage Statistics

```sql
-- Analyze Plus trial usage and timing
SELECT
  COUNT(*) as total_trials_activated,
  COUNT(CASE WHEN plus_trial_ends_at > NOW() THEN 1 END) as active_trials,
  COUNT(CASE WHEN plus_trial_ends_at <= NOW() THEN 1 END) as expired_trials,
  AVG(EXTRACT(DAY FROM (NOW() - early_adopter_joined_at))) as avg_days_until_trial_activated
FROM profiles
WHERE is_early_adopter = true
  AND plus_trial_ends_at IS NOT NULL;
```

---

## Communication Templates

### Email: Plus Trial Activation (Send on Activation Day)

```
Subject: 🎉 Your 30-Day Plus Trial Starts Now!

Hi [Name],

Great news! RelationFlips Plus is officially live, and as an Early Adopter (#[NUMBER]), your exclusive 30-day Plus trial starts today.

🚀 What's Included in Your Plus Trial:
✅ [Feature 1]
✅ [Feature 2]
✅ [Feature 3]
✅ Priority support

Your trial expires on [DATE]. After that, you'll keep your lifetime Standard access, and you can upgrade to Plus at a special Early Adopter price.

[CTA Button: Explore Plus Features]

Thank you for being a founding member!

The RelationFlips Team
```

### Email: 7 Days Remaining

```
Subject: ⏰ 7 Days Left in Your Plus Trial

Hi [Name],

Your Plus trial expires in 7 days. Don't let your enhanced features disappear!

As an Early Adopter, you get an exclusive 40% discount on Plus:
- Regular: $19.99/month
- Your Price: $11.99/month 🎁

[CTA Button: Lock in Early Adopter Pricing]

Questions? Reply to this email anytime.

The RelationFlips Team
```

---

## Troubleshooting

### Issue: Early Adopter doesn't have `plus_trial_ends_at` NULL

**Cause**: They purchased before the 2026-02-11 webhook fix.

**Solution**:
```sql
-- Reset Plus trial to NULL for affected users
UPDATE profiles
SET
  plus_trial_ends_at = NULL,
  updated_at = NOW()
WHERE is_early_adopter = true
  AND plus_trial_ends_at < NOW() + INTERVAL '60 days'; -- Only reset if not already activated properly
```

### Issue: Early Adopter number not sequential

**Cause**: Race condition during concurrent purchases.

**Solution**: Manually reassign numbers:
```sql
-- Reassign sequential Early Adopter numbers
WITH numbered AS (
  SELECT
    id,
    ROW_NUMBER() OVER (ORDER BY early_adopter_joined_at ASC) as new_number
  FROM profiles
  WHERE is_early_adopter = true
)
UPDATE profiles p
SET
  early_adopter_number = n.new_number,
  updated_at = NOW()
FROM numbered n
WHERE p.id = n.id;
```

### Issue: User claims they didn't receive Standard access

**Verification**:
```sql
SELECT
  email,
  is_early_adopter,
  purchased_products,
  stripe_customer_id
FROM profiles
WHERE email = 'user@example.com';
```

**Solution**:
```sql
-- Manually add Standard to purchased products
UPDATE profiles
SET
  purchased_products = ARRAY['standard'],
  updated_at = NOW()
WHERE email = 'user@example.com'
  AND is_early_adopter = true;
```

---

## Admin API Endpoints

### Check Early Adopter Status

```typescript
// GET /api/admin/early-adopters
// Returns all Early Adopters with status
```

### Manually Activate Plus Trial

```typescript
// POST /api/admin/activate-plus-trial
// Body: { userId: string }
// Activates 30-day Plus trial for a specific user
```

---

## Best Practices

### ✅ Do's

1. **Keep `plus_trial_ends_at` NULL** until Plus is ready for public use
2. **Activate all trials simultaneously** for fairness
3. **Send clear communication** before, during, and after trial period
4. **Monitor conversion rates** from trial to paid Plus subscriptions
5. **Offer Early Adopter exclusive pricing** to reward early supporters
6. **Track trial usage** to understand feature value

### ❌ Don'ts

1. **Don't activate trials prematurely** before Plus features are ready
2. **Don't let trials expire** before Plus tier is publicly available
3. **Don't forget to communicate** trial activation to users
4. **Don't manually modify webhook logic** without testing thoroughly
5. **Don't charge Early Adopters** for Plus during trial period
6. **Don't remove Standard access** after trial expires

---

## Launch Day Checklist

When Plus tier is ready to launch:

### Pre-Launch (1 Day Before)
- [ ] Verify all Plus features are production-ready
- [ ] Test Plus subscription flow end-to-end
- [ ] Prepare activation email templates
- [ ] Review Early Adopter list for accuracy
- [ ] Set up monitoring for trial conversions

### Launch Day
- [ ] Run the activation SQL query (see above)
- [ ] Verify trials were activated correctly
- [ ] Send activation email to all Early Adopters
- [ ] Update `/launch-updates` page with Plus information
- [ ] Monitor for support inquiries
- [ ] Track trial activation analytics

### Post-Launch (Week 1)
- [ ] Monitor trial usage and feature adoption
- [ ] Address any support tickets promptly
- [ ] Gather Early Adopter feedback on Plus features
- [ ] Analyze conversion funnel for improvements
- [ ] Schedule reminder emails for trial expiry

---

## Related Documentation

- [LAUNCH_GUIDE.md](./LAUNCH_GUIDE.md) - Full launch process
- [PRE_LAUNCH_CHECKLIST.md](./PRE_LAUNCH_CHECKLIST.md) - Pre-launch tasks
- [Stripe Webhook Handler](../../app/api/webhooks/stripe/route.ts) - Early Adopter webhook logic

---

## Changelog

### 2026-02-11 - v1.0.0
- **Fixed**: Early Adopter webhook no longer auto-activates Plus trial
- **Changed**: `plus_trial_ends_at` now stays `NULL` until Plus launches
- **Added**: Documentation for manual trial activation at launch
- **Added**: SQL queries for managing Early Adopter Plus trials

---

**Questions or Issues?**
Contact Engineering Team or create an issue in GitHub.

**Next Review**: When Plus tier launches (TBD)
