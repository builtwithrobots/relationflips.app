// File: app/rfadmin/question-mgmt/components/upload-tab.tsx
// Created: 2026-02-01
// Version: 3.0.0
// RelationFlips™ - Markdown Upload Tab Component

'use client';

import { useState, useRef } from 'react';
import { Upload, Download, FileText, AlertCircle, CheckCircle2, X, AlertTriangle } from 'lucide-react';

interface ParsedQuestion {
  question_text: string;
  player_number: string;
  foundation: string;
  vibe: string;
  character_count: string;
  why_it_matters: string;
  target_audience: string;
  notes: string;
}

interface ValidationError {
  row: number;
  field: string;
  message: string;
}

const VALID_FOUNDATIONS = ['trust', 'communication', 'intimacy', 'safety', 'boundaries', 'respect', 'playfulness', 'vision', 'honesty', 'humor', 'emotional_intelligence', 'integrity'];
const VALID_VIBES = ['chill', 'bold', 'wild'];
const VALID_PLAYER_NUMBERS = ['both', 'couples', 'group'];

function parseMarkdownQuestions(markdownContent: string): ParsedQuestion[] {
  // Split by --- dividers
  const blocks = markdownContent.split(/---+/);
  const questions: ParsedQuestion[] = [];

  for (const block of blocks) {
    const trimmedBlock = block.trim();

    // Skip empty blocks and header sections
    if (!trimmedBlock || trimmedBlock.startsWith('#') || trimmedBlock.startsWith('Upload instructions')) {
      continue;
    }

    // Parse key-value pairs
    const lines = trimmedBlock.split('\n');
    const question: any = {};

    for (const line of lines) {
      const colonIndex = line.indexOf(':');
      if (colonIndex === -1) continue;

      const key = line.substring(0, colonIndex).trim();
      const value = line.substring(colonIndex + 1).trim();

      if (key && value) {
        question[key] = value;
      }
    }

    // Only add if has question_text (skip empty templates)
    if (question.question_text) {
      questions.push(question as ParsedQuestion);
    }
  }

  return questions;
}

