// File: app/rfadmin/question-mgmt/components/upload/upload-success.tsx
// Created: 2026-01-21
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Upload Success Message

'use client';

import { CheckCircle, Upload } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface UploadSuccessProps {
  uploadedCount: number;
  onUploadAnother: () => void;
}

export function UploadSuccess({ uploadedCount, onUploadAnother }: UploadSuccessProps) {
  return (
    <div className="bg-white rounded-xl border border-green-200 p-12 text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle className="w-8 h-8 text-green-600" />
      </div>

      <h3 className="text-2xl font-bold text-gray-900 mb-2">
        Upload Successful!
      </h3>

      <p className="text-gray-600 mb-6">
        Successfully uploaded <span className="font-bold text-coral-600">{uploadedCount}</span> questions to the database.
      </p>

      <Button
        onClick={onUploadAnother}
        className="bg-coral-500 hover:bg-coral-600 text-white"
      >
        <Upload className="w-4 h-4 mr-2" />
        Upload Another File
      </Button>
    </div>
  );
}
