// File: app/rfadmin/question-mgmt/components/build/VerificationModal.tsx
// Created: 2024-12-26
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Custom Parameter Verification Modal
// CHANGES: Updated icons to use Lucide components (Sparkles, Heart, Users) for better consistency

'use client';

import { CheckCircle, AlertTriangle, ArrowLeft, Sparkles, Heart, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// ============================================================================
// TYPES
// ============================================================================

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onBack: () => void;
  customParameter: {
    type: 'foundation' | 'life_stage' | 'target_audience';
    value: string;
    description: string;
  };
  allParameters: {
    foundation: string;
    vibe: string;
    life_stage: string;
    target_audience: string;
    player_number: string;
    count: number;
  };
}

// ============================================================================
// HELPER TEXT
// ============================================================================

const PARAMETER_ICONS = {
  foundation: Sparkles,
  life_stage: Heart,
  target_audience: Users
};

const PARAMETER_ICON_COLORS = {
  foundation: 'text-coral-600',
  life_stage: 'text-pink-600',
  target_audience: 'text-teal-600'
};

const PARAMETER_LABELS = {
  foundation: 'Foundation',
  life_stage: 'Life Stage',
  target_audience: 'Target Audience'
};

const VIBE_ICONS = {
  chill: '🌊',
  bold: '🔥',
  wild: '⚡'
};

// ============================================================================
// COMPONENT
// ============================================================================

export function VerificationModal({
  isOpen,
  onClose,
  onConfirm,
  onBack,
  customParameter,
  allParameters
}: VerificationModalProps) {
  if (!isOpen) return null;

  const { type, value, description } = customParameter;
  const ParameterIcon = PARAMETER_ICONS[type];
  const iconColor = PARAMETER_ICON_COLORS[type];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b bg-gradient-to-r from-coral-50 to-peach-50">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Preview Your Custom Parameter</h3>
          </div>
          <p className="text-sm text-gray-600 ml-13">
            Review the details before generating questions
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Custom Parameter Highlight */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="mt-1">
                <ParameterIcon className={`w-8 h-8 ${iconColor}`} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium text-purple-600 uppercase tracking-wide mb-1">
                  Custom {PARAMETER_LABELS[type]}
                </h4>
                <p className="text-2xl font-bold text-gray-900 mb-2">{value}</p>
                {description && (
                  <p className="text-sm text-gray-700 italic">
                    "{description}"
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Full Parameter Overview */}
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-3">
              AI will generate questions with these parameters:
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Foundation
                </p>
                <p className="text-lg font-semibold text-gray-900 capitalize flex items-center gap-2">
                  {allParameters.foundation}
                  {type === 'foundation' && <Sparkles className="w-4 h-4 text-coral-600" />}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Vibe
                </p>
                <p className="text-lg font-semibold text-gray-900 capitalize">
                  {VIBE_ICONS[allParameters.vibe as keyof typeof VIBE_ICONS]} {allParameters.vibe}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Life Stage
                </p>
                <p className="text-lg font-semibold text-gray-900 capitalize flex items-center gap-2">
                  {allParameters.life_stage}
                  {type === 'life_stage' && <Heart className="w-4 h-4 text-pink-600" />}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Target Audience
                </p>
                <p className="text-lg font-semibold text-gray-900 capitalize flex items-center gap-2">
                  {allParameters.target_audience}
                  {type === 'target_audience' && <Users className="w-4 h-4 text-teal-600" />}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Player Number
                </p>
                <p className="text-lg font-semibold text-gray-900 capitalize">
                  {allParameters.player_number}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Question Count
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {allParameters.count} questions
                </p>
              </div>
            </div>
          </div>

          {/* What to Expect */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-blue-900 mb-2">
              What to expect:
            </h4>
            <ul className="space-y-2 text-sm text-blue-800">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>
                  AI will generate {allParameters.count} questions exploring <strong>{value}</strong>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>
                  Questions will be tailored to <strong>{allParameters.vibe}</strong> vibe and{' '}
                  <strong>{allParameters.target_audience}</strong> audience
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>
                  You can review, edit, and save individual questions before adding to database
                </span>
              </li>
            </ul>
          </div>

          {/* Warning Box */}
          <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-amber-900 mb-1">
                  Custom Parameters Are Experimental
                </h4>
                <p className="text-sm text-amber-800">
                  Question quality may vary with custom parameters. Review all generated questions 
                  carefully before saving. The AI uses your description to understand context, so 
                  more detail = better results.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-gray-50">
          <Button
            variant="outline"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Edit
          </Button>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              variant="solid"
              color="coral"
              onClick={onConfirm}
              className="bg-coral-500 hover:bg-coral-600"
            >
              Looks Good - Generate Questions →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
