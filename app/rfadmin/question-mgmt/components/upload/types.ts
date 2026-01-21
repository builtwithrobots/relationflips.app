// File: app/rfadmin/question-mgmt/components/upload/types.ts
// Created: 2026-01-21
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Bulk Upload Type Definitions

export interface ParsedQuestion {
  rowNumber: number;
  question_text: string;
  foundation: string;
  vibe: string;
  player_number: string;
  directed: string | null;
  template_if_directed: string | null;
  character_count: number;
  why_it_matters: string;
  book_recommendation: string;
  amazon_link: string;
  relationship_stage: string; // Comma-separated input
  relationship_stage_array?: string[]; // Parsed array
  target_audience: string;
  formula_number: number | null;
  formula_name: string | null;
}

export interface ValidationError {
  rowNumber: number;
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface StageMapping {
  invalidStage: string;
  mappedTo: string;
}

export interface UploadStatistics {
  totalRows: number;
  validRows: number;
  errorRows: number;
  warningRows: number;
}

export interface RelationshipStage {
  id: string;
  display_name: string;
  description: string;
  sort_order: number;
  is_active: boolean;
}
