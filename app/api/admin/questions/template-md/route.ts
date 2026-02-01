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
- question_text: The actual question (max 180 chars, no "Like" or "So" openers, no em-dashes)
- foundation: trust, communication, intimacy, safety, boundaries, respect, playfulness, vision, honesty, humor, emotional_intelligence, integrity
- vibe: chill (entry level), bold (peeling layers), wild (exploring complexity)
- character_count: Max 180 characters
- why_it_matters: 30-200 characters, relationship coach voice with psychological insight

Optional fields:
- player_number: both, couples, group (default: both)
- target_audience: social, dating, engaged, married, single (default: social)
- notes: Your reference notes (e.g., "batch A", "trust core")

---
question_text: What's your tell when someone's earned your trust?
foundation: trust
vibe: chill
character_count: 54
why_it_matters: We all have trust signals we're barely aware of - naming them helps us understand who gets past our walls and why we let them in.
player_number: both
target_audience: social
notes: Short chill question - accessible entry point
---

---
question_text: When do you catch yourself repeating a pattern you swore you'd break?
foundation: honesty
vibe: bold
character_count: 76
why_it_matters: The patterns we repeat aren't failures of willpower - they're survival strategies that once worked. Recognizing them without shame is the first step to choosing differently.
player_number: both
target_audience: social
notes: Bold - peeling layers on behavior patterns
---

---
question_text: What if the thing you're most proud of is also holding you back?
foundation: vision
vibe: wild
character_count: 69
why_it_matters: Our greatest strengths often calcify into our biggest limitations. This question invites the discomfort of holding both truths at once - the paradox where growth lives.
player_number: both
target_audience: social
notes: Wild - exploring complexity and paradox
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
