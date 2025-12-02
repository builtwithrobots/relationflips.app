// File: app/api/site-auth/route.ts
// Created: 2025-12-01
// Version: 1.0.0
// RelationFlips™ - Password auth API (remove before launch)

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const PASSWORD = process.env.SITE_PASSWORD || 'H0tC0ff332025';

export async function POST(request: Request) {
  const { password } = await request.json();

  if (password === PASSWORD) {
    cookies().set('site-auth', PASSWORD, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });

    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
}
