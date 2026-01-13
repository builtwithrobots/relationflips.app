// File: app/api/sessions/create-plus/route.ts
// Created: 2026-01-13
// Version: 1.0.0
// RelationFlips™ - Plus Session Creation API

import { NextRequest, NextResponse } from 'next/server';
import { createPlusSession } from '@/lib/plus-session-manager';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, participantNames, foundations, initialVibe } = body;

    if (!userId) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const session = await createPlusSession(userId, {
      sessionTitle: `${participantNames.join(' & ')} Session`,
      foundationFocus: foundations,
      hostName: participantNames[0],
      guestName: participantNames[1],
      initialVibe
    });

    if (!session) {
      return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
    }

    return NextResponse.json({ sessionId: session.id });
  } catch (err: any) {
    console.error('API Error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
