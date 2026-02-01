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

    // CSV Headers (8 required fields for upload)
    const headers = [
      'question_text',
      'player_number',
      'foundation',
      'vibe',
      'character_count',
      'why_it_matters',
      'target_audience',
      'notes'
    ];

    // Example rows showing proper format
    const exampleRows = [
      {
        question_text: "What's a time you trusted your gut over everyone's advice - what happened?",
        player_number: 'both',
        foundation: 'trust',
        vibe: 'bold',
        character_count: '79',
        why_it_matters: 'Shows how we balance inner wisdom with external noise',
        target_audience: 'social',
        notes: ''
      },
      {
        question_text: "When's the last time someone really came through for you when you needed them?",
        player_number: 'both',
        foundation: 'trust',
        vibe: 'chill',
        character_count: '82',
        why_it_matters: 'Recent trust experiences reveal what dependability looks like',
        target_audience: 'social',
        notes: ''
      },
      {
        question_text: 'When did you realize you can depend on yourself?',
        player_number: 'both',
        foundation: 'trust',
        vibe: 'bold',
        character_count: '52',
        why_it_matters: 'Explores the foundation of self-trust and confidence',
        target_audience: 'social',
        notes: 'Short question example'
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
    csvRows.push('# REQUIRED: question_text, foundation, vibe, character_count, why_it_matters');
    csvRows.push('# player_number: "both", "couples", or "group" (default: both)');
    csvRows.push('# foundation: trust, communication, intimacy, safety, boundaries, respect, playfulness, vision, honesty, humor, emotional_intelligence, integrity');
    csvRows.push('# vibe: chill, bold, wild (ensure variety - avoid all chill)');
    csvRows.push('# character_count: Max 180 characters');
    csvRows.push('# why_it_matters: 20-100 characters, friend tone (not academic)');
    csvRows.push('# target_audience: social, dating, engaged, married, single (default: social)');
    csvRows.push('# notes: Optional notes for your reference (e.g., "batch A", "needs review")');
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
