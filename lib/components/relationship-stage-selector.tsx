// File: lib/components/relationship-stage-selector.tsx
// Created: 2026-01-03
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Reusable Relationship Stage Multi-Select Component
// CHANGES v1.1.0: Added Lucide icon rendering to match admin page styling

'use client';

import { useState, useEffect } from 'react';
import { 
  CheckCircle, Circle, Loader2,
  // Dating icons
  Heart, Sparkles, Users, MessageCircle, Coffee, Smile,
  // Serious/Exclusive icons
  HeartHandshake, Link, UserCheck, Lock, Key,
  // Engaged icons
  Gem, CircleDot, Calendar, Bell,
  // Newlywed icons
  Gift, PartyPopper, Cake, GlassWater, Home,
  // Established icons
  Anchor, Shield, TreeDeciduous, Building, Award,
  // Long-Term icons
  TreePine, Infinity, Mountain, Crown, Landmark, Medal,
  // Parents icons
  Baby, HandHeart,
  // Empty Nest icons
  Bird, Flower2, Sunrise, Compass, Plane, BookOpen,
  // Crisis/Recovery icons
  Wrench, HeartPulse, LifeBuoy, TrendingUp, RefreshCw,
  // Universal icons
  Globe, Star, Circle as CircleIcon, CheckCircle as CheckCircleIcon, Layers,
  LucideIcon
} from 'lucide-react';

interface RelationshipStage {
  id: string;
  display_name: string;
  description: string;
  sort_order: number;
  icon: string;
  color: string;
}

interface RelationshipStageSelectorProps {
  selectedStages: string[];
  onChange: (stages: string[]) => void;
  disabled?: boolean;
  label?: string;
  helpText?: string;
}

// Icon mapping (matches admin page)
const ICON_MAP: Record<string, LucideIcon> = {
  // Dating
  'Heart': Heart,
  'Sparkles': Sparkles,
  'Users': Users,
  'MessageCircle': MessageCircle,
  'Coffee': Coffee,
  'Smile': Smile,
  // Serious/Exclusive
  'HeartHandshake': HeartHandshake,
  'Link': Link,
  'UserCheck': UserCheck,
  'Lock': Lock,
  'Key': Key,
  // Engaged
  'Gem': Gem,
  'CircleDot': CircleDot,
  'Calendar': Calendar,
  'Bell': Bell,
  // Newlywed
  'Gift': Gift,
  'PartyPopper': PartyPopper,
  'Cake': Cake,
  'GlassWater': GlassWater,
  'Home': Home,
  // Established
  'Anchor': Anchor,
  'Shield': Shield,
  'TreeDeciduous': TreeDeciduous,
  'Building': Building,
  'Award': Award,
  // Long-Term
  'TreePine': TreePine,
  'Infinity': Infinity,
  'Mountain': Mountain,
  'Crown': Crown,
  'Landmark': Landmark,
  'Medal': Medal,
  // Parents
  'Baby': Baby,
  'HandHeart': HandHeart,
  // Empty Nest
  'Bird': Bird,
  'Flower2': Flower2,
  'Sunrise': Sunrise,
  'Compass': Compass,
  'Plane': Plane,
  'BookOpen': BookOpen,
  // Crisis/Recovery
  'Wrench': Wrench,
  'HeartPulse': HeartPulse,
  'LifeBuoy': LifeBuoy,
  'TrendingUp': TrendingUp,
  'RefreshCw': RefreshCw,
  // Universal
  'Globe': Globe,
  'Star': Star,
  'Circle': CircleIcon,
  'CheckCircle': CheckCircleIcon,
  'Layers': Layers,
};

