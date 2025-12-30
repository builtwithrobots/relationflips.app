// File: app/api/admin/affiliate-config/route.ts
// Created: 2024-12-30
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Affiliate Config API
// CHANGES v1.0.1: Fixed column name - affiliate_tag instead of tag

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// GET - Fetch current affiliate config
export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { data: config, error } = await supabase
      .from('affiliate_config')
      .select('*')
      .eq('is_active', true)
      .in('provider', ['amazon', 'audible']);

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to fetch config' }, { status: 500 });
    }

    // Format response
    const response = {
      amazon: {
        tag: config?.find(c => c.provider === 'amazon')?.affiliate_tag || '',
        notes: config?.find(c => c.provider === 'amazon')?.notes || ''
      },
      audible: {
        tag: config?.find(c => c.provider === 'audible')?.affiliate_tag || '',
        notes: config?.find(c => c.provider === 'audible')?.notes || ''
      }
    };

    return NextResponse.json(response);

  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PUT - Update affiliate config
export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { amazon, audible } = body;

    // Update Amazon config
    if (amazon?.tag) {
      const { error: amazonError } = await supabase
        .from('affiliate_config')
        .update({
          affiliate_tag: amazon.tag,
          notes: amazon.notes || null
        })
        .eq('provider', 'amazon');

      if (amazonError) {
        console.error('Amazon update error:', amazonError);
        throw new Error('Failed to update Amazon config');
      }
    }

    // Update Audible config
    if (audible?.tag) {
      const { error: audibleError } = await supabase
        .from('affiliate_config')
        .update({
          affiliate_tag: audible.tag,
          notes: audible.notes || null
        })
        .eq('provider', 'audible');

      if (audibleError) {
        console.error('Audible update error:', audibleError);
        throw new Error('Failed to update Audible config');
      }
    }

    console.log(`[Affiliate Config] Updated by admin: ${userId}`);

    return NextResponse.json({ success: true });

  } catch (error: any) {
    console.error('Server error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 });
  }
}
