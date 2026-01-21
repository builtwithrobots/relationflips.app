// File: app/rfadmin/question-mgmt/components/upload/relationship-stage-validator.ts
// Created: 2026-01-21
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Relationship Stage Validation Service

import { RelationshipStage } from './types';

/**
 * Fetch valid relationship stages from database
 */
export async function fetchValidStages(): Promise<RelationshipStage[]> {
  try {
    const response = await fetch('/api/admin/relationship-stages');

    if (!response.ok) {
      throw new Error('Failed to fetch relationship stages');
    }

    const data = await response.json();
    return data.stages || [];
  } catch (error) {
    console.error('[Stage Validator] Error fetching stages:', error);
    return [];
  }
}

/**
 * Validate relationship stages against database
 * Returns array of invalid stages
 */
export async function validateStages(
  questions: Array<{ relationship_stage_array?: string[] }>
): Promise<{
  invalidStages: string[];
  validStages: string[];
  stageFrequency: Record<string, number>;
}> {
  const validStages = await fetchValidStages();
  const validStageIds = new Set(validStages.map(s => s.id));

  const invalidStages = new Set<string>();
  const stageFrequency: Record<string, number> = {};

  // Check each question's stages
  questions.forEach(q => {
    if (!q.relationship_stage_array) return;

    q.relationship_stage_array.forEach(stage => {
      // Track frequency
      stageFrequency[stage] = (stageFrequency[stage] || 0) + 1;

      // Check if valid
      if (!validStageIds.has(stage)) {
        invalidStages.add(stage);
      }
    });
  });

  return {
    invalidStages: Array.from(invalidStages),
    validStages: Array.from(validStageIds),
    stageFrequency
  };
}
