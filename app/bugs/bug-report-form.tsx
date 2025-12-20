// File: app/bugs/bug-report-form.tsx
// Created: 2024-12-20
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Bug Report Form Component
// Client-side form for bug submission

'use client';

import { useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { Bug, Send, Loader2, CheckCircle2 } from 'lucide-react';

type Priority = 'low' | 'medium' | 'high' | 'critical';

export function BugReportForm() {
  const { user } = useUser();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    stepsToReproduce: '',
    expectedBehavior: '',
    actualBehavior: '',
    browserDevice: '',
    priority: 'medium' as Priority,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Replace with actual API endpoint
      const response = await fetch('/api/bugs/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          userId: user?.id,
          userEmail: user?.primaryEmailAddress?.emailAddress,
          userName: user?.fullName,
          timestamp: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        // Reset form
        setFormData({
          title: '',
          description: '',
          stepsToReproduce: '',
          expectedBehavior: '',
          actualBehavior: '',
          browserDevice: '',
          priority: 'medium',
        });
      } else {
        alert('Failed to submit bug report. Please try again.');
      }
    } catch (error) {
      console.error('Bug report submission error:', error);
      alert('Failed to submit bug report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Bug Report Submitted!
        </h3>
        <p className="text-gray-600 mb-6">
          Thank you for helping us improve RelationFlips. We'll investigate this issue and get back to you if we need more information.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#ff6f61] hover:bg-[#ff6f61]/90 text-white rounded-lg font-medium transition-colors shadow-sm"
        >
          <Bug className="w-4 h-4" />
          Report Another Bug
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Bug Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-900 mb-2">
          Bug Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Brief summary of the issue"
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6f61] focus:border-transparent transition-colors"
        />
      </div>

      {/* Priority */}
      <div>
        <label htmlFor="priority" className="block text-sm font-medium text-gray-900 mb-2">
          Priority <span className="text-red-500">*</span>
        </label>
        <select
          id="priority"
          required
          value={formData.priority}
          onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6f61] focus:border-transparent transition-colors"
        >
          <option value="low">Low - Minor inconvenience</option>
          <option value="medium">Medium - Affects functionality</option>
          <option value="high">High - Major feature broken</option>
          <option value="critical">Critical - App unusable</option>
        </select>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-900 mb-2">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="description"
          required
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Describe what went wrong in detail..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6f61] focus:border-transparent transition-colors resize-none"
        />
      </div>

      {/* Steps to Reproduce */}
      <div>
        <label htmlFor="stepsToReproduce" className="block text-sm font-medium text-gray-900 mb-2">
          Steps to Reproduce <span className="text-red-500">*</span>
        </label>
        <textarea
          id="stepsToReproduce"
          required
          value={formData.stepsToReproduce}
          onChange={(e) => setFormData({ ...formData, stepsToReproduce: e.target.value })}
          placeholder="1. Go to...&#10;2. Click on...&#10;3. Notice that..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6f61] focus:border-transparent transition-colors resize-none"
        />
      </div>

      {/* Expected Behavior */}
      <div>
        <label htmlFor="expectedBehavior" className="block text-sm font-medium text-gray-900 mb-2">
          Expected Behavior <span className="text-red-500">*</span>
        </label>
        <textarea
          id="expectedBehavior"
          required
          value={formData.expectedBehavior}
          onChange={(e) => setFormData({ ...formData, expectedBehavior: e.target.value })}
          placeholder="What should have happened?"
          rows={3}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6f61] focus:border-transparent transition-colors resize-none"
        />
      </div>

      {/* Actual Behavior */}
      <div>
        <label htmlFor="actualBehavior" className="block text-sm font-medium text-gray-900 mb-2">
          Actual Behavior <span className="text-red-500">*</span>
        </label>
        <textarea
          id="actualBehavior"
          required
          value={formData.actualBehavior}
          onChange={(e) => setFormData({ ...formData, actualBehavior: e.target.value })}
          placeholder="What actually happened instead?"
          rows={3}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6f61] focus:border-transparent transition-colors resize-none"
        />
      </div>

      {/* Browser/Device Info */}
      <div>
        <label htmlFor="browserDevice" className="block text-sm font-medium text-gray-900 mb-2">
          Browser & Device
        </label>
        <input
          type="text"
          id="browserDevice"
          value={formData.browserDevice}
          onChange={(e) => setFormData({ ...formData, browserDevice: e.target.value })}
          placeholder="e.g., Chrome on iPhone 15, Safari on Mac"
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6f61] focus:border-transparent transition-colors"
        />
        <p className="text-xs text-gray-500 mt-1">
          Optional but helpful for debugging
        </p>
      </div>

      {/* Submit Button */}
      <div className="pt-4 border-t border-gray-200">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#ff6f61] hover:bg-[#ff6f61]/90 text-white rounded-lg font-medium transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Submit Bug Report
            </>
          )}
        </button>
      </div>
    </form>
  );
}
