// File: app/(features)/flip-session/components/intake/ExperiencePathSelector.tsx
// Created: 2024-12-13
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Experience Path Selector (Quick vs Custom)
// CHANGES v2.0.0: Added elegant header with progress dots and back navigation

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { IntakeHeader } from '@/components/navigation';
import { INTAKE_STYLES, cn } from './intakeStyles';

interface ExperiencePathSelectorProps {
  onSelectPath: (path: 'quick' | 'custom') => void;
  currentStep?: number;
  totalSteps?: number;
  onBack?: () => void;
}

export const ExperiencePathSelector: React.FC<ExperiencePathSelectorProps> = ({
  onSelectPath,
  currentStep = 1,
  totalSteps = 5,
  onBack
}) => {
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

      <div className={INTAKE_STYLES.pageContainer}>
        <div className="w-full max-w-5xl">
          <motion.div
            {...INTAKE_STYLES.motionHeader}
            className={INTAKE_STYLES.headerSection}
          >
            <h1 className={cn(INTAKE_STYLES.pageTitle, INTAKE_STYLES.pageTitleMargin)}>
              Choose Your Session Style
            </h1>
          </motion.div>

          <div className={INTAKE_STYLES.gridTwoColumn}>
            {/* Quick Session */}
            <motion.div
              {...INTAKE_STYLES.motionCard}
              transition={{ duration: 0.5, delay: 0.1 }}
              {...INTAKE_STYLES.motionHover}
              onClick={() => onSelectPath('quick')}
              tabIndex={0}
              role="button"
              aria-label="Select Quick Session"
              onKeyDown={(e) => e.key === 'Enter' && onSelectPath('quick')}
              className={cn(INTAKE_STYLES.cardInteractiveGroup, INTAKE_STYLES.paddingMedium, INTAKE_STYLES.focusVisible)}
            >
              <div className="flex flex-col items-center text-center h-full">
                <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2 sm:mb-4">
                  Quick Session
                </h3>

                <p className="text-gray-600 mb-4 sm:mb-8 leading-relaxed flex-grow text-sm sm:text-lg">
                  Jump right in with all 12 foundations. Perfect for exploring your connection.
                </p>

                <motion.button
                  className={INTAKE_STYLES.buttonPrimary}
                  {...INTAKE_STYLES.buttonMotion}
                >
                  Start Quick Session
                </motion.button>
              </div>
            </motion.div>

            {/* Custom Session */}
            <motion.div
              {...INTAKE_STYLES.motionCard}
              transition={{ duration: 0.5, delay: 0.2 }}
              {...INTAKE_STYLES.motionHover}
              onClick={() => onSelectPath('custom')}
              tabIndex={0}
              role="button"
              aria-label="Select Custom Session"
              onKeyDown={(e) => e.key === 'Enter' && onSelectPath('custom')}
              className={cn(INTAKE_STYLES.cardInteractiveGroup, INTAKE_STYLES.paddingMedium, INTAKE_STYLES.focusVisible)}
            >
              <div className="flex flex-col items-center text-center h-full">
                <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2 sm:mb-4">
                  Custom Session
                </h3>

                <p className="text-gray-600 mb-4 sm:mb-8 leading-relaxed flex-grow text-sm sm:text-lg">
                  Choose specific foundations or browse expert-curated conversation recipes.
                </p>

                <motion.button
                  className={INTAKE_STYLES.buttonPrimary}
                  {...INTAKE_STYLES.buttonMotion}
                >
                  Customize Session
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
