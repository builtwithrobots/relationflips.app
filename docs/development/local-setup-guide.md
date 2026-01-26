# Local Development Setup Guide

## 🚨 Fixing "Failed to fetch animation theme data" Error

This error occurs when the `/waitlist` page tries to connect to Supabase but the database credentials are missing.

### Error Details

```
Failed to fetch animation theme data: SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
```

This means the API route returned an HTML error page instead of JSON, indicating a database connection failure.

---

## 🔧 Quick Fix

### Step 1: Get Your Environment Variables

You have two options:

#### Option A: Use Vercel CLI (Easiest)

```bash
# Install Vercel CLI if you haven't
npm i -g vercel

# Pull environment variables from Vercel
vercel env pull .env.local
```

This will automatically download all environment variables from your Vercel project.

#### Option B: Manual Copy from Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project: **relationflips.app**
3. Go to **Settings** → **Environment Variables**
4. Find and copy these required variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`

5. Add them to `.env.local` in the project root:

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

### Step 2: Verify Environment Setup

Run the diagnostic script to check if everything is configured:

```bash
npm run check-env
```

You should see:
```
✅ All required environment variables are set!
```

### Step 3: Restart Development Server

```bash
# Kill any running dev server
# Then restart
npm run dev
```

### Step 4: Test the Fix

1. Open http://localhost:3000/waitlist
2. Check the browser console (F12)
3. You should see:
   - ✅ No "Failed to fetch" errors
   - ✅ Questions loading in the hero card demo
   - ✅ Smooth animations playing

---

## 📋 Complete Environment Variables List

### Required for /waitlist to Work

```bash
# Supabase Database
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
```

### Optional (for other features)

```bash
# Clerk Authentication
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...

# Clerk Routes
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/dashboard

# AI Services (for insights features)
ANTHROPIC_API_KEY=sk-ant-...
ASSEMBLY_AI_API_KEY=...

# Stripe Payments
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# PostHog Analytics
NEXT_PUBLIC_POSTHOG_KEY=phc_...
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com

# Email (Resend)
RESEND_API_KEY=re_...
RESEND_AUDIENCE_ID=...

# IP Whitelist (optional)
IP_WHITELIST=127.0.0.1,::1
```

---

## 🔍 Troubleshooting

### Error: "Missing Supabase environment variables"

**Cause**: API route can't find credentials
**Fix**: Make sure `.env.local` exists and contains the Supabase variables

### Error: HTML returned instead of JSON

**Cause**: API route crashed before returning JSON
**Fix**:
1. Check server logs: `npm run dev` output
2. Verify Supabase credentials are correct
3. Test connection: `npm run check-env`

### Questions not loading in hero

**Cause**: `/api/questions/landing` route failing
**Fix**:
1. Check console for specific error
2. Verify database has questions in `questions` table
3. Check Supabase connection

### Animation config not loading

**Cause**: `/api/animation-theme/config/*` route failing
**Fix**:
1. Check console for specific error
2. Verify database has tables: `animation_presets`, `component_animation_registry`
3. Check Supabase connection

---

## 🎯 Why This Happens

RelationFlips™ uses a **cloud-first development workflow**:

- **Production**: All environment variables in Vercel
- **Local Dev**: Must manually set up `.env.local`

The `/waitlist` page loads questions from Supabase to display in the hero card demo. Without database credentials, the API routes fail and return HTML error pages, causing the "Unexpected token '<'" JSON parse error.

---

## ✅ Verification Checklist

- [ ] `.env.local` file exists in project root
- [ ] `NEXT_PUBLIC_SUPABASE_URL` is set
- [ ] `SUPABASE_SERVICE_ROLE_KEY` is set
- [ ] `npm run check-env` shows all ✅
- [ ] Dev server restarted after adding variables
- [ ] Browser console shows no "Failed to fetch" errors
- [ ] Hero card demo displays questions
- [ ] Animations play smoothly

---

## 📚 Related Documentation

- [Development Workflow](./development-workflow.md)
- [Database Schema](../technical/database-schema.md)
- [API Routes](../technical/api-routes.md)
- [Environment Variables](../technical/environment-variables.md)

---

## 🆘 Still Having Issues?

1. Run the diagnostic: `npm run check-env`
2. Check server logs for detailed errors
3. Verify Supabase credentials in Vercel dashboard
4. Try pulling env vars again: `vercel env pull .env.local --force`

If the issue persists, the problem may be with the Supabase database itself (not your local setup).
