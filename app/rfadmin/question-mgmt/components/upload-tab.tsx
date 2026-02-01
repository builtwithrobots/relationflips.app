// File: app/rfadmin/question-mgmt/components/upload-tab.tsx
// Created: 2026-02-01
// Version: 2.0.0
// RelationFlips™ - CSV Upload Tab Component with File Upload

'use client';

import { useState, useRef } from 'react';
import { Upload, Download, FileSpreadsheet, AlertCircle, CheckCircle2, X, AlertTriangle } from 'lucide-react';
import Papa from 'papaparse';

interface ParsedQuestion {
  question_text: string;
  template_if_directed: string;
  directed: string;
  player_number: string;
  foundation: string;
  vibe: string;
  character_count: string;
  why_it_matters: string;
  book_recommendation: string;
  amazon_link: string;
  target_audience: string;
}

interface ValidationError {
  row: number;
  field: string;
  message: string;
}

const VALID_FOUNDATIONS = ['trust', 'communication', 'intimacy', 'safety', 'boundaries', 'respect', 'playfulness', 'vision', 'honesty', 'humor', 'emotional_intelligence', 'integrity'];
const VALID_VIBES = ['chill', 'bold', 'wild'];
const VALID_PLAYER_NUMBERS = ['both', 'couples', 'group'];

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
      const response = await fetch('/api/admin/questions/template');

      if (!response.ok) {
        throw new Error('Failed to download template');
      }

      // Get the blob and create download link
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `relationflips-questions-template-${new Date().toISOString().split('T')[0]}.csv`;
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

    // Must have either question_text OR template_if_directed
    if (!question.question_text && !question.template_if_directed) {
      errors.push({
        row: rowIndex,
        field: 'question_text/template_if_directed',
        message: 'Must provide either question_text or template_if_directed'
      });
    }

    // If directed, must have template_if_directed and directed="true"
    if (question.directed === 'true' && !question.template_if_directed) {
      errors.push({
        row: rowIndex,
        field: 'template_if_directed',
        message: 'Directed questions require template_if_directed'
      });
    }

    // Foundation is required and must be valid
    if (!question.foundation) {
      errors.push({
        row: rowIndex,
        field: 'foundation',
        message: 'Foundation is required'
      });
    } else if (!VALID_FOUNDATIONS.includes(question.foundation)) {
      errors.push({
        row: rowIndex,
        field: 'foundation',
        message: `Invalid foundation. Must be one of: ${VALID_FOUNDATIONS.join(', ')}`
      });
    }

    // Vibe is required and must be valid
    if (!question.vibe) {
      errors.push({
        row: rowIndex,
        field: 'vibe',
        message: 'Vibe is required'
      });
    } else if (!VALID_VIBES.includes(question.vibe)) {
      errors.push({
        row: rowIndex,
        field: 'vibe',
        message: `Invalid vibe. Must be: chill, bold, or wild`
      });
    }

    // Player number validation
    if (question.player_number && !VALID_PLAYER_NUMBERS.includes(question.player_number)) {
      errors.push({
        row: rowIndex,
        field: 'player_number',
        message: `Invalid player_number. Must be: both, couples, or group`
      });
    }

    // Character count validation
    const charCount = parseInt(question.character_count);
    if (isNaN(charCount) || charCount > 180) {
      errors.push({
        row: rowIndex,
        field: 'character_count',
        message: 'Character count must be a number ≤180'
      });
    }

    // Why it matters validation
    if (!question.why_it_matters) {
      errors.push({
        row: rowIndex,
        field: 'why_it_matters',
        message: 'why_it_matters is required'
      });
    } else if (question.why_it_matters.length < 20 || question.why_it_matters.length > 100) {
      errors.push({
        row: rowIndex,
        field: 'why_it_matters',
        message: 'why_it_matters must be 20-100 characters'
      });
    }

    return errors;
  };

  const handleFileSelect = (file: File) => {
    if (!file.name.endsWith('.csv')) {
      alert('Please upload a CSV file');
      return;
    }

    setUploadedFile(file);
    setUploadSuccess(false);

    // Parse CSV
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      comments: '#',
      complete: (results) => {
        const questions = results.data as ParsedQuestion[];

        // Filter out any empty rows
        const validQuestions = questions.filter(q =>
          q.question_text || q.template_if_directed || q.foundation
        );

        setParsedData(validQuestions);

        // Validate all questions
        const allErrors: ValidationError[] = [];
        validQuestions.forEach((question, index) => {
          const errors = validateQuestion(question, index + 1);
          allErrors.push(...errors);
        });

        setValidationErrors(allErrors);
      },
      error: (error) => {
        console.error('Parse error:', error);
        alert('Failed to parse CSV file. Please check the format.');
      }
    });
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

    setIsUploading(true);
    try {
      const response = await fetch('/api/admin/questions/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ questions: parsedData }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Upload failed');
      }

      const result = await response.json();
      setUploadSuccess(true);
      alert(`Successfully imported ${result.imported} questions!`);

      // Clear the form after success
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
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-coral-100 rounded-full flex items-center justify-center">
              <Upload className="w-6 h-6 text-coral-600" />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Bulk Question Upload
            </h2>
            <p className="text-gray-600">
              Upload questions in bulk using CSV. Perfect for working with Claude or other AI tools to generate question batches.
            </p>
          </div>
        </div>
      </div>

      {/* Step 1: Download Template */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-8 h-8 bg-coral-500 text-white rounded-full flex items-center justify-center font-semibold text-sm">
            1
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Download CSV Template
            </h3>
            <p className="text-gray-600 mb-4">
              Start by downloading our CSV template. It includes example questions and detailed instructions for each column.
            </p>

            <button
              onClick={handleDownloadTemplate}
              disabled={isDownloading}
              className="inline-flex items-center gap-2 px-4 py-2 bg-coral-500 text-white rounded-lg hover:bg-coral-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isDownloading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  <span>Downloading...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Template</span>
                </>
              )}
            </button>

            {/* Template info */}
            <div className="mt-4 bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Template Includes:</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>11 required columns with detailed instructions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>3 example questions (1 universal, 1 directed, 1 short)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Valid values for foundation, vibe, and player_number</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Character count guidelines (max 180)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Step 2: Fill Out Template */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-8 h-8 bg-gray-300 text-white rounded-full flex items-center justify-center font-semibold text-sm">
            2
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Fill Out Questions
            </h3>
            <p className="text-gray-600 mb-4">
              Use Claude, ChatGPT, or any tool to generate questions, then paste into the CSV template. Follow the v5.1 Elite prompt guidelines.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-blue-900 mb-1">Pro Tip - Use Claude to Generate Questions:</p>
                  <p className="text-blue-700 mb-2">
                    We've created a specialized prompt for generating questions in CSV format. Copy it from:
                  </p>
                  <code className="text-xs bg-blue-100 px-2 py-1 rounded block mb-2">
                    /docs/prompts/csv-generation-prompt-v1.txt
                  </code>
                  <p className="text-blue-700">
                    Paste the prompt into Claude, specify your request (e.g., "10 trust questions, bold vibe"), and Claude outputs CSV rows you can paste directly into your template. See full workflow guide in csv-generation-workflow.md
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p className="font-semibold text-gray-900">Required Fields:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>question_text</strong> OR <strong>template_if_directed</strong> (one required)</li>
                <li><strong>foundation</strong> - must be valid foundation name</li>
                <li><strong>vibe</strong> - chill, bold, or wild</li>
                <li><strong>character_count</strong> - max 180 (excluding tokens)</li>
                <li><strong>why_it_matters</strong> - 20-100 chars, friend tone</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Step 3: Upload CSV File */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-8 h-8 bg-coral-500 text-white rounded-full flex items-center justify-center font-semibold text-sm">
            3
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Upload CSV File
            </h3>
            <p className="text-gray-600 mb-4">
              Drag and drop your filled CSV file, or click to browse. The system will validate all questions before importing.
            </p>

            {/* File Upload Zone */}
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
                  accept=".csv"
                  onChange={handleFileInputChange}
                  className="hidden"
                />
                <FileSpreadsheet className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-700 font-medium mb-1">
                  Drop your CSV file here, or click to browse
                </p>
                <p className="text-gray-500 text-sm">
                  Supports .csv files only
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* File Info */}
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileSpreadsheet className="w-8 h-8 text-green-600" />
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
                              <strong>Row {error.row}, {error.field}:</strong> {error.message}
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
                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Row</th>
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
                              {question.question_text || question.template_if_directed}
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
            <strong>Q: How do I format directed questions?</strong><br />
            A: Use [HOST] and [GUEST] tokens in the <code className="bg-gray-200 px-1 rounded">template_if_directed</code> column. Leave <code className="bg-gray-200 px-1 rounded">question_text</code> empty and set <code className="bg-gray-200 px-1 rounded">directed: true</code>.
          </p>
          <p>
            <strong>Q: What if my CSV has errors?</strong><br />
            A: The upload validator will show you exactly which rows have issues and what needs to be fixed. No questions are imported until all validation passes.
          </p>
        </div>
      </div>
    </div>
  );
}
