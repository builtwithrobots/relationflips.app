// File: app/blocked/page.tsx
// Created: 2024-12-15
// Version: 1.0.0
// RelationFlips™ - Under Construction Page (IP Blocked)

import { MessageSquareHeart } from '@/lib/icons';

export default function BlockedPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-coral/5 via-peach/5 to-teal/5 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2">
            <MessageSquareHeart className="w-12 h-12 text-coral" />
            <span className="text-3xl font-bold text-gray-900">
              RelationFlips
            </span>
          </div>
        </div>

        {/* Main Message */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="w-20 h-20 bg-gradient-to-br from-coral to-peach rounded-full flex items-center justify-center mx-auto mb-6">
            <svg 
              className="w-10 h-10 text-white" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Under Construction
          </h1>
          
          <p className="text-gray-600 mb-6">
            We're preparing something special for you. RelationFlips will be launching soon!
          </p>

          <div className="bg-gradient-to-r from-coral/10 to-peach/10 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-700 font-medium">
              Building the future of meaningful conversations
            </p>
          </div>

          {/* Features Preview */}
          <div className="text-left space-y-3 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 bg-coral/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-3 h-3 text-coral" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm text-gray-700">1,500+ Psychology-Backed Questions</span>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 bg-coral/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-3 h-3 text-coral" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm text-gray-700">AI-Powered Relationship Insights</span>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 bg-coral/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-3 h-3 text-coral" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm text-gray-700">For Couples, Friends & Families</span>
            </div>
          </div>

          <p className="text-xs text-gray-500">
            Stay tuned for the launch announcement
          </p>
        </div>

        {/* Footer */}
        <p className="mt-8 text-sm text-gray-500">
          © 2024 RelationFlips. All rights reserved.
        </p>
      </div>
    </div>
  );
}
