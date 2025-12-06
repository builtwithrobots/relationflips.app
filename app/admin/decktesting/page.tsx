// File: app/admin/decktesting/page.tsx
// Created: 2024-12-05
// Version: 1.1.0
// Last Version: 1.0.9
// RelationFlips™ - Card Animation Testing Environment
// CHANGES: Removed Pile Settle Speed, added Initial Pile Cards slider, added refresh indicator

'use client';

import { useState, useEffect } from 'react';
import { UniversalFlipCard, DiscardPile } from '@/components/universal-flip-card';
import { useCardAnimation } from '@/components/universal-flip-card/hooks';
import { ANIMATION_CONFIG } from '@/components/universal-flip-card/config';
import type { VibeLevel, AnimationOverrides } from '@/components/universal-flip-card/types';
import { Play, Pause, RotateCw, Smartphone, Monitor, ChevronDown, RefreshCw } from 'lucide-react';

// ================================================================
// MOCK DATA FOR TESTING
// ================================================================

const mockCards = [
  {
    id: '1',
    question: "What's one thing you appreciate about how we handle conflict?",
    foundation: "Communication",
    vibe: 'chill' as VibeLevel
  },
  {
    id: '2',
    question: "When do you feel most emotionally connected to me?",
    foundation: "Intimacy",
    vibe: 'chill' as VibeLevel
  },
  {
    id: '3',
    question: "What's something you're afraid to tell me, but wish you could?",
    foundation: "Honesty",
    vibe: 'bold' as VibeLevel
  },
  {
    id: '4',
    question: "If we could start our relationship over, what would you do differently?",
    foundation: "Trust",
    vibe: 'bold' as VibeLevel
  },
  {
    id: '5',
    question: "What's your wildest fantasy involving us?",
    foundation: "Playfulness",
    vibe: 'wild' as VibeLevel
  },
  {
    id: '6',
    question: "What secret desire have you never shared with anyone?",
    foundation: "Intimacy",
    vibe: 'wild' as VibeLevel
  }
];

