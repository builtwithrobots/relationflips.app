// File: app/bugs/page.tsx
// Created: 2024-12-20
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Bug Report Page
// Professional bug reporting interface for users

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { BugReportForm } from './bug-report-form';
import { Bug, AlertCircle, CheckCircle2 } from 'lucide-react';

export default async function BugsPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in?redirect=/bugs');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#ff6f61] to-[#ffd9c0] rounded-xl flex items-center justify-center shadow-sm">
              <Bug className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Report a Bug</h1>
              <p className="text-sm text-gray-600 mt-1">Help us improve RelationFlips</p>
            </div>
          </div>
          
          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-sm font-medium text-blue-900 mb-1">
                  Thank you for helping us improve!
                </h3>
                <p className="text-sm text-blue-700">
                  Your bug reports help us identify and fix issues quickly. Please provide as much detail as possible so we can reproduce and resolve the problem.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bug Report Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 sm:p-8">
            <BugReportForm />
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#ff6f61]" />
            Tips for a Great Bug Report
          </h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-[#ff6f61] font-bold">•</span>
              <span><strong>Be specific:</strong> Include the exact page/feature where the bug occurred</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#ff6f61] font-bold">•</span>
              <span><strong>List steps:</strong> Tell us exactly what you did before the bug appeared</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#ff6f61] font-bold">•</span>
              <span><strong>Expected vs actual:</strong> Describe what should have happened vs what actually happened</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#ff6f61] font-bold">•</span>
              <span><strong>Screenshots help:</strong> A picture is worth a thousand words (if applicable)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#ff6f61] font-bold">•</span>
              <span><strong>Browser/device:</strong> Let us know what you're using (Chrome, Safari, mobile, etc.)</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
