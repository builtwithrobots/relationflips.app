// File: app/rfadmin/question-mgmt/components/upload/file-parser.ts
// Created: 2026-01-21
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - File Parser Service
// PURPOSE: Parse XLSX, XLS, and CSV files for bulk question upload

import { ParsedQuestion, ValidationError } from './types';

// ============================================================================
// DEPENDENCIES REQUIRED (to be installed):
// npm install xlsx papaparse
// npm install -D @types/papaparse
// ============================================================================

const MAX_ROWS = 500;

const REQUIRED_COLUMNS = [
  'question_text',
  'foundation',
  'vibe',
  'player_number',
  'directed',
  'template_if_directed',
  'character_count',
  'why_it_matters',
  'book_recommendation',
  'amazon_link',
  'relationship_stage',
  'target_audience'
];

const OPTIONAL_COLUMNS = [
  'formula_number',
  'formula_name'
];

interface ParseResult {
  questions: ParsedQuestion[];
  errors: ValidationError[];
  warnings: string[];
}

/**
 * Parse uploaded file based on extension
 */
export async function parseFile(file: File): Promise<ParseResult> {
  const extension = file.name.toLowerCase().slice(file.name.lastIndexOf('.'));

  try {
    if (extension === '.csv') {
      return await parseCSV(file);
    } else if (extension === '.xlsx' || extension === '.xls') {
      return await parseExcel(file);
    } else {
      return {
        questions: [],
        errors: [{
          rowNumber: 0,
          field: 'file',
          message: `Unsupported file type: ${extension}`,
          severity: 'error'
        }],
        warnings: []
      };
    }
  } catch (error: any) {
    return {
      questions: [],
      errors: [{
        rowNumber: 0,
        field: 'file',
        message: `Failed to parse file: ${error.message}`,
        severity: 'error'
      }],
      warnings: []
    };
  }
}

/**
 * Parse CSV file using papaparse
 */
async function parseCSV(file: File): Promise<ParseResult> {
  // TODO: Implement after installing papaparse
  // const Papa = await import('papaparse');

  return new Promise((resolve) => {
    // Placeholder implementation
    resolve({
      questions: [],
      errors: [{
        rowNumber: 0,
        field: 'parser',
        message: 'CSV parsing not yet implemented. Install papaparse library.',
        severity: 'error'
      }],
      warnings: []
    });

    /* Full implementation after installing papaparse:
    const reader = new FileReader();

    reader.onload = (e) => {
      const text = e.target?.result as string;

      Papa.parse(text, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const parsed = processRows(results.data, results.meta.fields || []);
          resolve(parsed);
        },
        error: (error) => {
          resolve({
            questions: [],
            errors: [{
              rowNumber: 0,
              field: 'csv',
              message: error.message,
              severity: 'error'
            }],
            warnings: []
          });
        }
      });
    };

    reader.readAsText(file);
    */
  });
}

/**
 * Parse Excel file using xlsx
 */
async function parseExcel(file: File): Promise<ParseResult> {
  // TODO: Implement after installing xlsx
  // const XLSX = await import('xlsx');

  return new Promise((resolve) => {
    // Placeholder implementation
    resolve({
      questions: [],
      errors: [{
        rowNumber: 0,
        field: 'parser',
        message: 'Excel parsing not yet implemented. Install xlsx library.',
        severity: 'error'
      }],
      warnings: []
    });

    /* Full implementation after installing xlsx:
    const reader = new FileReader();

    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: 'array' });

      // Read first sheet
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      // Convert to JSON
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { raw: false });
      const headers = Object.keys(jsonData[0] || {});

      const parsed = processRows(jsonData, headers);
      resolve(parsed);
    };

    reader.readAsArrayBuffer(file);
    */
  });
}

/**
 * Process parsed rows into ParsedQuestion objects with validation
 */
