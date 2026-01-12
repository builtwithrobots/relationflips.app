// File: app/api/admin/tags/merge/route.ts
// Created: 2026-01-11
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Merge Tags API
// CHANGES: Initial creation - combine duplicate tags into single tag

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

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

    const body = await request.json();
    const { target_tag_id, source_tag_ids } = body;

    if (!target_tag_id || !source_tag_ids || !Array.isArray(source_tag_ids)) {
      return NextResponse.json(
        { error: 'Missing required fields: target_tag_id, source_tag_ids (array)' },
        { status: 400 }
      );
    }

    if (source_tag_ids.length === 0) {
      return NextResponse.json(
        { error: 'At least one source tag required' },
        { status: 400 }
      );
    }

    // Get target tag
    const { data: targetTag, error: targetError } = await supabase
      .from('micro_journey_tags')
      .select('*')
      .eq('id', target_tag_id)
      .single();

    if (targetError || !targetTag) {
      return NextResponse.json({ error: 'Target tag not found' }, { status: 404 });
    }

    // Get source tags
    const { data: sourceTags, error: sourceError } = await supabase
      .from('micro_journey_tags')
      .select('*')
      .in('id', source_tag_ids);

    if (sourceError || !sourceTags || sourceTags.length === 0) {
      return NextResponse.json({ error: 'Source tags not found' }, { status: 404 });
    }

    // Calculate total usage count
    const totalUsageCount = sourceTags.reduce((sum, tag) => sum + tag.usage_count, 0) + targetTag.usage_count;

    console.log(`[Merge Tags] Merging ${sourceTags.length} tags into "${targetTag.tag_name}"`);
    console.log(`[Merge Tags] Total usage count: ${totalUsageCount}`);

    // Get all books that use any of the source tags
    const sourceTagNames = sourceTags.map(t => t.tag_name);
    const { data: books, error: booksError } = await supabase
      .from('foundation_books')
      .select('id, micro_journey_tags');

    if (booksError) {
      console.error('[Merge Tags] Failed to fetch books:', booksError);
      return NextResponse.json({ error: 'Failed to fetch books' }, { status: 500 });
    }

    // Update books: replace source tags with target tag
    let booksUpdated = 0;
    if (books) {
      for (const book of books) {
        const currentTags = book.micro_journey_tags || [];
        const hasSourceTag = currentTags.some((tag: string) => sourceTagNames.includes(tag));
        
        if (hasSourceTag) {
          // Remove all source tags, add target tag if not present
          let newTags = currentTags.filter((tag: string) => !sourceTagNames.includes(tag));
          if (!newTags.includes(targetTag.tag_name)) {
            newTags.push(targetTag.tag_name);
          }

          const { error: updateError } = await supabase
            .from('foundation_books')
            .update({ micro_journey_tags: newTags })
            .eq('id', book.id);

          if (updateError) {
            console.error(`[Merge Tags] Failed to update book ${book.id}:`, updateError);
          } else {
            booksUpdated++;
          }
        }
      }
    }

    console.log(`[Merge Tags] Updated ${booksUpdated} books`);

    // Update target tag usage count
    const { error: updateError } = await supabase
      .from('micro_journey_tags')
      .update({ usage_count: totalUsageCount })
      .eq('id', target_tag_id);

    if (updateError) {
      console.error('[Merge Tags] Failed to update target tag:', updateError);
      return NextResponse.json({ error: 'Failed to update target tag' }, { status: 500 });
    }

    // Delete source tags
    const { error: deleteError } = await supabase
      .from('micro_journey_tags')
      .delete()
      .in('id', source_tag_ids);

    if (deleteError) {
      console.error('[Merge Tags] Failed to delete source tags:', deleteError);
      return NextResponse.json({ error: 'Failed to delete source tags' }, { status: 500 });
    }

    console.log(`[Merge Tags] Successfully merged ${sourceTags.length} tags into "${targetTag.tag_name}"`);

    return NextResponse.json({ 
      success: true,
      merged_tags: sourceTags.length,
      books_updated: booksUpdated,
      target_tag: targetTag.tag_name,
      new_usage_count: totalUsageCount
    }, { status: 200 });

  } catch (error: any) {
    console.error('[Merge Tags] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 });
  }
}