export function RelationshipStageSelector({
  selectedStages,
  onChange,
  disabled = false,
  label = 'Relationship Stages',
  helpText = 'Select all life stages this applies to'
}: RelationshipStageSelectorProps) {
  const [stages, setStages] = useState<RelationshipStage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load stages from database
  useEffect(() => {
    loadStages();
  }, []);

  const loadStages = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/admin/relationship-stages');
      if (!response.ok) throw new Error('Failed to load relationship stages');
      
      const data = await response.json();
      setStages(data.stages || []);
    } catch (err) {
      console.error('Failed to load relationship stages:', err);
      setError('Failed to load relationship stages');
      // Fallback to empty array
      setStages([]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleStage = (stageId: string) => {
    if (disabled) return;

    // Special logic for "universal"
    if (stageId === 'universal') {
      if (selectedStages.includes('universal')) {
        // Uncheck universal
        onChange(selectedStages.filter(s => s !== 'universal'));
      } else {
        // Check universal, uncheck everything else
        onChange(['universal']);
      }
      return;
    }

    // Regular stage toggle
    if (selectedStages.includes(stageId)) {
      // Remove this stage (and universal if checked)
      onChange(selectedStages.filter(s => s !== stageId && s !== 'universal'));
    } else {
      // Add this stage (and remove universal if checked)
      const newStages = selectedStages.filter(s => s !== 'universal');
      onChange([...newStages, stageId]);
    }
  };

  const selectAll = () => {
    if (disabled) return;
    onChange(stages.map(s => s.id));
  };

  const clearAll = () => {
    if (disabled) return;
    onChange([]);
  };

  if (isLoading) {
    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
        <div className="flex items-center justify-center py-8 text-gray-500">
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
          <span className="text-sm">Loading relationship stages...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700">{error}</p>
          <button
            onClick={loadStages}
            className="mt-2 text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Separate universal from other stages
  const universalStage = stages.find(s => s.id === 'universal');
  const regularStages = stages.filter(s => s.id !== 'universal');

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">
          {label}
          <span className="ml-2 text-xs text-gray-500 font-normal">
            ({selectedStages.length} selected)
          </span>
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={selectAll}
            disabled={disabled || selectedStages.length === stages.length}
            className="text-xs text-coral-600 hover:text-coral-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Select All
          </button>
          <span className="text-gray-300">|</span>
          <button
            type="button"
            onClick={clearAll}
            disabled={disabled || selectedStages.length === 0}
            className="text-xs text-gray-600 hover:text-gray-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear
          </button>
        </div>
      </div>

      {helpText && (
        <p className="text-xs text-gray-500">{helpText}</p>
      )}

      {/* Universal Stage (if exists) */}
      {universalStage && (
        <div className="mb-3 pb-3 border-b border-gray-200">
          <button
            type="button"
            onClick={() => toggleStage('universal')}
            disabled={disabled}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border-2 transition-all ${
              selectedStages.includes('universal')
                ? 'border-yellow-400 bg-yellow-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {selectedStages.includes('universal') ? (
              <CheckCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
            ) : (
              <Circle className="w-5 h-5 text-gray-400 flex-shrink-0" />
            )}
            <div className="flex-1 text-left">
              <div className="flex items-center gap-2">
                {(() => {
                  const IconComponent = ICON_MAP[universalStage.icon] || HandHeart;
                  return <IconComponent className="w-5 h-5" style={{ color: universalStage.color }} />;
                })()}
                <span className="font-medium text-gray-900">
                  {universalStage.display_name}
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-0.5">
                {universalStage.description}
              </p>
            </div>
          </button>
          {selectedStages.includes('universal') && (
            <p className="mt-2 text-xs text-yellow-700 bg-yellow-50 px-3 py-2 rounded">
              ℹ️ Universal stage selected - specific stages disabled
            </p>
          )}
        </div>
      )}

      {/* Regular Stages Grid */}
      <div className="grid grid-cols-2 gap-2">
        {regularStages.map((stage) => {
          const isSelected = selectedStages.includes(stage.id);
          const isDisabled = disabled || selectedStages.includes('universal');
          const IconComponent = ICON_MAP[stage.icon] || Heart;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => toggleStage(stage.id)}
              disabled={isDisabled}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border-2 transition-all text-left ${
                isSelected
                  ? 'border-coral-500 bg-coral-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              } ${isDisabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {isSelected ? (
                <CheckCircle className="w-4 h-4 text-coral-600 flex-shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-gray-400 flex-shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <IconComponent className="w-4 h-4" style={{ color: stage.color }} />
                  <span className="text-sm font-medium text-gray-900 truncate">
                    {stage.display_name}
                  </span>
                </div>
                <p className="text-xs text-gray-600 truncate">
                  {stage.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Validation Warning */}
      {selectedStages.length === 0 && (
        <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded">
          ⚠️ At least one relationship stage must be selected
        </p>
      )}
    </div>
  );
}
