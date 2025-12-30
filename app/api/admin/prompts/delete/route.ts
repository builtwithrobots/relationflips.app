// File: app/api/admin/prompts/delete/route.ts
// Created: 2024-12-30
// Version: 1.0.0
// Last Version: N/A (new file)
// RelationFlips™ - Delete Prompt Starter API

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function DELETE(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const promptId = searchParams.get('id');

    if (!promptId) {
      return NextResponse.json(
        { error: 'Missing required parameter: id' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('prompt_starters')
      .delete()
      .eq('id', promptId)
      .select()
      .single();

    if (error) {
      console.error('[Delete Prompt] Database error:', error);
      return NextResponse.json({ 
        error: 'Failed to delete prompt', 
        details: error.message 
      }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ 
        error: 'Prompt not found' 
      }, { status: 404 });
    }

    console.log(`[Delete Prompt] Deleted: ${data.label} (ID: ${promptId})`);
    
    return NextResponse.json({ 
      success: true, 
      message: 'Prompt deleted successfully',
      deletedPrompt: data 
    }, { status: 200 });

  } catch (error: any) {
    console.error('[Delete Prompt] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message || 'Unknown error'
    }, { status: 500 });
  }
}
