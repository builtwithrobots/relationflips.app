// File: app/rfadmin/question-mgmt/components/build/parameter-selector.tsx
// Created: 2024-12-25
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Question Generation Parameter Selector
// CHANGES: Fixed Button import to match existing components/ui/Button.tsx

'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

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
  }) => void;
}

export function ParameterSelector({ onComplete }: ParameterSelectorProps) {
  const [foundation, setFoundation] = useState('trust');
  const [vibe, setVibe] = useState<'chill' | 'bold' | 'wild'>('chill');
  const [lifeStage, setLifeStage] = useState('universal');
  const [targetAudience, setTargetAudience] = useState('social');
  const [playerNumber, setPlayerNumber] = useState('both');
  const [count, setCount] = useState(10);

  const handleContinue = () => {
    onComplete({
      foundation,
      vibe,
      life_stage: lifeStage,
      target_audience: targetAudience,
      player_number: playerNumber,
      count
    });
  };

  return (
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
            onChange={(e) => setFoundation(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 capitalize"
          >
            {FOUNDATIONS.map(f => (
              <option key={f} value={f}>
                {f.replace('_', ' ')}
              </option>
            ))}
          </select>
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
            onChange={(e) => setLifeStage(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 capitalize"
          >
            {LIFE_STAGES.map(ls => (
              <option key={ls} value={ls}>
                {ls.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>

        {/* Target Audience */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Audience
          </label>
          <select
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 capitalize"
          >
            {TARGET_AUDIENCES.map(ta => (
              <option key={ta} value={ta}>{ta}</option>
            ))}
          </select>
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
  );
}
