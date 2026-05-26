// File: app/onboarding/_components/ProgressDots.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Step progress indicator for /onboarding

interface ProgressDotsProps {
  total: number;
  current: number; // 1-indexed
}

export function ProgressDots({ total, current }: ProgressDotsProps) {
  return (
    <div className="flex items-center gap-2" aria-label={`Step ${current} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => {
        const stepNumber = i + 1;
        const isComplete = stepNumber < current;
        const isCurrent = stepNumber === current;
        return (
          <span
            key={i}
            className={[
              'h-2 rounded-full transition-all duration-300',
              isCurrent ? 'w-8 bg-coral-500' : isComplete ? 'w-2 bg-coral-400' : 'w-2 bg-gray-300',
            ].join(' ')}
          />
        );
      })}
    </div>
  );
}
