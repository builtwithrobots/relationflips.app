// File: app/admin/decktesting/page.tsx
// Created: 2024-12-05
// Version: 2.2.1
// Last Version: 2.2.0
// RelationFlips™ - Card Animation Testing Environment
// CHANGE: Added navigation buttons (Return to Dashboard, Return to Home) below preview

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { UniversalFlipCard, DiscardPile } from '@/components/universal-flip-card';
import { useCardAnimation } from '@/components/universal-flip-card/hooks';
import { ANIMATION_CONFIG } from '@/components/universal-flip-card/config';
import { foundationColors, getAllFoundations } from '@/components/universal-flip-card/config/foundations';
import type { VibeLevel, AnimationOverrides } from '@/components/universal-flip-card/types';
import { Play, Pause, RotateCw, Smartphone, Monitor, ChevronDown, RefreshCw, Home, LayoutDashboard } from 'lucide-react';

const mockCards = [
  // Chill vibe - 4 foundations
  { id: '1', question: "Lorem ipsum dolor sit amet?", foundation: "Communication", vibe: 'chill' as VibeLevel },
  { id: '2', question: "Consectetur adipiscing elit?", foundation: "Intimacy", vibe: 'chill' as VibeLevel },
  { id: '3', question: "Sed do eiusmod tempor?", foundation: "Trust", vibe: 'chill' as VibeLevel },
  { id: '4', question: "Incididunt ut labore?", foundation: "Safety", vibe: 'chill' as VibeLevel },
  
  // Bold vibe - 4 foundations
  { id: '5', question: "Et dolore magna aliqua?", foundation: "Honesty", vibe: 'bold' as VibeLevel },
  { id: '6', question: "Ut enim ad minim veniam?", foundation: "Boundaries", vibe: 'bold' as VibeLevel },
  { id: '7', question: "Quis nostrud exercitation?", foundation: "Respect", vibe: 'bold' as VibeLevel },
  { id: '8', question: "Ullamco laboris nisi?", foundation: "Integrity", vibe: 'bold' as VibeLevel },
  
  // Wild vibe - 4 foundations
  { id: '9', question: "Ut aliquip ex ea commodo?", foundation: "Playfulness", vibe: 'wild' as VibeLevel },
  { id: '10', question: "Duis aute irure dolor?", foundation: "Humor", vibe: 'wild' as VibeLevel },
  { id: '11', question: "Reprehenderit in voluptate?", foundation: "Vision", vibe: 'wild' as VibeLevel },
  { id: '12', question: "Velit esse cillum dolore?", foundation: "Emotional Intelligence", vibe: 'wild' as VibeLevel }
];

const VIBE_STYLES = {
  chill: { bg: 'bg-teal', label: 'Chill', description: 'Light & easy' },
  bold: { bg: 'bg-coral', label: 'Bold', description: 'Getting real' },
  wild: { bg: 'bg-pink-600', label: 'Wild', description: 'Deep dive' }
};