export default function DeckTestingPage() {
  // Animation controls
  const [flipSpeed, setFlipSpeed] = useState(ANIMATION_CONFIG.flip.duration);
  const [discardSpeed, setDiscardSpeed] = useState(ANIMATION_CONFIG.exit.duration);
  const [entrySpeed, setEntrySpeed] = useState(ANIMATION_CONFIG.entry.duration);
  const [autoPlaySpeed, setAutoPlaySpeed] = useState(ANIMATION_CONFIG.rest);
  
  // Discard pile controls
  const [maxVisible, setMaxVisible] = useState(20);
  const [cardSpacing, setCardSpacing] = useState(3);
  const [pileYOffset, setPileYOffset] = useState(20);
  const [initialPileSize, setInitialPileSize] = useState(0);
  
  // Refresh indicator
  const [showRefresh, setShowRefresh] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  
  // View controls
  const [mobileView, setMobileView] = useState(false);
  const [currentVibe, setCurrentVibe] = useState<VibeLevel>('chill');
  const [showComparison, setShowComparison] = useState(false);
  
  // Collapsible sections
  const [vibeOpen, setVibeOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [actionsOpen, setActionsOpen] = useState(false);
  const [pileOpen, setPileOpen] = useState(true);
  
  // Animation overrides
  const [animationOverrides, setAnimationOverrides] = useState<AnimationOverrides>({});

  // Card animation hook
  const {
    currentCard,
    discardPile,
    droppingCard,
    cardRotation,
    animationState,
    isAutoPlaying,
    setIsAutoPlaying,
    handleNextCard,
    handleFlip
  } = useCardAnimation({
    cards: mockCards,
    currentVibe,
    autoPlay: true,
    initialPileSize
  });

  // Update animation overrides when sliders change
  useEffect(() => {
    setAnimationOverrides({
      flip: { duration: flipSpeed },
      exit: { duration: discardSpeed },
      entry: { duration: entrySpeed },
      pile: { duration: discardSpeed },
      rest: autoPlaySpeed
    });
  }, [flipSpeed, discardSpeed, entrySpeed, autoPlaySpeed]);

  // Show refresh indicator when settings change
  const triggerRefresh = () => {
    setShowRefresh(true);
    setRefreshKey(prev => prev + 1);
    setTimeout(() => setShowRefresh(false), 1000);
  };

  useEffect(() => {
    triggerRefresh();
  }, [initialPileSize, maxVisible, cardSpacing, pileYOffset]);

  // Reset to defaults
  const handleReset = () => {
    setFlipSpeed(ANIMATION_CONFIG.flip.duration);
    setDiscardSpeed(ANIMATION_CONFIG.exit.duration);
    setEntrySpeed(ANIMATION_CONFIG.entry.duration);
    setAutoPlaySpeed(ANIMATION_CONFIG.rest);
    setMaxVisible(20);
    setCardSpacing(3);
    setPileYOffset(20);
    setInitialPileSize(0);
    triggerRefresh();
  };

  // Export current settings as downloadable JSON
  const handleExport = () => {
    const settings = {
      flip: { duration: flipSpeed },
      exit: { duration: discardSpeed },
      entry: { duration: entrySpeed },
      rest: autoPlaySpeed,
      discardPile: {
        maxVisible,
        spacing: cardSpacing,
        yOffset: pileYOffset,
        initialSize: initialPileSize
      }
    };
    
    const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `animation-settings-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Card Animation Testing
            </h1>
            <p className="text-gray-600">
              Perfect your card animations before deploying to production
            </p>
          </div>
          {showRefresh && (
            <div className="flex items-center gap-2 px-4 py-2 bg-coral text-white rounded-lg animate-pulse">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span className="text-sm font-medium">Refreshing...</span>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column: Controls */}
        <div className="xl:col-span-1 space-y-6 max-h-screen overflow-y-auto pb-8">
          {/* Animation Speed Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Animation Speeds
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Flip Speed: {flipSpeed.toFixed(2)}s
                </label>
                <input
                  type="range"
                  min="0.3"
                  max="1.5"
                  step="0.1"
                  value={flipSpeed}
                  onChange={(e) => setFlipSpeed(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Fast (0.3s)</span>
                  <span>Slow (1.5s)</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Discard Speed: {discardSpeed.toFixed(2)}s
                </label>
                <input
                  type="range"
                  min="0.3"
                  max="1.2"
                  step="0.1"
                  value={discardSpeed}
                  onChange={(e) => setDiscardSpeed(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Quick (0.3s)</span>
                  <span>Slow (1.2s)</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Entry Speed: {entrySpeed.toFixed(2)}s
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.1"
                  value={entrySpeed}
                  onChange={(e) => setEntrySpeed(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Fast (0.5s)</span>
                  <span>Elegant (2.5s)</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Auto-Play Rest: {(autoPlaySpeed / 1000).toFixed(1)}s
                </label>
                <input
                  type="range"
                  min="1000"
                  max="5000"
                  step="500"
                  value={autoPlaySpeed}
                  onChange={(e) => setAutoPlaySpeed(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1s</span>
                  <span>5s</span>
                </div>
              </div>
            </div>
          </div>

          {/* Discard Pile Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <button
              onClick={() => setPileOpen(!pileOpen)}
              className="w-full flex items-center justify-between mb-4"
            >
              <h2 className="text-xl font-bold text-gray-900">
                Discard Pile
              </h2>
              <ChevronDown 
                className={`w-5 h-5 transition-transform ${pileOpen ? 'rotate-180' : ''}`}
              />
            </button>
            
            {pileOpen && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Initial Pile Cards: {initialPileSize}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="1"
                    value={initialPileSize}
                    onChange={(e) => setInitialPileSize(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Empty</span>
                    <span>10 cards</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Visible Cards: {maxVisible}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="1"
                    value={maxVisible}
                    onChange={(e) => setMaxVisible(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1 card</span>
                    <span>20 cards</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Card Spacing: {cardSpacing}px
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="1"
                    value={cardSpacing}
                    onChange={(e) => setCardSpacing(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Tight (1px)</span>
                    <span>Loose (10px)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pile Y Offset: {pileYOffset}px
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={pileYOffset}
                    onChange={(e) => setPileYOffset(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Top (0px)</span>
                    <span>Lower (100px)</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Playback Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Playback Controls
            </h2>
            
            <div className="space-y-3">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-coral text-white rounded-lg hover:bg-coral/90 transition-colors"
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-5 h-5" />
                    Pause Auto-Play
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Start Auto-Play
                  </>
                )}
              </button>

              <button
                onClick={handleNextCard}
                className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Next Card
              </button>

              <button
                onClick={handleFlip}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-400 transition-colors"
              >
                <RotateCw className="w-5 h-5" />
                Flip Card
              </button>
            </div>
          </div>

          {/* Vibe Selector */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <button
              onClick={() => setVibeOpen(!vibeOpen)}
              className="w-full flex items-center justify-between mb-4"
            >
              <h2 className="text-xl font-bold text-gray-900">
                Vibe Level
              </h2>
              <ChevronDown 
                className={`w-5 h-5 transition-transform ${vibeOpen ? 'rotate-180' : ''}`}
              />
            </button>
            
            {vibeOpen && (
              <div className="grid grid-cols-3 gap-2">
                {(['chill', 'bold', 'wild'] as VibeLevel[]).map((vibe) => (
                  <button
                    key={vibe}
                    onClick={() => setCurrentVibe(vibe)}
                    className={`px-4 py-3 rounded-lg font-medium capitalize transition-colors ${
                      currentVibe === vibe
                        ? 'bg-coral text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {vibe}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* View Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <button
              onClick={() => setViewOpen(!viewOpen)}
              className="w-full flex items-center justify-between mb-4"
            >
              <h2 className="text-xl font-bold text-gray-900">
                View Options
              </h2>
              <ChevronDown 
                className={`w-5 h-5 transition-transform ${viewOpen ? 'rotate-180' : ''}`}
              />
            </button>
            
            {viewOpen && (
              <div className="space-y-3">
                <button
                  onClick={() => setMobileView(!mobileView)}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-colors ${
                    mobileView
                      ? 'bg-coral text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {mobileView ? <Smartphone className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
                  {mobileView ? 'Mobile View' : 'Desktop View'}
                </button>

                <button
                  onClick={() => setShowComparison(!showComparison)}
                  className={`w-full px-4 py-3 rounded-lg transition-colors ${
                    showComparison
                      ? 'bg-coral text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {showComparison ? 'Hide' : 'Show'} Comparison
                </button>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <button
              onClick={() => setActionsOpen(!actionsOpen)}
              className="w-full flex items-center justify-between mb-4"
            >
              <h2 className="text-xl font-bold text-gray-900">
                Actions
              </h2>
              <ChevronDown 
                className={`w-5 h-5 transition-transform ${actionsOpen ? 'rotate-180' : ''}`}
              />
            </button>
            
            {actionsOpen && (
              <div className="space-y-3">
                <button
                  onClick={handleReset}
                  className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Reset to Defaults
                </button>

                <button
                  onClick={handleExport}
                  className="w-full px-4 py-3 bg-teal text-white rounded-lg hover:bg-teal/90 transition-colors"
                >
                  Download Settings JSON
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Card Preview */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Card Preview
            </h2>

            {showComparison ? (
              /* Side-by-Side Comparison */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-4 text-center">
                    Current Settings
                  </h3>
                  <div className="flex justify-center">
                    <div 
                      key={`current-${refreshKey}`}
                      className={`relative bg-transparent ${
                        mobileView ? 'w-[280px] h-[392px]' : 'w-[400px] h-[560px]'
                      }`}
                    >
                      {currentCard && (
                        <>
                          <UniversalFlipCard
                            question={currentCard.question}
                            foundation={currentCard.foundation}
                            vibe={currentCard.vibe}
                            cardRotation={cardRotation}
                            animationState={animationState}
                            animationOverrides={animationOverrides}
                            onFlip={handleFlip}
                          />
                          <DiscardPile 
                            discardPile={discardPile}
                            droppingCard={droppingCard}
                            isMobile={mobileView}
                            maxVisible={maxVisible}
                            spacing={cardSpacing}
                            yOffset={pileYOffset}
                            animationOverrides={animationOverrides}
                          />
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-4 text-center">
                    Default Settings
                  </h3>
                  <div className="flex justify-center">
                    <div 
                      className={`relative bg-transparent ${
                        mobileView ? 'w-[280px] h-[392px]' : 'w-[400px] h-[560px]'
                      }`}
                    >
                      {currentCard && (
                        <UniversalFlipCard
                          question={currentCard.question}
                          foundation={currentCard.foundation}
                          vibe={currentCard.vibe}
                          cardRotation={cardRotation}
                          animationState={animationState}
                          onFlip={handleFlip}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Single Card View */
              <div className="w-full flex justify-center py-8">
                <div 
                  key={`single-${refreshKey}`}
                  className={`relative ${
                    mobileView ? 'w-[320px] h-[448px]' : 'w-[480px] h-[672px]'
                  }`}
                >
                  {currentCard && (
                    <>
                      <UniversalFlipCard
                        question={currentCard.question}
                        foundation={currentCard.foundation}
                        vibe={currentCard.vibe}
                        cardRotation={cardRotation}
                        animationState={animationState}
                        animationOverrides={animationOverrides}
                        onFlip={handleFlip}
                      />
                      <DiscardPile 
                        discardPile={discardPile}
                        droppingCard={droppingCard}
                        isMobile={mobileView}
                        maxVisible={maxVisible}
                        spacing={cardSpacing}
                        yOffset={pileYOffset}
                        animationOverrides={animationOverrides}
                      />
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Current Values Display */}
            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Current Settings
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Flip:</span>
                  <span className="ml-2 font-mono text-gray-900">{flipSpeed.toFixed(2)}s</span>
                </div>
                <div>
                  <span className="text-gray-600">Discard:</span>
                  <span className="ml-2 font-mono text-gray-900">{discardSpeed.toFixed(2)}s</span>
                </div>
                <div>
                  <span className="text-gray-600">Entry:</span>
                  <span className="ml-2 font-mono text-gray-900">{entrySpeed.toFixed(2)}s</span>
                </div>
                <div>
                  <span className="text-gray-600">Rest:</span>
                  <span className="ml-2 font-mono text-gray-900">{(autoPlaySpeed / 1000).toFixed(1)}s</span>
                </div>
                <div>
                  <span className="text-gray-600">Initial:</span>
                  <span className="ml-2 font-mono text-gray-900">{initialPileSize}</span>
                </div>
                <div>
                  <span className="text-gray-600">Max Cards:</span>
                  <span className="ml-2 font-mono text-gray-900">{maxVisible}</span>
                </div>
                <div>
                  <span className="text-gray-600">Spacing:</span>
                  <span className="ml-2 font-mono text-gray-900">{cardSpacing}px</span>
                </div>
                <div>
                  <span className="text-gray-600">Y Offset:</span>
                  <span className="ml-2 font-mono text-gray-900">{pileYOffset}px</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
