// File: app/api/admin/book-prompts/create/route.ts
// Created: 2026-01-01
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Create Book Prompt Template API
// CHANGES: Initial creation

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    // Admin auth check
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Parse request body
    const {
      name,
      description,
      system_prompt,
      foundation,
      vibe_level,
      is_public
    } = await request.json();

    // Validate required fields
    if (!name || !system_prompt || !foundation || !vibe_level) {
      return NextResponse.json(
        { error: 'Missing required fields: name, system_prompt, foundation, vibe_level' },
        { status: 400 }
      );
    }

    // Insert template
    const { data: template, error } = await supabase
      .from('book_prompt_templates')
      .insert({
        name,
        description,
        system_prompt,
        foundation,
        vibe_level,
        is_public: is_public !== undefined ? is_public : true,
        created_by: userId
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating book prompt template:', error);
      return NextResponse.json(
        { error: 'Failed to create template' },
        { status: 500 }
      );
    }

    return NextResponse.json({ template }, { status: 201 });

  } catch (error) {
    console.error('POST book prompt error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
