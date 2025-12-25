// File: app/rfadmin/question-mgmt/components/editing/character-count-indicator.tsx
// Created: 2024-12-25
// Version: 1.0.0
// Last Version: N/A (new file)
// RelationFlips™ - Character Count Indicator with Mobile Optimization Warnings

'use client';

import { AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';

interface CharacterCountIndicatorProps {
  text: string;
  isDirected: boolean;
  maxLength?: number;
}

export function CharacterCountIndicator({ 
  text, 
  isDirected, 
  maxLength = 150 
}: CharacterCountIndicatorProps) {
  // Remove [HOST]/[GUEST] tokens for accurate count
  const actualCount = isDirected 
    ? text.replace(/\[HOST\]/g, '').replace(/\[GUEST\]/g, '').length
    : text.length;

  const getStatus = () => {
    if (actualCount <= 100) {
      return {
        color: 'green',
        bgColor: 'bg-green-50',
        textColor: 'text-green-700',
        borderColor: 'border-green-200',
        icon: CheckCircle,
        message: 'Perfect for mobile'
      };
    }
    if (actualCount <= 140) {
      return {
        color: 'yellow',
        bgColor: 'bg-yellow-50',
        textColor: 'text-yellow-700',
        borderColor: 'border-yellow-200',
        icon: AlertTriangle,
        message: 'Good length'
      };
    }
    if (actualCount <= maxLength) {
      return {
        color: 'orange',
        bgColor: 'bg-orange-50',
        textColor: 'text-orange-700',
        borderColor: 'border-orange-200',
        icon: AlertTriangle,
        message: 'Approaching limit'
      };
    }
    return {
      color: 'red',
      bgColor: 'bg-red-50',
      textColor: 'text-red-700',
      borderColor: 'border-red-200',
      icon: AlertCircle,
      message: `Over limit by ${actualCount - maxLength} chars`
    };
  };

  const status = getStatus();
  const StatusIcon = status.icon;
  const percentage = Math.min((actualCount / maxLength) * 100, 100);

  return (
    <div className={`rounded-lg border ${status.borderColor} ${status.bgColor} p-4 mt-2`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <StatusIcon className={`w-4 h-4 ${status.textColor}`} />
          <span className={`text-sm font-medium ${status.textColor}`}>
            {actualCount} / {maxLength} characters
          </span>
        </div>
        <span className={`text-xs font-semibold ${status.textColor}`}>
          {status.message}
        </span>
      </div>
      
      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div 
          className={`h-full transition-all duration-300 ${
            status.color === 'green' ? 'bg-green-500' :
            status.color === 'yellow' ? 'bg-yellow-500' :
            status.color === 'orange' ? 'bg-orange-500' :
            'bg-red-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {isDirected && (
        <p className="text-xs text-gray-600 mt-2">
          💡 Count excludes [HOST]/[GUEST] tokens
        </p>
      )}
      
      {actualCount > maxLength && (
        <p className="text-xs text-red-600 mt-2 font-medium">
          ⚠️ Warning: Can still save, but recommend shortening for better mobile UX
        </p>
      )}
    </div>
  );
}
