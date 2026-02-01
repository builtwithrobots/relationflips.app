// File: app/api/admin/questions/template/route.ts
// Created: 2026-02-01
// Version: 1.0.0
// RelationFlips™ - CSV Template Download API
// PURPOSE: Generate CSV template for bulk question upload

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';

export async function GET(request: NextRequest) {
  try {
    // ============================================================================
    // 1. AUTHENTICATION
    // ============================================================================

    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden - Admin access required' },
        { status: 403 }
      );
    }

    // ============================================================================
    // 2. GENERATE CSV TEMPLATE
    // ============================================================================

    // CSV Headers (11 required fields for upload)
    const headers = [
      'question_text',
      'template_if_directed',
      'directed',
      'player_number',
      'foundation',
      'vibe',
      'character_count',
      'why_it_matters',
      'book_recommendation',
      'amazon_link',
      'target_audience'
    ];

    // Example rows showing proper format
    const exampleRows = [
      {
        question_text: "What's a time you trusted your gut over everyone's advice - what happened?",
        template_if_directed: '',
        directed: '',
        player_number: 'both',
        foundation: 'trust',
        vibe: 'bold',
        character_count: '79',
        why_it_matters: 'Shows how we balance inner wisdom with external noise',
        book_recommendation: '',
        amazon_link: '',
        target_audience: 'social'
      },
      {
        question_text: '',
        template_if_directed: '[GUEST] - When\'s a moment [HOST] showed you a side that made you trust them more?',
        directed: 'true',
        player_number: 'couples',
        foundation: 'trust',
        vibe: 'chill',
        character_count: '81',
        why_it_matters: 'Shows how we recognize authenticity through specific behaviors',
        book_recommendation: 'The Gifts of Imperfection',
        amazon_link: 'https://amazon.com/dp/0593340868',
        target_audience: 'social'
      },
      {
        question_text: 'When did you realize you can depend on yourself?',
        template_if_directed: '',
        directed: '',
        player_number: 'both',
        foundation: 'trust',
        vibe: 'bold',
        character_count: '52',
        why_it_matters: 'Explores the foundation of self-trust and inner confidence',
        book_recommendation: '',
        amazon_link: '',
        target_audience: 'social'
      }
    ];

    // ============================================================================
    // 3. BUILD CSV CONTENT
    // ============================================================================

    // Helper function to escape CSV values
    const escapeCsvValue = (value: string): string => {
      if (!value) return '';
      // If value contains comma, newline, or quote, wrap in quotes and escape internal quotes
      if (value.includes(',') || value.includes('\n') || value.includes('"')) {
        return `"${value.replace(/"/g, '""')}"`;
      }
      return value;
    };

    // Build CSV rows
    const csvRows: string[] = [];

    // Add header row
    csvRows.push(headers.join(','));

    // Add comment row with instructions
    csvRows.push('# Instructions: Fill out the rows below. Delete example rows when done. Save as CSV and upload.');
    csvRows.push('# REQUIRED: question_text OR template_if_directed, foundation, vibe, character_count, why_it_matters');
    csvRows.push('# directed: Leave empty for universal questions, use "true" for directed questions');
    csvRows.push('# player_number: "both", "couples", or "group"');
    csvRows.push('# foundation: trust, communication, intimacy, safety, boundaries, respect, playfulness, vision, honesty, humor, emotional_intelligence, integrity');
    csvRows.push('# vibe: chill, bold, wild');
    csvRows.push('# character_count: Max 180 characters (excluding [HOST]/[GUEST] tokens)');
    csvRows.push('');

    // Add example rows
    exampleRows.forEach(row => {
      const rowValues = headers.map(header =>
        escapeCsvValue(row[header as keyof typeof row] || '')
      );
      csvRows.push(rowValues.join(','));
    });

    // Join all rows
    const csvContent = csvRows.join('\n');

    // ============================================================================
    // 4. RETURN CSV FILE
    // ============================================================================

    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `relationflips-questions-template-${timestamp}.csv`;

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-cache'
      }
    });

  } catch (error: any) {
    console.error('[CSV Template] Error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error.message || 'Failed to generate CSV template'
      },
      { status: 500 }
    );
  }
}
