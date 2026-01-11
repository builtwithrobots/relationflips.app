// File: app/api/admin/books/utils/bookFieldMapper.ts
// Created: 2026-01-01
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Book Field Mapper Utility
// CHANGES v1.1.0: Added related_foundations and relationship_stage fields

/**
 * Maps request body to database insert format
 * Ensures all fields are consistently handled with proper defaults
 */
export function mapBookFieldsForInsert(body: any) {
  return {
    asin: body.asin,
    audible_asin: body.audible_asin || null,
    audible_available: body.audible_available || false,
    author: body.author,
    availability_status: body.availability_status || 'available',
    content_badges: body.content_badges || [],
    cover_image_url: body.cover_image_url || null,
    foundation: body.foundation,
    related_foundations: body.related_foundations || [],
    micro_journey_tags: body.micro_journey_tags || [],
    positioning_notes: body.positioning_notes || null,
    priority_level: body.priority_level || 'primary',
    rating: body.rating || null,
    relationship_stage: body.relationship_stage || ['universal'],
    review_count: body.review_count || null,
    review_summary: body.review_summary || null,
    summary: body.summary || null,
    title: body.title,
    vibe_level: body.vibe_level,
    why_it_matters: body.why_it_matters || null,
  };
}

/**
 * Maps request body to database update format
 * Only includes fields that are explicitly provided (undefined fields excluded)
 */
export function mapBookFieldsForUpdate(updates: any) {
  const updateData: any = {};
  
  // Alphabetically ordered field mapping
  if (updates.asin !== undefined) updateData.asin = updates.asin;
  if (updates.audible_asin !== undefined) updateData.audible_asin = updates.audible_asin;
  if (updates.audible_available !== undefined) updateData.audible_available = updates.audible_available;
  if (updates.author !== undefined) updateData.author = updates.author;
  if (updates.availability_status !== undefined) updateData.availability_status = updates.availability_status;
  if (updates.content_badges !== undefined) updateData.content_badges = updates.content_badges;
  if (updates.cover_image_url !== undefined) updateData.cover_image_url = updates.cover_image_url;
  if (updates.foundation !== undefined) updateData.foundation = updates.foundation;
  if (updates.related_foundations !== undefined) updateData.related_foundations = updates.related_foundations;
  if (updates.micro_journey_tags !== undefined) updateData.micro_journey_tags = updates.micro_journey_tags;
  if (updates.positioning_notes !== undefined) updateData.positioning_notes = updates.positioning_notes;
  if (updates.priority_level !== undefined) updateData.priority_level = updates.priority_level;
  if (updates.rating !== undefined) updateData.rating = updates.rating;
  if (updates.relationship_stage !== undefined) updateData.relationship_stage = updates.relationship_stage;
  if (updates.review_count !== undefined) updateData.review_count = updates.review_count;
  if (updates.review_summary !== undefined) updateData.review_summary = updates.review_summary;
  if (updates.summary !== undefined) updateData.summary = updates.summary;
  if (updates.title !== undefined) updateData.title = updates.title;
  if (updates.vibe_level !== undefined) updateData.vibe_level = updates.vibe_level;
  if (updates.why_it_matters !== undefined) updateData.why_it_matters = updates.why_it_matters;
  
  // Always update timestamp
  updateData.updated_at = new Date().toISOString();
  
  return updateData;
}

/**
 * Required fields for book creation validation
 */
export const REQUIRED_BOOK_FIELDS = [
  'asin',
  'author', 
  'foundation',
  'title',
  'vibe_level'
] as const;

/**
 * Validates that all required fields are present in request body
 */
export function validateRequiredBookFields(body: any): string | null {
  const missing = REQUIRED_BOOK_FIELDS.filter(field => !body[field]);
  
  if (missing.length > 0) {
    return `Missing required fields: ${missing.join(', ')}`;
  }
  
  return null;
}
