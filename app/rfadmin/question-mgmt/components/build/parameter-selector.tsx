// File: app/rfadmin/question-mgmt/components/build/parameter-selector.tsx
// Created: 2024-12-25
// Version: 3.1.0
// Last Version: 3.0.1
// RelationFlips™ - Question Generation Parameter Selector with Custom Parameters
// CHANGES: Fetch custom parameters from database and populate dropdowns dynamically

'use client';

import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CustomParameterModal } from './CustomParameterModal';
import { VerificationModal } from './VerificationModal';

const STANDARD_FOUNDATIONS = [
  'trust', 'safety', 'boundaries', 'communication', 'respect',
  'intimacy', 'playfulness', 'vision', 'honesty', 'humor',
  'emotional_intelligence', 'integrity'
];

const VIBES = [
  { value: 'chill', label: 'Chill', description: 'Safe, comfortable sharing' },
  { value: 'bold', label: 'Bold', description: 'Truth serum territory' },
  { value: 'wild', label: 'Wild', description: '2AM breakthrough moments' }
];

const STANDARD_LIFE_STAGES = [
  'universal', 'early_dating', 'dating', 'committed', 'married', 'parents'
];

const STANDARD_TARGET_AUDIENCES = ['social', 'dating', 'professional'];
const PLAYER_NUMBERS = ['couples', 'group', 'both'];

interface CustomParameter {
  id: string;
  value: string;
  description: string;
  parameter_type: 'foundation' | 'life_stage' | 'target_audience';
}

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

  // Custom parameters from database
  const [customParameters, setCustomParameters] = useState<CustomParameter[]>([]);
  const [loading, setLoading] = useState(true);

  // Custom parameter state
  const [currentCustomType, setCurrentCustomType] = useState<'foundation' | 'life_stage' | 'target_audience'>('foundation');
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [pendingCustom, setPendingCustom] = useState<{
    type: 'foundation' | 'life_stage' | 'target_audience';
    value: string;
    description: string;
  } | null>(null);

  // Fetch custom parameters on mount
  useEffect(() => {
    fetchCustomParameters();
  }, []);

  const fetchCustomParameters = async () => {
    try {
      const response = await fetch('/api/admin/custom-parameters');
      if (response.ok) {
        const data = await response.json();
        setCustomParameters(data.parameters || []);
      }
    } catch (error) {
      console.error('[Custom Parameters] Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get custom parameters by type
  const getCustomByType = (type: 'foundation' | 'life_stage' | 'target_audience') => {
    return customParameters.filter(cp => cp.parameter_type === type);
  };

  // Get all foundations (standard + custom)
  const allFoundations = [
    ...STANDARD_FOUNDATIONS,
    ...getCustomByType('foundation').map(cp => cp.value)
  ];

  // Get all life stages (standard + custom)
  const allLifeStages = [
    ...STANDARD_LIFE_STAGES,
    ...getCustomByType('life_stage').map(cp => cp.value)
  ];

  // Get all target audiences (standard + custom)
  const allTargetAudiences = [
    ...STANDARD_TARGET_AUDIENCES,
    ...getCustomByType('target_audience').map(cp => cp.value)
  ];

  // Get description for custom parameter
  const getCustomDescription = (type: 'foundation' | 'life_stage' | 'target_audience', value: string): string => {
    const param = customParameters.find(cp => cp.parameter_type === type && cp.value === value);
    return param?.description || '';
  };

  // Handle foundation dropdown change
  const handleFoundationChange = (value: string) => {
    if (value === '__custom__') {
      setCurrentCustomType('foundation');
      setShowCustomModal(true);
    } else {
      setFoundation(value);
    }
  };

  // Handle life stage dropdown change
  const handleLifeStageChange = (value: string) => {
    if (value === '__custom__') {
      setCurrentCustomType('life_stage');
      setShowCustomModal(true);
    } else {
      setLifeStage(value);
    }
  };

  // Handle target audience dropdown change
  const handleTargetAudienceChange = (value: string) => {
    if (value === '__custom__') {
      setCurrentCustomType('target_audience');
      setShowCustomModal(true);
    } else {
      setTargetAudience(value);
    }
  };

  // Handle custom parameter submission
  const handleCustomSubmit = (value: string, description: string) => {
    setPendingCustom({
      type: currentCustomType,
      value,
      description
    });

    setShowCustomModal(false);
    setShowVerificationModal(true);
  };

  // Handle verification confirmation
  const handleVerificationConfirm = async () => {
    if (!pendingCustom) return;

    try {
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

      const data = await response.json();
      console.log('[Custom Parameter] Saved successfully:', pendingCustom.type);

      // Add to custom parameters list
      setCustomParameters(prev => [...prev, {
        id: data.id,
        value: pendingCustom.value,
        description: pendingCustom.description,
        parameter_type: pendingCustom.type
      }]);

      // Set the custom value based on type
      if (pendingCustom.type === 'foundation') {
        setFoundation(pendingCustom.value);
      } else if (pendingCustom.type === 'life_stage') {
        setLifeStage(pendingCustom.value);
      } else if (pendingCustom.type === 'target_audience') {
        setTargetAudience(pendingCustom.value);
      }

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
    const foundationDesc = getCustomDescription('foundation', foundation);
    const lifeStageDesc = getCustomDescription('life_stage', lifeStage);
    const targetAudienceDesc = getCustomDescription('target_audience', targetAudience);

    if (foundationDesc) params.custom_foundation_description = foundationDesc;
    if (lifeStageDesc) params.custom_life_stage_description = lifeStageDesc;
    if (targetAudienceDesc) params.custom_target_audience_description = targetAudienceDesc;

    onComplete(params);
  };

  // Check if value is custom
  const isCustomFoundation = !STANDARD_FOUNDATIONS.includes(foundation);
  const isCustomLifeStage = !STANDARD_LIFE_STAGES.includes(lifeStage);
  const isCustomTargetAudience = !STANDARD_TARGET_AUDIENCES.includes(targetAudience);

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="text-center text-gray-500">Loading parameters...</div>
      </div>
    );
  }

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
              {allFoundations.map(f => (
                <option key={f} value={f}>
                  {f.replace('_', ' ')}
                </option>
              ))}
              <option value="__custom__" className="font-semibold text-coral-600 bg-coral-50">
                Create Custom Foundation...
              </option>
            </select>
            {isCustomFoundation && (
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
              {allLifeStages.map(ls => (
                <option key={ls} value={ls}>
                  {ls.replace('_', ' ')}
                </option>
              ))}
              <option value="__custom__" className="font-semibold text-coral-600 bg-coral-50">
                Create Custom Life Stage...
              </option>
            </select>
            {isCustomLifeStage && (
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
              {allTargetAudiences.map(ta => (
                <option key={ta} value={ta}>{ta}</option>
              ))}
              <option value="__custom__" className="font-semibold text-coral-600 bg-coral-50">
                Create Custom Target Audience...
              </option>
            </select>
            {isCustomTargetAudience && (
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
