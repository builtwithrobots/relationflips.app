// File: app/api/auth/ip-check/route.ts
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - IP Whitelist Authentication API
// Purpose: Check if user's IP is whitelisted to bypass pre-release landing page

import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// Get IP from request headers (works with proxies/load balancers)
function getClientIp(request: NextRequest): string {
  // Check X-Forwarded-For first (Cloudflare, proxies, load balancers)
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    // X-Forwarded-For can be a comma-separated list; take the first one
    return forwardedFor.split(',')[0].trim();
  }

  // Check X-Real-IP (some proxies use this)
  const realIp = request.headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }

  // Fallback (Vercel always provides X-Forwarded-For)
  return 'unknown';
}

export async function GET(request: NextRequest) {
  try {
    const clientIp = getClientIp(request);

    // Get whitelist from environment variable (comma-separated IPs)
    const whitelist = process.env.IP_WHITELIST?.split(',').map(ip => ip.trim()) || [];

    // SERVER-SIDE LOGGING
    console.log('='.repeat(60));
    console.log('🔍 IP CHECK REQUEST');
    console.log('Client IP detected:', clientIp);
    console.log('IP_WHITELIST env var:', process.env.IP_WHITELIST || '(not set)');
    console.log('Parsed whitelist array:', whitelist);
    console.log('X-Forwarded-For header:', request.headers.get('x-forwarded-for'));
    console.log('X-Real-IP header:', request.headers.get('x-real-ip'));
    console.log('='.repeat(60));

    // Check if IP is in whitelist
    const isWhitelisted = whitelist.includes(clientIp) ||
                         whitelist.includes('*') || // Allow all if wildcard
                         clientIp === '127.0.0.1' || // Always allow localhost
                         clientIp === '::1'; // IPv6 localhost

    console.log('✅ Is IP whitelisted?', isWhitelisted);

    if (isWhitelisted) {
      // Set a cookie to remember this IP is approved (7 days)
      const cookieStore = await cookies();
      cookieStore.set('rf_ip_approved', 'true', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
      });

      return NextResponse.json({
        approved: true,
        message: 'IP approved',
        redirectTo: '/dashboard',
      });
    }

    console.log('❌ Access denied for IP:', clientIp);

    return NextResponse.json({
      approved: false,
      message: 'IP not whitelisted',
      clientIp: clientIp, // Always show IP for debugging (remove after launch)
      whitelist: whitelist, // Show whitelist for debugging (remove after launch)
    });
  } catch (error) {
    console.error('IP check error:', error);
    return NextResponse.json(
      { approved: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Also support POST for explicit IP checks
export async function POST(request: NextRequest) {
  return GET(request);
}
