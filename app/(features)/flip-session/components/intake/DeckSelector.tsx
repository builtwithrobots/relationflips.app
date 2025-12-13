// File: app/(features)/flip-session/components/intake/DeckSelector.tsx
// Created: 2024-12-13
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Deck Selector (Foundation Selection)
// Purpose: Standalone component for choosing relationship foundations
// CHANGES v1.0.1: Fixed invalid ringColor style prop, changed to border-4 with borderColor

'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

interface DeckSelectorProps {
  onContinue: (selectedFoundations: string[]) => void;
}

const foundations = [
  { id: 'trust', name: 'Trust', color: '#059669', description: 'Building reliability & confidence' },
  { id: 'safety', name: 'Safety', color: '#1e3a8a', description: 'Creating emotional security' },
  { id: 'boundaries', name: 'Boundaries', color: '#7c3aed', description: 'Respecting personal limits' },
  { id: 'communication', name: 'Communication', color: '#ff6f61', description: 'Expressing thoughts & feelings' },
  { id: 'respect', name: 'Respect', color: '#78350f', description: 'Honoring each other' },
  { id: 'intimacy', name: 'Intimacy', color: '#ec4899', description: 'Deepening connection' },
  { id: 'playfulness', name: 'Playfulness', color: '#e11d48', description: 'Keeping things fun & light' },
  { id: 'humor', name: 'Humor', color: '#84cc16', description: 'Laughing together' },
  { id: 'vision', name: 'Vision', color: '#6366f1', description: 'Planning your future' },
  { id: 'honesty', name: 'Honesty', color: '#eab308', description: 'Speaking your truth' },
  { id: 'emotional_intelligence', name: 'Emotional Intelligence', color: '#0891b2', description: 'Understanding emotions' },
  { id: 'integrity', name: 'Integrity', color: '#0f766e', description: 'Aligning actions & values' }
];

export const DeckSelector: React.FC<DeckSelectorProps> = ({
  onContinue
}) => {
  const [selectedFoundations, setSelectedFoundations] = useState<string[]>([]);

  const toggleFoundation = (foundationId: string) => {
    setSelectedFoundations(prev => 
      prev.includes(foundationId)
        ? prev.filter(id => id !== foundationId)
        : [...prev, foundationId]
    );
  };

  const selectAll = () => {
    setSelectedFoundations(foundations.map(f => f.id));
  };

  const clearAll = () => {
    setSelectedFoundations([]);
  };

  const handleContinue = () => {
    // If nothing selected, use all foundations
    const selected = selectedFoundations.length > 0 
      ? selectedFoundations 
      : foundations.map(f => f.id);
    onContinue(selected);
  };

  const canContinue = true; // Always allow continue (will default to all if none selected)

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Choose Your Foundations
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto mb-6">
            Select the relationship areas you want to explore
          </p>
          
          {/* Quick Actions */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={selectAll}
              className="text-sm font-medium text-coral-600 hover:text-coral-700 underline"
            >
              Select All
            </button>
            <span className="text-gray-300">•</span>
            <button
              onClick={clearAll}
              className="text-sm font-medium text-gray-600 hover:text-gray-700 underline"
            >
              Clear All
            </button>
            <span className="text-gray-300">•</span>
            <span className="text-sm font-medium text-gray-500">
              {selectedFoundations.length === 0 ? 'All 12' : selectedFoundations.length} selected
            </span>
          </div>
        </motion.div>

        {/* Foundation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {foundations.map((foundation, index) => {
            const isSelected = selectedFoundations.includes(foundation.id);
            
            return (
              <motion.div
                key={foundation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleFoundation(foundation.id)}
                className={`cursor-pointer bg-white rounded-2xl p-6 transition-all duration-200 ${
                  isSelected
                    ? 'shadow-lg border-4'
                    : 'shadow hover:shadow-md border-2 border-gray-200'
                }`}
                style={{
                  borderColor: isSelected ? foundation.color : undefined
                }}
              >
                <div className="flex items-start gap-3">
                  {/* Checkbox */}
                  <div 
                    className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                      isSelected 
                        ? 'border-transparent' 
                        : 'border-gray-300'
                    }`}
                    style={{
                      backgroundColor: isSelected ? foundation.color : 'transparent'
                    }}
                  >
                    {isSelected && (
                      <Check className="w-4 h-4 text-white" strokeWidth={3} />
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 
                      className="font-bold text-lg mb-1"
                      style={{ color: isSelected ? foundation.color : '#111827' }}
                    >
                      {foundation.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {foundation.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-blue-50 border-2 border-blue-100 rounded-2xl p-6 mb-8 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <p className="text-sm font-semibold text-blue-900">
              {selectedFoundations.length === 0 
                ? 'No selection = All 12 foundations (recommended for first session)'
                : `You'll explore ${selectedFoundations.length} foundation${selectedFoundations.length === 1 ? '' : 's'}`
              }
            </p>
          </div>
          <p className="text-xs text-blue-700">
            You can always change your selection for future sessions
          </p>
        </motion.div>

        {/* Continue Button */}
        <motion.button
          onClick={handleContinue}
          disabled={!canContinue}
          className="w-full max-w-md mx-auto block bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-semibold py-4 px-8 rounded-xl shadow-md hover:shadow-lg transition-all text-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Continue
        </motion.button>
      </div>
    </div>
  );
};
