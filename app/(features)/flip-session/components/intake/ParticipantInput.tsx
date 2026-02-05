// File: app/(features)/flip-session/components/intake/ParticipantInput.tsx
// Created: 2024-12-13
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Participant Name Input
// CHANGES v2.0.0: Added elegant header with progress dots and IntakeFooter

'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { IntakeHeader, IntakeFooter } from '@/components/navigation';

interface ParticipantInputProps {
  participantCount: number;
  onContinue: (names: string[]) => void;
  currentStep?: number;
  totalSteps?: number;
  onBack?: () => void;
}

export const ParticipantInput: React.FC<ParticipantInputProps> = ({
  participantCount,
  onContinue,
  currentStep = 3,
  totalSteps = 5,
  onBack
}) => {
  const [names, setNames] = useState<string[]>(Array(participantCount).fill(''));
  const [errors, setErrors] = useState<string[]>(Array(participantCount).fill(''));

  const validateName = (name: string): string => {
    if (name.length === 0) return '';
    if (name.length > 10) return 'Max 10 characters';
    if (!/^[a-zA-Z0-9]+$/.test(name)) return 'Letters & numbers only';
    return '';
  };

  const handleNameChange = (index: number, value: string) => {
    // Remove spaces and special characters as user types
    const sanitized = value.replace(/[^a-zA-Z0-9]/g, '').slice(0, 10);

    const newNames = [...names];
    newNames[index] = sanitized;
    setNames(newNames);

    const newErrors = [...errors];
    newErrors[index] = validateName(sanitized);
    setErrors(newErrors);
  };

  const canContinue = names.every(name => name.trim().length > 0 && validateName(name) === '');

  const getParticipantLabel = (index: number): string => {
    if (participantCount === 2) {
      return index === 0 ? 'Host' : 'Guest';
    }
    return `Participant ${index + 1}`;
  };

  const handleSubmit = () => {
    if (canContinue) {
      onContinue(names);
    }
  };

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />

      {/* Header with progress dots */}
      <IntakeHeader
        currentStep={currentStep}
        totalSteps={totalSteps}
        onBack={onBack}
        showBack={!!onBack}
      />

      <div className="min-h-screen flex items-start sm:items-center justify-center pt-20 pb-28 sm:pt-24 sm:pb-32 px-4">
        <div className="w-full max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-12"
          >
            <div className="text-center mb-5 sm:mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-xl sm:rounded-2xl mb-3 sm:mb-6 shadow-md">
                <Users className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-gray-900 mb-2 sm:mb-3">
                Let's Get Personal
              </h2>

              <p className="text-sm sm:text-lg text-gray-600 max-w-lg mx-auto">
                Enter names for personalized questions
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
              {Array.from({ length: participantCount }).map((_, index) => {
                const label = getParticipantLabel(index);
                const hasError = errors[index] !== '';

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <label className="block">
                      <div className="mb-1 sm:mb-2">
                        <span className="text-sm font-semibold text-gray-700">
                          {label}
                        </span>
                      </div>

                      <input
                        type="text"
                        value={names[index]}
                        onChange={(e) => handleNameChange(index, e.target.value)}
                        placeholder="Enter name"
                        className={`w-full px-4 py-3 sm:py-4 rounded-xl border-2 transition-all text-base sm:text-lg outline-none font-medium
                          ${hasError
                            ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-4 focus:ring-red-500/20'
                            : names[index]?.trim()
                            ? 'border-coral-500 bg-coral-50/50 focus:border-coral-600 focus:ring-4 focus:ring-coral-500/20'
                            : 'border-gray-300 bg-white focus:border-coral-500 focus:ring-4 focus:ring-coral-500/20'
                          }`}
                        autoFocus={index === 0}
                        maxLength={10}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && canContinue) {
                            handleSubmit();
                          }
                        }}
                      />
                      {hasError && (
                        <p className="text-xs text-red-600 mt-1 ml-1">{errors[index]}</p>
                      )}
                    </label>
                  </motion.div>
                );
              })}
            </div>

            <div className="p-3 sm:p-4 bg-blue-50/80 rounded-xl border-2 border-blue-100">
              <p className="text-xs sm:text-sm text-blue-800 text-center font-medium">
                Use nicknames or keep it anonymous
              </p>
              <p className="text-[10px] sm:text-xs text-blue-600 text-center mt-1">
                10 characters max • Letters & numbers only
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer with continue button */}
      <IntakeFooter
        onContinue={handleSubmit}
        disabled={!canContinue}
      />
    </div>
  );
};
