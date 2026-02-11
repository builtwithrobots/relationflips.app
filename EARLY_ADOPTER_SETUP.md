# Early Adopter Stripe Checkout Setup Guide

## Overview
This guide will help you set up the Early Adopter Stripe product and complete the integration for the waitlist checkout flow.

## What's Included
The Early Adopter package ($15.99) includes:
- ✅ Immediate sandbox access (FlipSession™ Beta)
- ✅ RelationFlips Standard (lifetime ownership)
- ✅ RelationFlips Plus (30-day trial)
- ✅ Community Deck access
- ✅ Early Adopter badge and benefits
- ✅ Sequential Early Adopter number (e.g., "Early Adopter #1", "#2", etc.)

## Step 1: Create Stripe Product

1. **Log into Stripe Dashboard**
   - Go to https://dashboard.stripe.com/products

2. **Create New Product**
   - Click "Add product"
   - **Product name**: `Early Adopter Package`
   - **Description**: `Pre-launch Early Adopter package with sandbox access, Standard lifetime ownership, and 30-day Plus trial`

3. **Set Pricing**
   - **Price**: `$15.99 USD`
   - **Billing period**: `One time`
   - Click "Add pricing"

4. **Copy the Price ID**
   - After creating, you'll see a price ID like `price_xxxxxxxxxxxxx`
   - **IMPORTANT**: Copy this price ID

## Step 2: Update the Code

1. **Open the checkout route file**
   ```
   app/api/checkout/early-adopter/route.ts
   ```

2. **Find line 105** (the placeholder):
   ```typescript
   price: 'price_PLACEHOLDER_EARLY_ADOPTER', // TODO: Replace with real price ID
   ```

3. **Replace with your actual price ID**:
   ```typescript
   price: 'price_xxxxxxxxxxxxx', // Your actual Stripe price ID
   ```

## Step 3: Database Schema

✅ **Your database already has the required early adopter columns:**

- `is_early_adopter` (boolean, default false) - Marks user as an Early Adopter
- `early_adopter_number` (integer) - Sequential number (e.g., 1, 2, 3...)
- `early_adopter_joined_at` (timestamp) - When they purchased

**No migration needed!** The code has been updated to use your existing column names.

## Step 4: Test the Flow

### Test Checkout (Stripe Test Mode)
1. **Go to `/waitlist` page**
2. **Click "Become Early Adopter - $15.99"**
3. **Sign in/Sign up with Clerk**
4. **You should be redirected to Stripe Checkout**
5. **Use a test card**: `4242 4242 4242 4242` (any future date, any CVC)
6. **Complete checkout**
7. **You should be redirected to `/launch-updates?early_adopter=true&success=true`**

### Verify Database Update
After successful test checkout, check your Supabase database:
```sql
SELECT id, email, is_early_adopter, early_adopter_number, early_adopter_joined_at, purchased_products, plus_trial_ends_at
FROM profiles
WHERE is_early_adopter = true;
```

You should see:
- `is_early_adopter` = `true`
- `early_adopter_number` = Sequential number (1, 2, 3, etc.)
- `early_adopter_joined_at` = timestamp of purchase
- `purchased_products` = `['standard']`
- `plus_trial_ends_at` = 30 days from purchase

### Verify FlipSession Beta Access
1. **After checkout, you should see the FlipSession Beta button on `/launch-updates`**
2. **Click the button** → Should take you to `/flipsession-beta`
3. **Verify the badge says "EARLY ADOPTER"** (not "ADMIN")

## Step 5: Verify Webhook Events

Your Stripe webhook is already configured to handle Early Adopter purchases.

**Webhook endpoint**: `/api/webhooks/stripe`

**Handled events**:
- ✅ `checkout.session.completed` - Processes the Early Adopter purchase

**What the webhook does**:
1. Marks `is_early_adopter = true`
2. Assigns sequential `early_adopter_number` (e.g., #1, #2, #3...)
3. Sets `early_adopter_joined_at` timestamp
4. Adds 'standard' to `purchased_products`
5. Sets `plus_trial_ends_at` to 30 days from purchase
6. Creates Stripe customer if needed

## Flow Diagram

```
User visits /waitlist
    ↓
Clicks "Become Early Adopter - $15.99"
    ↓
    ├─ Not signed in → Clerk sign up modal → Return to waitlist
    └─ Signed in → Call /api/checkout/early-adopter
        ↓
    Redirect to Stripe Checkout ($15.99)
        ↓
    User completes payment
        ↓
    Stripe webhook → Update database
        ↓
    Redirect to /launch-updates?early_adopter=true&success=true
        ↓
    FlipSession™ Beta button appears with "EARLY ADOPTER" badge
```

## Files Modified

### New Files Created
- `app/api/checkout/early-adopter/route.ts` - Early Adopter checkout API
- `CHECK_PROFILES_TABLE.sql` - Database schema verification queries
- `EARLY_ADOPTER_SETUP.md` - This setup guide

### Modified Files
- `app/api/webhooks/stripe/route.ts` - Added Early Adopter purchase handling
- `app/api/user/status/route.ts` - Added early_adopter fields to response
- `components/landing/FinalCTA.tsx` - Wired Stripe checkout to Early Adopter button
- `components/landing/TimelineSection.tsx` - Wired Stripe checkout to Early Adopter button
- `app/launch-updates/page.tsx` - Added conditional FlipSession Beta button

## Troubleshooting

### "Failed to create checkout session"
- **Check**: Is the Stripe price ID correct in `app/api/checkout/early-adopter/route.ts`?
- **Check**: Are your Stripe API keys set correctly in `.env.local`?

### "You already own RelationFlips Standard"
- **Expected**: Early Adopter is only for pre-launch members who don't own Standard yet
- **Solution**: The user should use the regular Standard purchase flow instead

### Webhook not firing
- **Check**: Is your webhook secret correct in `.env.local`?
- **Check**: Are you in Stripe test mode? Use Stripe CLI to forward webhooks locally:
  ```bash
  stripe listen --forward-to localhost:3000/api/webhooks/stripe
  ```

### FlipSession Beta button not showing
- **Check**: Did the webhook successfully mark the user as `is_early_adopter = true`?
- **Check**: Is the user on the `/launch-updates` page?
- **Check**: Check browser console for any API errors
- **Check**: Verify `/api/user/status` returns `is_early_adopter: true`

## Production Checklist

Before going live:
- [ ] Replace Stripe test mode keys with live mode keys
- [ ] Create the Early Adopter product in Stripe live mode
- [ ] Update the price ID in production code
- [ ] Test end-to-end flow in production with a real card (then refund)
- [ ] Set up Stripe webhook endpoint in production (not localhost)
- [ ] Monitor Stripe Dashboard for successful payments
- [ ] Verify early adopter numbers are incrementing correctly

## Support

If you encounter issues:
1. Check the browser console for errors
2. Check Next.js server logs for API errors
3. Check Stripe Dashboard → Logs for webhook delivery status
4. Check Supabase logs for database errors

## Summary

The Early Adopter checkout system is now fully integrated! Users can:
1. ✅ Sign up on `/waitlist`
2. ✅ Purchase Early Adopter for $15.99 via Stripe
3. ✅ Get marked as early_adopter in the database
4. ✅ Receive Standard ownership + 30-day Plus trial
5. ✅ Access FlipSession™ Beta on `/launch-updates`

Just replace the placeholder price ID and run the migration, and you're good to go! 🚀
