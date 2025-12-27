// File: app/rfadmin/question-mgmt/components/build/parameter-selector.tsx
// Created: 2024-12-25
// Version: 3.0.1
// Last Version: 3.0.0
// RelationFlips™ - Question Generation Parameter Selector with Custom Parameters
// CHANGES: Removed sparkle icons from dropdown options, added light orange background for professional look

'use client';

import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CustomParameterModal } from './CustomParameterModal';
import { VerificationModal } from './VerificationModal';

const FOUNDATIONS = [
  'trust', 'safety', 'boundaries', 'communication', 'respect',
  'intimacy', 'playfulness', 'vision', 'honesty', 'humor',
  'emotional_intelligence', 'integrity'
];

const VIBES = [
  { value: 'chill', label: 'Chill', description: 'Safe, comfortable sharing' },
  { value: 'bold', label: 'Bold', description: 'Truth serum territory' },
  { value: 'wild', label: 'Wild', description: '2AM breakthrough moments' }
];

const LIFE_STAGES = [
  'universal', 'early_dating', 'dating', 'committed', 'married', 'parents'
];

const TARGET_AUDIENCES = ['social', 'dating', 'professional'];
const PLAYER_NUMBERS = ['couples', 'group', 'both'];

interface ParameterSelectorProps {
  onComplete: (params: {
    foundation: string;
    vibe: 'chill' | 'bold' | 'wild';
    life_stage: string;
    target_audience: string;
    player_number: string;
    count: number;
    custom_foundation_description?: string;
    custom_life_stage_description?: string;
    custom_target_audience_description?: string;
  }) => void;
}

