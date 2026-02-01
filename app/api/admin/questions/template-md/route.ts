// File: app/api/admin/questions/template-md/route.ts
// Created: 2026-02-01
// Version: 1.0.0
// RelationFlips™ - Markdown Template Download API
// PURPOSE: Generate markdown template for bulk question upload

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
    // 2. GENERATE MARKDOWN TEMPLATE
    // ============================================================================

    const markdownContent = `# RelationFlips Questions Batch

Upload instructions:
1. Fill out question blocks below (each block separated by --- dividers)
2. Delete the example questions
3. Save this file as .md (e.g., trust-questions-batch-1.md)
4. Upload to Question Management

Required fields:
- question_text: The actual question (max 180 chars)
- foundation: trust, communication, intimacy, safety, boundaries, respect, playfulness, vision, honesty, humor, emotional_intelligence, integrity
- vibe: chill, bold, wild (ensure variety - avoid all chill)
- character_count: Max 180 characters
- why_it_matters: 20-100 characters, friend tone (not academic)

Optional fields:
- player_number: both, couples, group (default: both)
- target_audience: social, dating, engaged, married, single (default: social)
- notes: Your reference notes (e.g., "batch A", "trust core")

---
question_text: What's a time you trusted your gut over everyone's advice - what happened?
foundation: trust
vibe: bold
character_count: 79
why_it_matters: Shows how we balance inner wisdom with external noise
player_number: both
target_audience: social
notes: Example question 1 - bold vibe
---

---
question_text: When's the last time someone really came through for you when you needed them?
foundation: trust
vibe: chill
character_count: 82
why_it_matters: Recent trust experiences reveal what dependability looks like
player_number: both
target_audience: social
notes: Example question 2 - chill vibe
---

---
question_text: When did you realize you can depend on yourself?
foundation: trust
vibe: bold
character_count: 52
why_it_matters: Explores the foundation of self-trust and confidence
player_number: both
target_audience: social
notes: Example question 3 - short question
---

---
question_text:
foundation:
vibe:
character_count:
why_it_matters:
player_number: both
target_audience: social
notes:
---

---
question_text:
foundation:
vibe:
character_count:
why_it_matters:
player_number: both
target_audience: social
notes:
---
`;

    // ============================================================================
    // 3. RETURN MARKDOWN FILE
    // ============================================================================

    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `relationflips-questions-${timestamp}.md`;

    return new NextResponse(markdownContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error: any) {
    console.error('[Template MD API] Error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error.message || 'Failed to generate template'
      },
      { status: 500 }
    );
  }
}
