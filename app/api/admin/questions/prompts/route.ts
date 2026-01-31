// File: app/api/admin/questions/prompts/route.ts
// Created: 2024-12-26
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Prompt Templates CRUD API
// PURPOSE: Manage prompt template library (GET, POST, PUT, DELETE)
// CHANGES v1.1.0: Allow deletion of default templates (UI shows warning)

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// ============================================================================
// GET - Fetch prompt templates
// ============================================================================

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

    const { searchParams } = new URL(request.url);
    const isPublic = searchParams.get('is_public');
    const lifeStage = searchParams.get('life_stage');

    let query = supabase
      .from('prompt_templates')
      .select('*')
      .order('created_at', { ascending: false });

    // Filter by is_public if specified
    if (isPublic !== null) {
      query = query.eq('is_public', isPublic === 'true');
    }

    // Filter by life_stage if specified
    if (lifeStage) {
      query = query.eq('life_stage', lifeStage);
    }

    const { data: templates, error } = await query;

    if (error) {
      console.error('Error fetching templates:', error);
      return NextResponse.json(
        { error: 'Failed to fetch templates' },
        { status: 500 }
      );
    }

    return NextResponse.json({ templates: templates || [] });

  } catch (error) {
    console.error('GET prompts error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// ============================================================================
// POST - Create new prompt template
// ============================================================================

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const {
      name,
      description,
      system_prompt,
      user_prompt_template,
      life_stage,
      is_default,
      is_public
    } = await request.json();

    // Validate required fields
    if (!name || !system_prompt || !user_prompt_template) {
      return NextResponse.json(
        { error: 'Missing required fields: name, system_prompt, user_prompt_template' },
        { status: 400 }
      );
    }

    // If setting as default, unset other defaults
    if (is_default) {
      await supabase
        .from('prompt_templates')
        .update({ is_default: false })
        .eq('is_default', true);
    }

    // Insert new prompt
    const { data: newPrompt, error } = await supabase
      .from('prompt_templates')
      .insert({
        name,
        description: description || null,
        system_prompt,
        user_prompt_template,
        life_stage: life_stage || null,
        is_default: is_default || false,
        is_public: is_public !== false, // Default to true
        created_by: userId
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating prompt:', error);
      return NextResponse.json(
        { error: 'Failed to create prompt template' },
        { status: 500 }
      );
    }

    return NextResponse.json({ prompt: newPrompt }, { status: 201 });

  } catch (error) {
    console.error('POST prompt error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// ============================================================================
// PUT - Update existing prompt template
// ============================================================================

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

    const {
      id,
      name,
      description,
      system_prompt,
      user_prompt_template,
      life_stage,
      is_default,
      is_public
    } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: 'Missing required field: id' },
        { status: 400 }
      );
    }

    // Check if prompt exists
    const { data: existing } = await supabase
      .from('prompt_templates')
      .select('id')
      .eq('id', id)
      .single();

    if (!existing) {
      return NextResponse.json(
        { error: 'Prompt template not found' },
        { status: 404 }
      );
    }

    // If setting as default, unset other defaults
    if (is_default) {
      await supabase
        .from('prompt_templates')
        .update({ is_default: false })
        .eq('is_default', true)
        .neq('id', id);
    }

    // Build update object
    const updates: any = { updated_at: new Date().toISOString() };
    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;
    if (system_prompt !== undefined) updates.system_prompt = system_prompt;
    if (user_prompt_template !== undefined) updates.user_prompt_template = user_prompt_template;
    if (life_stage !== undefined) updates.life_stage = life_stage;
    if (is_default !== undefined) updates.is_default = is_default;
    if (is_public !== undefined) updates.is_public = is_public;

    // Update prompt
    const { data: updatedPrompt, error } = await supabase
      .from('prompt_templates')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating prompt:', error);
      return NextResponse.json(
        { error: 'Failed to update prompt template' },
        { status: 500 }
      );
    }

    return NextResponse.json({ prompt: updatedPrompt });

  } catch (error) {
    console.error('PUT prompt error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// ============================================================================
// DELETE - Remove prompt template
// ============================================================================

export async function DELETE(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Missing required parameter: id' },
        { status: 400 }
      );
    }

    // Check if prompt exists
    const { data: prompt } = await supabase
      .from('prompt_templates')
      .select('is_default, name')
      .eq('id', id)
      .single();

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt template not found' },
        { status: 404 }
      );
    }

    // Allow deletion of default templates (user will be warned in UI)
    // Delete prompt
    const { error } = await supabase
      .from('prompt_templates')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting prompt:', error);
      return NextResponse.json(
        { error: 'Failed to delete prompt template' },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      message: `Prompt template "${prompt.name}" deleted successfully`
    });

  } catch (error) {
    console.error('DELETE prompt error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
