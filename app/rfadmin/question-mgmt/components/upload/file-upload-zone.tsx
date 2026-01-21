// File: app/rfadmin/question-mgmt/components/upload/file-upload-zone.tsx
// Created: 2026-01-21
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - File Upload Zone with Drag & Drop

'use client';

import { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { Upload, FileSpreadsheet, AlertCircle } from 'lucide-react';

interface FileUploadZoneProps {
  onFileSelected: (file: File) => void;
}

const ACCEPTED_EXTENSIONS = ['.xlsx', '.xls', '.csv'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export function FileUploadZone({ onFileSelected }: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    // Check file extension
    const extension = file.name.toLowerCase().slice(file.name.lastIndexOf('.'));
    if (!ACCEPTED_EXTENSIONS.includes(extension)) {
      return `Invalid file type. Please upload ${ACCEPTED_EXTENSIONS.join(', ')} files only.`;
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return `File size exceeds 5MB limit. Please reduce file size and try again.`;
    }

    return null;
  };

  const handleFile = (file: File) => {
    setError(null);

    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    onFileSelected(file);
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      {/* Upload Zone */}
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          relative bg-white rounded-xl border-2 border-dashed p-12 text-center cursor-pointer
          transition-all duration-200
          ${isDragging
            ? 'border-coral-500 bg-coral-50'
            : 'border-gray-300 hover:border-coral-400 hover:bg-gray-50'
          }
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_EXTENSIONS.join(',')}
          onChange={handleFileInput}
          className="hidden"
        />

        {/* Upload Icon */}
        <div className={`
          w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center
          ${isDragging ? 'bg-coral-100' : 'bg-gray-100'}
          transition-colors duration-200
        `}>
          {isDragging ? (
            <FileSpreadsheet className="w-8 h-8 text-coral-600" />
          ) : (
            <Upload className="w-8 h-8 text-gray-600" />
          )}
        </div>

        {/* Instructions */}
        <div>
          <p className="text-lg font-semibold text-gray-900 mb-2">
            {isDragging ? 'Drop file to upload' : 'Drag & drop your file here'}
          </p>
          <p className="text-sm text-gray-600 mb-4">
            or click to browse your files
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-coral-500 text-white rounded-lg font-medium hover:bg-coral-600 transition-colors">
            <Upload className="w-4 h-4" />
            Select File
          </div>
        </div>

        {/* File Requirements */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <FileSpreadsheet className="w-4 h-4" />
              <span>XLSX, XLS, CSV</span>
            </div>
            <div>•</div>
            <div>Max 5MB</div>
            <div>•</div>
            <div>Max 500 rows</div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-900">Upload Error</p>
            <p className="text-sm text-red-700 mt-1">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
}