export function ParameterSelector({ onComplete }: ParameterSelectorProps) {
  // Standard parameters
  const [foundation, setFoundation] = useState('trust');
  const [vibe, setVibe] = useState<'chill' | 'bold' | 'wild'>('chill');
  const [lifeStage, setLifeStage] = useState('universal');
  const [targetAudience, setTargetAudience] = useState('social');
  const [playerNumber, setPlayerNumber] = useState('both');
  const [count, setCount] = useState(10);

  // Custom parameter state
  const [currentCustomType, setCurrentCustomType] = useState<'foundation' | 'life_stage' | 'target_audience'>('foundation');
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [pendingCustom, setPendingCustom] = useState<{
    type: 'foundation' | 'life_stage' | 'target_audience';
    value: string;
    description: string;
  } | null>(null);

  // Store custom descriptions for all parameters
  const [customFoundationDesc, setCustomFoundationDesc] = useState('');
  const [customLifeStageDesc, setCustomLifeStageDesc] = useState('');
  const [customTargetAudienceDesc, setCustomTargetAudienceDesc] = useState('');

  // Handle foundation dropdown change
  const handleFoundationChange = (value: string) => {
    if (value === '__custom__') {
      setCurrentCustomType('foundation');
      setShowCustomModal(true);
    } else {
      setFoundation(value);
      setCustomFoundationDesc(''); // Clear custom description if switching to standard
    }
  };

  // Handle life stage dropdown change
  const handleLifeStageChange = (value: string) => {
    if (value === '__custom__') {
      setCurrentCustomType('life_stage');
      setShowCustomModal(true);
    } else {
      setLifeStage(value);
      setCustomLifeStageDesc(''); // Clear custom description if switching to standard
    }
  };

  // Handle target audience dropdown change
  const handleTargetAudienceChange = (value: string) => {
    if (value === '__custom__') {
      setCurrentCustomType('target_audience');
      setShowCustomModal(true);
    } else {
      setTargetAudience(value);
      setCustomTargetAudienceDesc(''); // Clear custom description if switching to standard
    }
  };

  // Handle custom parameter submission
  const handleCustomSubmit = (value: string, description: string) => {
    // Store pending custom parameter
    setPendingCustom({
      type: currentCustomType,
      value,
      description
    });

    // Close custom modal and open verification modal
    setShowCustomModal(false);
    setShowVerificationModal(true);
  };

  // Handle verification confirmation
  const handleVerificationConfirm = async () => {
    if (!pendingCustom) return;

    try {
      // Save custom parameter to database
      const response = await fetch('/api/admin/custom-parameters', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parameter_type: pendingCustom.type,
          value: pendingCustom.value,
          description: pendingCustom.description
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save custom parameter');
      }

      console.log('[Custom Parameter] Saved successfully:', pendingCustom.type);

      // Set the custom value based on type
      if (pendingCustom.type === 'foundation') {
        setFoundation(pendingCustom.value);
        setCustomFoundationDesc(pendingCustom.description);
      } else if (pendingCustom.type === 'life_stage') {
        setLifeStage(pendingCustom.value);
        setCustomLifeStageDesc(pendingCustom.description);
      } else if (pendingCustom.type === 'target_audience') {
        setTargetAudience(pendingCustom.value);
        setCustomTargetAudienceDesc(pendingCustom.description);
      }

      // Close verification modal and clear pending
      setShowVerificationModal(false);
      setPendingCustom(null);

    } catch (error) {
      console.error('[Custom Parameter] Error:', error);
      alert('Failed to save custom parameter. Please try again.');
    }
  };

  // Handle back from verification
  const handleVerificationBack = () => {
    setShowVerificationModal(false);
    setShowCustomModal(true);
  };

  // Handle cancel from verification
  const handleVerificationClose = () => {
    setShowVerificationModal(false);
    setPendingCustom(null);
  };

  // Handle standard continue
  const handleContinue = () => {
    const params: any = {
      foundation,
      vibe,
      life_stage: lifeStage,
      target_audience: targetAudience,
      player_number: playerNumber,
      count
    };

    // Add custom descriptions if they exist
    if (customFoundationDesc) {
      params.custom_foundation_description = customFoundationDesc;
    }
    if (customLifeStageDesc) {
      params.custom_life_stage_description = customLifeStageDesc;
    }
    if (customTargetAudienceDesc) {
      params.custom_target_audience_description = customTargetAudienceDesc;
    }

    onComplete(params);
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Step 1: Configure Parameters
          </h3>
          <p className="text-sm text-gray-600">
            Define foundation, vibe, and context for AI-generated questions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Foundation */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Foundation
            </label>
            <select
              value={foundation}
              onChange={(e) => handleFoundationChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 capitalize"
            >
              {FOUNDATIONS.map(f => (
                <option key={f} value={f}>
                  {f.replace('_', ' ')}
                </option>
              ))}
              <option value="__custom__" className="font-semibold text-coral-600 bg-coral-50">
                Create Custom Foundation...
              </option>
            </select>
            {!FOUNDATIONS.includes(foundation) && (
              <div className="mt-2 flex items-center gap-2 text-sm text-purple-600">
                <Sparkles className="w-4 h-4" />
                <span>Custom: {foundation}</span>
              </div>
            )}
          </div>

          {/* Vibe */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Vibe
            </label>
            <select
              value={vibe}
              onChange={(e) => setVibe(e.target.value as 'chill' | 'bold' | 'wild')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 capitalize"
            >
              {VIBES.map(v => (
                <option key={v.value} value={v.value}>
                  {v.label} - {v.description}
                </option>
              ))}
            </select>
          </div>

          {/* Life Stage */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Life Stage
            </label>
            <select
              value={lifeStage}
              onChange={(e) => handleLifeStageChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 capitalize"
            >
              {LIFE_STAGES.map(ls => (
                <option key={ls} value={ls}>
                  {ls.replace('_', ' ')}
                </option>
              ))}
              <option value="__custom__" className="font-semibold text-coral-600 bg-coral-50">
                Create Custom Life Stage...
              </option>
            </select>
            {!LIFE_STAGES.includes(lifeStage) && (
              <div className="mt-2 flex items-center gap-2 text-sm text-purple-600">
                <Sparkles className="w-4 h-4" />
                <span>Custom: {lifeStage}</span>
              </div>
            )}
          </div>

          {/* Target Audience */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Target Audience
            </label>
            <select
              value={targetAudience}
              onChange={(e) => handleTargetAudienceChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 capitalize"
            >
              {TARGET_AUDIENCES.map(ta => (
                <option key={ta} value={ta}>{ta}</option>
              ))}
              <option value="__custom__" className="font-semibold text-coral-600 bg-coral-50">
                Create Custom Target Audience...
              </option>
            </select>
            {!TARGET_AUDIENCES.includes(targetAudience) && (
              <div className="mt-2 flex items-center gap-2 text-sm text-purple-600">
                <Sparkles className="w-4 h-4" />
                <span>Custom: {targetAudience}</span>
              </div>
            )}
          </div>

          {/* Player Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Player Number
            </label>
            <select
              value={playerNumber}
              onChange={(e) => setPlayerNumber(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 capitalize"
            >
              {PLAYER_NUMBERS.map(pn => (
                <option key={pn} value={pn}>{pn}</option>
              ))}
            </select>
          </div>

          {/* Count */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Question Count (5-20)
            </label>
            <input
              type="number"
              min="5"
              max="20"
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button
            onClick={handleContinue}
            variant="solid"
            color="coral"
            className="bg-coral-500 hover:bg-coral-600"
          >
            Continue to Prompt
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Custom Parameter Modal */}
      <CustomParameterModal
        isOpen={showCustomModal}
        onClose={() => setShowCustomModal(false)}
        parameterType={currentCustomType}
        onSubmit={handleCustomSubmit}
      />

      {/* Verification Modal */}
      {pendingCustom && (
        <VerificationModal
          isOpen={showVerificationModal}
          onClose={handleVerificationClose}
          onConfirm={handleVerificationConfirm}
          onBack={handleVerificationBack}
          customParameter={pendingCustom}
          allParameters={{
            foundation,
            vibe,
            life_stage: lifeStage,
            target_audience: targetAudience,
            player_number: playerNumber,
            count
          }}
        />
      )}
    </>
  );
}