export default function DeckTestingPage() {
  // Load brand defaults from ANIMATION_CONFIG (single source of truth)
  const [flipSpeed, setFlipSpeed] = useState(ANIMATION_CONFIG.flip.duration);
  const [discardSpeed, setDiscardSpeed] = useState(ANIMATION_CONFIG.exit.duration);
  const [entrySpeed, setEntrySpeed] = useState(ANIMATION_CONFIG.entry.duration);
  const [autoPlaySpeed, setAutoPlaySpeed] = useState(ANIMATION_CONFIG.rest);

  const [maxVisible, setMaxVisible] = useState(ANIMATION_CONFIG.discardPile.maxVisible);
  const [cardSpacing, setCardSpacing] = useState(ANIMATION_CONFIG.discardPile.spacing);
  const [pileYOffset, setPileYOffset] = useState(ANIMATION_CONFIG.discardPile.yOffset);
  const [initialPileSize, setInitialPileSize] = useState(ANIMATION_CONFIG.discardPile.initialSize);
  
  const [showRefresh, setShowRefresh] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  
  const [mobileView, setMobileView] = useState(false);
  const [currentVibe, setCurrentVibe] = useState<VibeLevel>('chill');
  
  const [pileOpen, setPileOpen] = useState(true);
  const [foundationsOpen, setFoundationsOpen] = useState(false);
  const [vibesOpen, setVibesOpen] = useState(false);
  
  const [animationOverrides, setAnimationOverrides] = useState<AnimationOverrides>({});

  const allFoundations = getAllFoundations();

  const {
    currentCard,
    discardPile,
    droppingCard,
    droppingCardOffset,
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

  useEffect(() => {
    setAnimationOverrides({
      flip: { duration: flipSpeed },
      exit: { duration: discardSpeed },
      entry: { duration: entrySpeed },
      rest: autoPlaySpeed
    });
  }, [flipSpeed, discardSpeed, entrySpeed, autoPlaySpeed]);

  const triggerRefresh = () => {
    setShowRefresh(true);
    setRefreshKey(prev => prev + 1);
    setTimeout(() => setShowRefresh(false), 1000);
  };

  useEffect(() => {
    triggerRefresh();
  }, [initialPileSize, maxVisible, cardSpacing, pileYOffset]);

  const handleReset = () => {
    // Reset to brand defaults from ANIMATION_CONFIG
    setFlipSpeed(ANIMATION_CONFIG.flip.duration);
    setDiscardSpeed(ANIMATION_CONFIG.exit.duration);
    setEntrySpeed(ANIMATION_CONFIG.entry.duration);
    setAutoPlaySpeed(ANIMATION_CONFIG.rest);
    setMaxVisible(ANIMATION_CONFIG.discardPile.maxVisible);
    setCardSpacing(ANIMATION_CONFIG.discardPile.spacing);
    setPileYOffset(ANIMATION_CONFIG.discardPile.yOffset);
    setInitialPileSize(ANIMATION_CONFIG.discardPile.initialSize);
    triggerRefresh();
  };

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
        <div className="xl:col-span-1 space-y-6 max-h-screen overflow-y-auto pb-8">
          
          {/* Vibe Selector */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <button
              onClick={() => setVibesOpen(!vibesOpen)}
              className="w-full flex items-center justify-between mb-4"
            >
              <h2 className="text-xl font-bold text-gray-900">Vibe Styles</h2>
              <ChevronDown className={`w-5 h-5 transition-transform ${vibesOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {vibesOpen && (
              <div className="space-y-3">
                {(Object.keys(VIBE_STYLES) as VibeLevel[]).map((vibe) => (
                  <button
                    key={vibe}
                    onClick={() => setCurrentVibe(vibe)}
                    className={`w-full p-4 rounded-lg transition-all ${
                      currentVibe === vibe
                        ? `${VIBE_STYLES[vibe].bg} text-white shadow-lg scale-105`
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="text-left">
                      <div className="font-bold text-lg capitalize">{VIBE_STYLES[vibe].label}</div>
                      <div className={`text-sm ${currentVibe === vibe ? 'text-white/80' : 'text-gray-500'}`}>
                        {VIBE_STYLES[vibe].description}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Foundation Colors Reference */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <button
              onClick={() => setFoundationsOpen(!foundationsOpen)}
              className="w-full flex items-center justify-between mb-4"
            >
              <h2 className="text-xl font-bold text-gray-900">12 Foundations</h2>
              <ChevronDown className={`w-5 h-5 transition-transform ${foundationsOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {foundationsOpen && (
              <div className="grid grid-cols-2 gap-3">
                {allFoundations.map((foundation) => (
                  <div
                    key={foundation}
                    className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all cursor-pointer"
                    style={{ backgroundColor: foundationColors[foundation] }}
                  >
                    <div className="p-3 min-h-[80px] flex flex-col justify-between">
                      <div className="text-white font-bold text-sm leading-tight">
                        {foundation}
                      </div>
                      <div className="text-white/60 text-xs font-mono">
                        {foundationColors[foundation]}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Animation Speeds */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Animation Speeds</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Flip Speed: {flipSpeed.toFixed(2)}s
                </label>
                <input
                  type="range" min="0.3" max="1.5" step="0.1"
                  value={flipSpeed}
                  onChange={(e) => setFlipSpeed(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Discard Speed: {discardSpeed.toFixed(2)}s
                </label>
                <input
                  type="range" min="0.3" max="1.2" step="0.1"
                  value={discardSpeed}
                  onChange={(e) => setDiscardSpeed(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Entry Speed: {entrySpeed.toFixed(2)}s
                </label>
                <input
                  type="range" min="0.5" max="2.5" step="0.1"
                  value={entrySpeed}
                  onChange={(e) => setEntrySpeed(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Auto-Play Rest: {(autoPlaySpeed / 1000).toFixed(1)}s
                </label>
                <input
                  type="range" min="1000" max="5000" step="500"
                  value={autoPlaySpeed}
                  onChange={(e) => setAutoPlaySpeed(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Discard Pile */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <button
              onClick={() => setPileOpen(!pileOpen)}
              className="w-full flex items-center justify-between mb-4"
            >
              <h2 className="text-xl font-bold text-gray-900">Discard Pile</h2>
              <ChevronDown className={`w-5 h-5 transition-transform ${pileOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {pileOpen && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Initial Pile Cards: {initialPileSize}
                  </label>
                  <input
                    type="range" min="0" max="12" step="1"
                    value={initialPileSize}
                    onChange={(e) => setInitialPileSize(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Visible: {maxVisible}
                  </label>
                  <input
                    type="range" min="1" max="20" step="1"
                    value={maxVisible}
                    onChange={(e) => setMaxVisible(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Spacing: {cardSpacing}px
                  </label>
                  <input
                    type="range" min="1" max="10" step="1"
                    value={cardSpacing}
                    onChange={(e) => setCardSpacing(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Y Offset: {pileYOffset}px
                  </label>
                  <input
                    type="range" min="0" max="100" step="5"
                    value={pileYOffset}
                    onChange={(e) => setPileYOffset(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Controls</h2>
            
            <div className="space-y-3">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-coral text-white rounded-lg hover:bg-coral/90"
              >
                {isAutoPlaying ? <><Pause className="w-5 h-5" />Pause</> : <><Play className="w-5 h-5" />Play</>}
              </button>

              <button
                onClick={handleNextCard}
                className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
              >
                Next Card
              </button>

              <button
                onClick={handleFlip}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-400"
              >
                <RotateCw className="w-5 h-5" />Flip
              </button>

              <button
                onClick={() => setMobileView(!mobileView)}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg ${
                  mobileView ? 'bg-coral text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                {mobileView ? <Smartphone className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
                {mobileView ? 'Mobile' : 'Desktop'}
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Actions</h2>
            
            <div className="space-y-3">
              <button
                onClick={handleReset}
                className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              >
                Reset to Defaults
              </button>

              <button
                onClick={handleExport}
                className="w-full px-4 py-3 bg-teal text-white rounded-lg hover:bg-teal/90"
              >
                Download Settings
              </button>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Preview</h2>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: foundationColors[currentCard?.foundation || 'Communication'] }}></div>
                <span className="text-sm font-medium text-gray-700">{currentCard?.foundation}</span>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-sm text-gray-600 capitalize">{currentCard?.vibe}</span>
              </div>
            </div>

            <div className="w-full flex justify-center py-8">
              <div 
                key={`preview-${refreshKey}`}
                className={`relative ${mobileView ? 'w-[320px] h-[448px]' : 'w-[480px] h-[672px]'}`}
              >
                {currentCard && (
                  <>
                    <UniversalFlipCard
                      question={currentCard.question}
                      foundation={currentCard.foundation}
                      vibe={currentCard.vibe}
                      isMobile={mobileView}
                      cardRotation={cardRotation}
                      animationState={animationState}
                      animationOverrides={animationOverrides}
                      onFlip={handleFlip}
                    />
                    <DiscardPile
                      discardPile={discardPile}
                      droppingCard={droppingCard}
                      droppingCardOffset={droppingCardOffset}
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

            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Current Settings</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-gray-600">Flip:</span> <span className="ml-2 font-mono">{flipSpeed.toFixed(2)}s</span></div>
                <div><span className="text-gray-600">Discard:</span> <span className="ml-2 font-mono">{discardSpeed.toFixed(2)}s</span></div>
                <div><span className="text-gray-600">Entry:</span> <span className="ml-2 font-mono">{entrySpeed.toFixed(2)}s</span></div>
                <div><span className="text-gray-600">Rest:</span> <span className="ml-2 font-mono">{(autoPlaySpeed / 1000).toFixed(1)}s</span></div>
                <div><span className="text-gray-600">Initial:</span> <span className="ml-2 font-mono">{initialPileSize}</span></div>
                <div><span className="text-gray-600">Max:</span> <span className="ml-2 font-mono">{maxVisible}</span></div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="mt-6 flex gap-3">
              <Link 
                href="/admin/dashboard"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                <LayoutDashboard className="w-5 h-5" />
                Return to Dashboard
              </Link>
              <Link 
                href="/"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-teal text-white rounded-lg hover:bg-teal/90 transition-colors"
              >
                <Home className="w-5 h-5" />
                Return to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