function processRows(rows: any[], headers: string[]): ParseResult {
  const questions: ParsedQuestion[] = [];
  const errors: ValidationError[] = [];
  const warnings: string[] = [];

  // Validate headers
  const missingColumns = REQUIRED_COLUMNS.filter(col => !headers.includes(col));
  if (missingColumns.length > 0) {
    errors.push({
      rowNumber: 0,
      field: 'headers',
      message: `Missing required columns: ${missingColumns.join(', ')}`,
      severity: 'error'
    });
    return { questions, errors, warnings };
  }

  // Check row count
  if (rows.length > MAX_ROWS) {
    errors.push({
      rowNumber: 0,
      field: 'file',
      message: `File contains ${rows.length} rows. Maximum allowed is ${MAX_ROWS}.`,
      severity: 'error'
    });
    return { questions, errors, warnings };
  }

  // Process each row
  rows.forEach((row, index) => {
    const rowNumber = index + 2; // +2 because row 1 is headers, and arrays are 0-indexed
    const rowErrors = validateRow(row, rowNumber);

    if (rowErrors.length > 0) {
      errors.push(...rowErrors);
    }

    // Parse into ParsedQuestion format
    const question: ParsedQuestion = {
      rowNumber,
      question_text: String(row.question_text || '').trim(),
      foundation: String(row.foundation || '').trim().toLowerCase(),
      vibe: String(row.vibe || '').trim().toLowerCase(),
      player_number: String(row.player_number || '').trim().toLowerCase(),
      directed: String(row.directed || '').trim() === 'true' ? 'true' : null,
      template_if_directed: row.template_if_directed ? String(row.template_if_directed).trim() : null,
      character_count: parseInt(String(row.character_count || '0'), 10),
      why_it_matters: String(row.why_it_matters || '').trim(),
      book_recommendation: String(row.book_recommendation || '').trim(),
      amazon_link: String(row.amazon_link || '').trim(),
      relationship_stage: String(row.relationship_stage || '').trim(),
      relationship_stage_array: parseRelationshipStages(String(row.relationship_stage || '')),
      target_audience: String(row.target_audience || '').trim().toLowerCase(),
      formula_number: row.formula_number ? parseInt(String(row.formula_number), 10) : null,
      formula_name: row.formula_name ? String(row.formula_name).trim() : null
    };

    questions.push(question);
  });

  return { questions, errors, warnings };
}

/**
 * Validate a single row
 */
function validateRow(row: any, rowNumber: number): ValidationError[] {
  const errors: ValidationError[] = [];

  // Check required fields
  REQUIRED_COLUMNS.forEach(field => {
    const value = row[field];
    if (!value || String(value).trim() === '') {
      errors.push({
        rowNumber,
        field,
        message: `Missing required field: ${field}`,
        severity: 'error'
      });
    }
  });

  // Validate vibe
  const vibe = String(row.vibe || '').trim().toLowerCase();
  if (vibe && !['chill', 'bold', 'wild'].includes(vibe)) {
    errors.push({
      rowNumber,
      field: 'vibe',
      message: `Invalid vibe "${vibe}". Must be: chill, bold, or wild`,
      severity: 'error'
    });
  }

  // Validate player_number
  const playerNumber = String(row.player_number || '').trim().toLowerCase();
  if (playerNumber && !['couples', 'group', 'both'].includes(playerNumber)) {
    errors.push({
      rowNumber,
      field: 'player_number',
      message: `Invalid player_number "${playerNumber}". Must be: couples, group, or both`,
      severity: 'error'
    });
  }

  // Validate directed + template_if_directed
  const directed = String(row.directed || '').trim();
  const template = String(row.template_if_directed || '').trim();

  if (directed === 'true' && !template) {
    errors.push({
      rowNumber,
      field: 'template_if_directed',
      message: 'template_if_directed is required when directed is "true"',
      severity: 'error'
    });
  }

  // Validate character_count
  const charCount = parseInt(String(row.character_count || '0'), 10);
  if (isNaN(charCount) || charCount <= 0) {
    errors.push({
      rowNumber,
      field: 'character_count',
      message: 'character_count must be a positive number',
      severity: 'error'
    });
  }

  // Validate URL format
  const amazonLink = String(row.amazon_link || '').trim();
  if (amazonLink && !isValidURL(amazonLink)) {
    errors.push({
      rowNumber,
      field: 'amazon_link',
      message: 'amazon_link must be a valid URL',
      severity: 'error'
    });
  }

  return errors;
}

/**
 * Parse comma-separated relationship stages
 */
function parseRelationshipStages(input: string): string[] {
  return input
    .split(',')
    .map(s => s.trim())
    .filter(s => s.length > 0);
}

/**
 * Validate URL format
 */
function isValidURL(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}