export function UploadTab() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<ParsedQuestion[]>([]);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDownloadTemplate = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch('/api/admin/questions/template-md');

      if (!response.ok) {
        throw new Error('Failed to download template');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `relationflips-questions-${new Date().toISOString().split('T')[0]}.md`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download template. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const validateQuestion = (question: ParsedQuestion, rowIndex: number): ValidationError[] => {
    const errors: ValidationError[] = [];

    if (!question.question_text) {
      errors.push({ row: rowIndex, field: 'question_text', message: 'question_text is required' });
    }

    if (!question.foundation) {
      errors.push({ row: rowIndex, field: 'foundation', message: 'Foundation is required' });
    } else if (!VALID_FOUNDATIONS.includes(question.foundation)) {
      errors.push({ row: rowIndex, field: 'foundation', message: `Invalid foundation. Must be one of: ${VALID_FOUNDATIONS.join(', ')}` });
    }

    if (!question.vibe) {
      errors.push({ row: rowIndex, field: 'vibe', message: 'Vibe is required' });
    } else if (!VALID_VIBES.includes(question.vibe)) {
      errors.push({ row: rowIndex, field: 'vibe', message: `Invalid vibe. Must be: chill, bold, or wild` });
    }

    if (question.player_number && !VALID_PLAYER_NUMBERS.includes(question.player_number)) {
      errors.push({ row: rowIndex, field: 'player_number', message: `Invalid player_number. Must be: both, couples, or group` });
    }

    const charCount = parseInt(question.character_count);
    if (isNaN(charCount) || charCount > 180) {
      errors.push({ row: rowIndex, field: 'character_count', message: 'Character count must be a number ≤180' });
    }

    if (!question.why_it_matters) {
      errors.push({ row: rowIndex, field: 'why_it_matters', message: 'why_it_matters is required' });
    } else if (question.why_it_matters.length < 30 || question.why_it_matters.length > 200) {
      errors.push({ row: rowIndex, field: 'why_it_matters', message: 'why_it_matters must be 30-200 characters' });
    }

    return errors;
  };

  const handleFileSelect = async (file: File) => {
    if (!file.name.endsWith('.md')) {
      alert('Please upload a Markdown (.md) file');
      return;
    }

    setUploadedFile(file);
    setUploadSuccess(false);

    // Read file content
    const content = await file.text();
    const questions = parseMarkdownQuestions(content);

    setParsedData(questions);

    // Validate all questions
    const allErrors: ValidationError[] = [];
    questions.forEach((question, index) => {
      const errors = validateQuestion(question, index + 1);
      allErrors.push(...errors);
    });

    setValidationErrors(allErrors);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setParsedData([]);
    setValidationErrors([]);
    setUploadSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleImportQuestions = async () => {
    if (validationErrors.length > 0) {
      alert('Please fix all validation errors before importing');
      return;
    }

    if (!uploadedFile) {
      alert('No file uploaded');
      return;
    }

    setIsUploading(true);
    try {
      const content = await uploadedFile.text();

      const response = await fetch('/api/admin/questions/upload-md', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Upload failed');
      }

      const result = await response.json();
      setUploadSuccess(true);
      alert(`Successfully imported ${result.imported} questions!`);

      setTimeout(() => {
        handleRemoveFile();
      }, 2000);
    } catch (error: any) {
      console.error('Upload error:', error);
      alert(error.message || 'Failed to upload questions. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Bulk Question Upload (Markdown)
        </h2>
        <p className="text-gray-600">
          Download the markdown template, fill it with questions (using Claude or any text editor), then upload to import in bulk.
        </p>
      </div>

      {/* Step 1: Download Template */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-8 h-8 bg-coral-500 text-white rounded-full flex items-center justify-center font-semibold text-sm">
            1
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Download Markdown Template
            </h3>
            <p className="text-gray-600 mb-4">
              Get the structured markdown template with example questions and instructions.
            </p>

            <button
              onClick={handleDownloadTemplate}
              disabled={isDownloading}
              className="px-6 py-3 bg-coral-500 text-white rounded-lg hover:bg-coral-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 font-medium"
            >
              {isDownloading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  <span>Downloading...</span>
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  <span>Download Markdown Template (.md)</span>
                </>
              )}
            </button>

            <div className="mt-4 bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Template Includes:</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>8 required fields with detailed instructions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>3 example questions (variety in vibe and length)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Simple key:value format (no CSV escaping issues)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Human-readable structure perfect for Claude</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Step 2: Fill Template */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-8 h-8 bg-coral-500 text-white rounded-full flex items-center justify-center font-semibold text-sm">
            2
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Fill Out Template
            </h3>
            <p className="text-gray-600 mb-4">
              Use Claude, any text editor, or markdown editor to fill in questions. Delete the example questions when done.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-blue-900 mb-1">Pro Tip - Use Claude to Generate Questions:</p>
                  <p className="text-blue-700 mb-2">
                    We've created a specialized markdown prompt for generating questions. Copy it from:
                  </p>
                  <code className="text-xs bg-blue-100 px-2 py-1 rounded block mb-2">
                    /docs/prompts/markdown-generation-prompt-v1.txt
                  </code>
                  <p className="text-blue-700 mb-2">
                    Paste the prompt into Claude and specify your request (e.g., "10 trust questions, 60% chill 30% bold 10% wild"). Claude outputs markdown blocks you can save and upload directly.
                  </p>
                  <p className="text-blue-700 text-xs">
                    See full workflow guide: /docs/prompts/markdown-generation-workflow.md
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p className="font-semibold text-gray-900">Required Fields:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>question_text</strong> - the actual question (max 180 chars)</li>
                <li><strong>foundation</strong> - must be valid foundation name</li>
                <li><strong>vibe</strong> - chill, bold, or wild (ensure variety)</li>
                <li><strong>character_count</strong> - max 180 characters</li>
                <li><strong>why_it_matters</strong> - 30-200 chars, relationship coach tone with psychological insight</li>
                <li><strong>player_number</strong> - both, couples, or group (default: both)</li>
                <li><strong>target_audience</strong> - social, dating, engaged, married, or single (default: social)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Step 3: Upload */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-8 h-8 bg-coral-500 text-white rounded-full flex items-center justify-center font-semibold text-sm">
            3
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Upload Markdown File
            </h3>
            <p className="text-gray-600 mb-4">
              Drag and drop your filled markdown file, or click to browse. The system will validate all questions before importing.
            </p>

            {!uploadedFile ? (
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 hover:border-coral-400 rounded-lg p-8 text-center cursor-pointer transition-colors"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".md"
                  onChange={handleFileInputChange}
                  className="hidden"
                />
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-700 font-medium mb-1">
                  Drop your markdown file here, or click to browse
                </p>
                <p className="text-gray-500 text-sm">
                  Supports .md files only
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* File Info */}
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className="w-8 h-8 text-green-600" />
                      <div>
                        <p className="font-medium text-gray-900">{uploadedFile.name}</p>
                        <p className="text-sm text-gray-500">
                          {parsedData.length} question{parsedData.length !== 1 ? 's' : ''} found
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleRemoveFile}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Validation Errors */}
                {validationErrors.length > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-red-900 mb-2">
                          {validationErrors.length} Validation Error{validationErrors.length !== 1 ? 's' : ''} Found
                        </h4>
                        <div className="space-y-1 max-h-48 overflow-y-auto">
                          {validationErrors.slice(0, 10).map((error, idx) => (
                            <p key={idx} className="text-sm text-red-700">
                              <strong>Question {error.row}, {error.field}:</strong> {error.message}
                            </p>
                          ))}
                          {validationErrors.length > 10 && (
                            <p className="text-sm text-red-600 font-medium mt-2">
                              ... and {validationErrors.length - 10} more errors
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Success Message */}
                {validationErrors.length === 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-green-900">Validation Passed</h4>
                        <p className="text-sm text-green-700 mt-1">
                          All {parsedData.length} questions are valid and ready to import.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Preview Table */}
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-900">
                      Preview (showing first 10 questions)
                    </h4>
                  </div>
                  <div className="overflow-x-auto max-h-96">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">#</th>
                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Question</th>
                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Foundation</th>
                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Vibe</th>
                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Chars</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {parsedData.slice(0, 10).map((question, idx) => (
                          <tr key={idx} className="hover:bg-gray-50">
                            <td className="px-3 py-2 text-sm text-gray-500">{idx + 1}</td>
                            <td className="px-3 py-2 text-sm text-gray-900 max-w-md truncate">
                              {question.question_text}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-600">{question.foundation}</td>
                            <td className="px-3 py-2 text-sm">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                question.vibe === 'chill' ? 'bg-blue-100 text-blue-700' :
                                question.vibe === 'bold' ? 'bg-orange-100 text-orange-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                                {question.vibe}
                              </span>
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-600">{question.character_count}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Import Button */}
                <div className="flex justify-end gap-3">
                  <button
                    onClick={handleRemoveFile}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleImportQuestions}
                    disabled={validationErrors.length > 0 || isUploading || uploadSuccess}
                    className="px-6 py-2 bg-coral-500 text-white rounded-lg hover:bg-coral-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                  >
                    {isUploading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        <span>Importing...</span>
                      </>
                    ) : uploadSuccess ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Imported!</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span>Import {parsedData.length} Question{parsedData.length !== 1 ? 's' : ''}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Need Help?</h4>
        <div className="space-y-2 text-sm text-gray-600">
          <p>
            <strong>Q: What happens to uploaded questions?</strong><br />
            A: All uploaded questions are imported with <code className="bg-gray-200 px-1 rounded">content_status: draft</code>. You can review and edit them in the Browse tab before publishing.
          </p>
          <p>
            <strong>Q: Why markdown instead of CSV?</strong><br />
            A: Markdown is easier to read and edit, no escaping issues with commas or quotes, works perfectly with Claude, and is more human-friendly for bulk editing.
          </p>
          <p>
            <strong>Q: What about directed questions with [HOST]/[GUEST] tokens?</strong><br />
            A: Directed questions are managed separately. The markdown upload is for universal questions only (answered by anyone). Directed questions use a different system in the app.
          </p>
        </div>
      </div>
    </div>
  );
}
