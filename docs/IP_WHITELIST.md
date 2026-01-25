# IP Whitelist Authentication

## Overview

The IP Whitelist feature is an **optional** tool that allows approved IP addresses (like your team) to bypass the pre-release landing page and access the live RelationFlips application before public launch.

**Note**: This feature is entirely optional. The landing page is accessible to everyone by default - users can sign up and join the waitlist without any IP restrictions.

## How It Works

1. **User clicks the RelationFlips logo** in the pre-release header
2. System checks their IP address against the whitelist
3. **If approved:**
   - User is signed in → Redirects to `/dashboard`
   - User is NOT signed in → Redirects to `/pricing` (shows production site header with sign-in option)
4. **If not approved** → Shows brief "Access Restricted" toast message

**Important**: Once a user signs in, they will always see the production header/footer, even on the landing page (`/`). This ensures authenticated users can access the full production site without seeing the pre-release landing page again.

## Important: Middleware Configuration

The `/api/auth/ip-check` endpoint **must be public** (not require authentication) for this feature to work. This is already configured in `middleware.ts`:

```typescript
const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  // ... other routes ...
  '/api/auth/ip-check', // ← Required for IP whitelist feature
]);
```

**Why?** The IP check happens *before* authentication. If this route requires auth, Clerk will redirect to sign-in and the feature won't work.

## Configuration

### Environment Variable

Add whitelisted IP addresses to your `.env` or `.env.local` file:

```bash
# Single IP
IP_WHITELIST=203.0.113.42

# Multiple IPs (comma-separated)
IP_WHITELIST=192.168.1.1,10.0.0.5,203.0.113.42

# Allow all IPs (NOT recommended for production)
IP_WHITELIST=*
```

### Localhost Access

Localhost IPs are **always allowed** by default:
- `127.0.0.1` (IPv4)
- `::1` (IPv6)

This ensures development environments always have access.

## API Endpoint

**Endpoint**: `GET /api/auth/ip-check`

**Response (Approved)**:
```json
{
  "approved": true,
  "message": "IP approved",
  "redirectTo": "/dashboard"
}
```

**Response (Denied)**:
```json
{
  "approved": false,
  "message": "IP not whitelisted"
}
```

## Security Features

1. **Cookie-based session**: Approved IPs get a 7-day cookie (`rf_ip_approved`)
2. **HttpOnly cookie**: Prevents client-side JavaScript access
3. **Proxy support**: Reads `X-Forwarded-For` and `X-Real-IP` headers
4. **No IP exposure**: Client IP only shown in development mode

## User Experience

### Approved IP
1. Click logo → Spinner animation → Redirect to dashboard
2. Cookie stored for 7 days (no need to re-check)

### Denied IP
1. Click logo → Brief loading → Toast notification
2. Message: "Access Restricted - Join the waitlist for early access"
3. Toast auto-dismisses after 3 seconds

## Testing

### Test with your current IP
```bash
# 1. Find your public IP
curl ifconfig.me

# 2. Add to .env.local
echo "IP_WHITELIST=YOUR_IP_HERE" >> .env.local

# 3. Restart dev server
npm run dev

# 4. Click the RelationFlips logo on landing page
```

### Test denial
```bash
# Remove your IP from whitelist
IP_WHITELIST=999.999.999.999
```

## Production Deployment

### Vercel
Add environment variable in dashboard:
1. Go to Project Settings → Environment Variables
2. Add `IP_WHITELIST` with comma-separated IPs
3. Redeploy

### Other Platforms
Set the `IP_WHITELIST` environment variable according to your platform's documentation.

## Notes

- This feature only affects the **pre-release landing page** (`/` and `/waitlist`)
- All other routes (`/pricing`, `/store`, `/library`, etc.) use the standard header
- When you launch publicly, remove the `IP_WHITELIST` environment variable or update `ConditionalHeader.tsx` to always show the production header

## Removal at Launch

When ready to launch publicly, choose one:

**Option 1**: Remove environment variable
```bash
# Just delete or comment out
# IP_WHITELIST=...
```

**Option 2**: Update ConditionalHeader logic
```typescript
// In components/ConditionalHeader.tsx
// Change this:
const showPreReleaseHeader = pathname === '/' || pathname === '/waitlist';

// To this (removes pre-release header entirely):
const showPreReleaseHeader = false;
```
