// File: app/rfadmin/question-mgmt/components/upload-tab.tsx
// Created: 2026-01-21
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Bulk Question Upload Tab
// PURPOSE: Upload questions in bulk via XLSX/XLS/CSV with validation and preview

'use client';

import { useState } from 'react';
import { FileUploadZone } from './upload/file-upload-zone';
import { TemplateDownloader } from './upload/template-downloader';
import { ValidationPreview } from './upload/validation-preview';
import { StageApprovalModal } from './upload/stage-approval-modal';
import { UploadSuccess } from './upload/upload-success';
import { ParsedQuestion, ValidationError, StageMapping } from './upload/types';

type UploadStep = 'upload' | 'validate' | 'stage_approval' | 'preview' | 'uploading' | 'success';

export function UploadTab() {
  const [currentStep, setCurrentStep] = useState<UploadStep>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [parsedQuestions, setParsedQuestions] = useState<ParsedQuestion[]>([]);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [invalidStages, setInvalidStages] = useState<string[]>([]);
  const [uploadedCount, setUploadedCount] = useState(0);

  const handleFileSelected = async (selectedFile: File) => {
    setFile(selectedFile);
    setCurrentStep('validate');

    // TODO: Parse and validate file
    // This will be implemented in the next component
  };

  const handleStageMapping = (mapping: StageMapping[]) => {
    // Apply stage mapping and continue to preview
    setCurrentStep('preview');
  };

  const handleUpload = async () => {
    setCurrentStep('uploading');

    // TODO: Call API to upload questions
    // This will be implemented in the backend API

    setUploadedCount(parsedQuestions.length);
    setCurrentStep('success');
  };

  const handleReset = () => {
    setCurrentStep('upload');
    setFile(null);
    setParsedQuestions([]);
    setValidationErrors([]);
    setInvalidStages([]);
    setUploadedCount(0);
  };

  return (
    <div className="space-y-6">
      {/* Header with Instructions */}
      <div className="bg-gradient-to-r from-coral-50 to-purple-50 rounded-xl border border-coral-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          Bulk Question Upload
        </h2>
        <p className="text-sm text-gray-700 mb-4">
          Upload questions in bulk via XLSX, XLS, or CSV files. All fields are required and will be validated before submission.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-start gap-2">
            <div className="w-6 h-6 rounded-full bg-coral-500 text-white flex items-center justify-center flex-shrink-0 font-bold">
              1
            </div>
            <div>
              <p className="font-semibold text-gray-900">Download Template</p>
              <p className="text-gray-600">Get XLSX or CSV template with example data</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <div className="w-6 h-6 rounded-full bg-coral-500 text-white flex items-center justify-center flex-shrink-0 font-bold">
              2
            </div>
            <div>
              <p className="font-semibold text-gray-900">Fill & Upload</p>
              <p className="text-gray-600">Complete all required fields (max 500 rows)</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <div className="w-6 h-6 rounded-full bg-coral-500 text-white flex items-center justify-center flex-shrink-0 font-bold">
              3
            </div>
            <div>
              <p className="font-semibold text-gray-900">Review & Submit</p>
              <p className="text-gray-600">Preview, fix errors, and confirm upload</p>
            </div>
          </div>
        </div>
      </div>

      {/* Template Downloader */}
      <TemplateDownloader />

      {/* Step Content */}
      {currentStep === 'upload' && (
        <FileUploadZone onFileSelected={handleFileSelected} />
      )}

      {currentStep === 'validate' && (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-coral-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-lg font-semibold text-gray-900">Parsing and Validating...</p>
          <p className="text-sm text-gray-600 mt-2">Checking {file?.name} for errors</p>
        </div>
      )}

      {currentStep === 'stage_approval' && (
        <StageApprovalModal
          invalidStages={invalidStages}
          onApprove={handleStageMapping}
          onCancel={handleReset}
        />
      )}

      {currentStep === 'preview' && (
        <ValidationPreview
          questions={parsedQuestions}
          errors={validationErrors}
          onUpload={handleUpload}
          onCancel={handleReset}
        />
      )}

      {currentStep === 'uploading' && (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-coral-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-lg font-semibold text-gray-900">Uploading Questions...</p>
          <p className="text-sm text-gray-600 mt-2">Please wait while we save your questions to the database</p>
        </div>
      )}

      {currentStep === 'success' && (
        <UploadSuccess
          uploadedCount={uploadedCount}
          onUploadAnother={handleReset}
        />
      )}
    </div>
  );
}
