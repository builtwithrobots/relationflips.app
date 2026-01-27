// File: app/rfadmin/deck-animation/page.tsx
// Created: 2025-01-15
// Version: 1.6.0
// Last Version: 1.5.0
// RelationFlips™ - Deck Animation Admin Page
// CHANGE: Add pile_max_skew and pile_max_rotation to DB - load from preset instead of hardcoding

'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCw,
  Smartphone,
  Monitor,
  Save,
  Upload,
  Plus,
  Trash2,
  Check,
  X,
  RefreshCw,
  Eye,
  EyeOff,
  Layers,
  Settings2,
  Download,
  Copy,
  Snowflake,
  Zap,
  Flame
} from 'lucide-react';
import { UniversalFlipCard, DiscardPile } from '@/components/universal-flip-card';
import { useCardAnimation } from '@/components/universal-flip-card/hooks';
import { foundationColors, getAllFoundations } from '@/components/universal-flip-card/config/foundations';
import type { VibeLevel, AnimationOverrides } from '@/components/universal-flip-card/types';
import { buildExportFromPreset } from '@/lib/animation-theme/export-builder';
import { downloadExport, copyExportToClipboard } from '@/lib/animation-theme/export-schema';

// Types
interface AnimationPreset {
  id: string;
  name: string;
  description: string | null;
  flip_duration: number;
  entry_duration: number;
  entry_distance: number;
  exit_duration: number;
  exit_distance: number;
  rest_duration: number;
  stagger_delay: number;
  pile_max_visible: number;
  pile_spacing: number;
  pile_y_offset: number;
  pile_max_skew: number;
  pile_max_rotation: number;
  easing_curve: number[];
  is_default: boolean;
  is_published: boolean;
  published_at: string | null;
}

// All available foundations
const ALL_FOUNDATIONS = getAllFoundations();

// Sample questions for each foundation (for preview purposes)
const FOUNDATION_QUESTIONS: Record<string, string> = {
  'Trust': "What helps you feel safe in our relationship?",
  'Safety': "When do you feel most protected?",
  'Boundaries': "What's a boundary you'd like us to respect more?",
  'Communication': "What's one thing that made you smile today?",
  'Respect': "How can I show you more appreciation?",
  'Intimacy': "When do you feel most connected to me?",
  'Playfulness': "What's the wildest adventure you'd want us to go on?",
  'Humor': "What's something that always makes you laugh?",
  'Vision': "Where do you see us in five years?",
  'Honesty': "What's something about me that still surprises you?",
  'Emotional Intelligence': "What emotions have you been feeling lately?",
  'Integrity': "What values matter most to you in our relationship?"
};

export default function DeckAnimationPage() {
  // Tab state
  const [activeTab, setActiveTab] = useState<'presets' | 'library'>('presets');

  // Data state
  const [presets, setPresets] = useState<AnimationPreset[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Edit state
  const [editingPreset, setEditingPreset] = useState<AnimationPreset | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  // Export state
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  // Import state
  const [showImportModal, setShowImportModal] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  // Delete confirmation state
  const [showDeleteModal, setShowDeleteModal] = useState<AnimationPreset | null>(null);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  // Preview state
  const [mobileView, setMobileView] = useState(false);
  const [currentVibe, setCurrentVibe] = useState<VibeLevel>('chill');
  const [animationOverrides, setAnimationOverrides] = useState<AnimationOverrides>({});
  const [selectedFoundations, setSelectedFoundations] = useState<Set<string>>(new Set(ALL_FOUNDATIONS));
  const [dbQuestions, setDbQuestions] = useState<Array<{
    id: string;
    question_text: string;
    foundation: string;
    vibe: VibeLevel;
  }>>([]);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);

  // Helper to convert foundation from db format (lowercase) to display format (Title Case)
  const toTitleCase = (str: string) => str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  // Fetch questions from database
  const fetchQuestions = useCallback(async () => {
    if (selectedFoundations.size === 0) return;

    setIsLoadingQuestions(true);
    try {
      // Fetch questions for all three vibes
      const vibes: VibeLevel[] = ['chill', 'bold', 'wild'];
      const allQuestions: Array<{
        id: string;
        question_text: string;
        foundation: string;
        vibe: VibeLevel;
      }> = [];

      for (const vibe of vibes) {
        const response = await fetch('/api/questions/standard', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            // Convert to lowercase for database query (db stores lowercase foundations)
            foundations: Array.from(selectedFoundations).map(f => f.toLowerCase()),
            vibe,
            participantCount: 2,
            count: 20 // Get enough questions per vibe
          })
        });

        if (response.ok) {
          const data = await response.json();
          if (data.questions) {
            allQuestions.push(...data.questions.map((q: any) => ({
              id: q.id,
              question_text: q.question_text,
              // Convert foundation back to Title Case for display
              foundation: toTitleCase(q.foundation),
              vibe: vibe as VibeLevel
            })));
          }
        }
      }

      setDbQuestions(allQuestions);
    } catch (error) {
      console.error('Failed to fetch questions:', error);
    } finally {
      setIsLoadingQuestions(false);
    }
  }, [selectedFoundations]);

  // Fetch questions when foundations change
  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  // Use database questions if available, otherwise fall back to generated ones
  const mockCards = useMemo(() => {
    // Filter dbQuestions by selected foundations
    const filteredDbQuestions = dbQuestions.filter(q =>
      selectedFoundations.has(q.foundation)
    );

    if (filteredDbQuestions.length > 0) {
      return filteredDbQuestions.map(q => ({
        id: q.id,
        question: q.question_text,
        foundation: q.foundation,
        vibe: q.vibe
      }));
    }

    // Fallback to generated questions - create one for each vibe
    const vibes: VibeLevel[] = ['chill', 'bold', 'wild'];
    return Array.from(selectedFoundations).flatMap((foundation) =>
      vibes.map((vibe) => ({
        id: `generated-${foundation}-${vibe}`,
        question: FOUNDATION_QUESTIONS[foundation] || "Sample question",
        foundation,
        vibe
      }))
    );
  }, [selectedFoundations, dbQuestions]);

  // Foundation selection handlers
  const toggleFoundation = useCallback((foundation: string) => {
    setSelectedFoundations(prev => {
      const next = new Set(prev);
      if (next.has(foundation)) {
        // Don't allow deselecting the last one
        if (next.size > 1) {
          next.delete(foundation);
        }
      } else {
        next.add(foundation);
      }
      return next;
    });
  }, []);

  const selectAllFoundations = useCallback(() => {
    setSelectedFoundations(new Set(ALL_FOUNDATIONS));
  }, []);

  const isAllSelected = selectedFoundations.size === ALL_FOUNDATIONS.length;

  // Form state for editing
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    flip_duration: 0.6,
    entry_duration: 0.5,
    entry_distance: 100,
    exit_duration: 0.4,
    exit_distance: -150,
    rest_duration: 1.5,
    stagger_delay: 0.03,
    pile_max_visible: 5,
    pile_spacing: 3,
    pile_y_offset: 2,
    pile_max_skew: 2.5,
    pile_max_rotation: 2.0,
    easing_curve: [0.16, 1, 0.3, 1],
  });

  // Card animation hook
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
    initialPileSize: 0,
    pileRandomness: {
      maxSkew: formData.pile_max_skew,
      maxRotation: formData.pile_max_rotation,
    }
  });

  // Fetch data
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const presetsRes = await fetch('/api/admin/animation-theme/presets');

      if (presetsRes.ok) {
        const data = await presetsRes.json();
        setPresets(data.presets || []);

        // Auto-select the default preset on load
        const defaultPreset = data.presets?.find((p: AnimationPreset) => p.is_default);
        if (defaultPreset && !editingPreset) {
          setFormData({
            name: defaultPreset.name,
            description: defaultPreset.description || '',
            flip_duration: Number(defaultPreset.flip_duration),
            entry_duration: Number(defaultPreset.entry_duration),
            entry_distance: defaultPreset.entry_distance,
            exit_duration: Number(defaultPreset.exit_duration),
            exit_distance: defaultPreset.exit_distance,
            rest_duration: Number(defaultPreset.rest_duration),
            stagger_delay: Number(defaultPreset.stagger_delay),
            pile_max_visible: defaultPreset.pile_max_visible,
            pile_spacing: defaultPreset.pile_spacing,
            pile_y_offset: defaultPreset.pile_y_offset,
            pile_max_skew: Number(defaultPreset.pile_max_skew) || 2.5,
            pile_max_rotation: Number(defaultPreset.pile_max_rotation) || 2.0,
            easing_curve: defaultPreset.easing_curve || [0.16, 1, 0.3, 1],
          });
          setEditingPreset(defaultPreset);
        }
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Update animation overrides when form changes
  useEffect(() => {
    setAnimationOverrides({
      flip: { duration: formData.flip_duration },
      exit: { duration: formData.exit_duration },
      entry: { duration: formData.entry_duration },
      pile: {
        randomness: {
          skewY: formData.pile_max_skew,
          rotation: formData.pile_max_rotation,
        }
      },
      rest: formData.rest_duration * 1000, // Convert to ms
    });
  }, [formData]);

  // Load preset into form
  const loadPresetIntoForm = (preset: AnimationPreset) => {
    setFormData({
      name: preset.name,
      description: preset.description || '',
      flip_duration: Number(preset.flip_duration),
      entry_duration: Number(preset.entry_duration),
      entry_distance: preset.entry_distance,
      exit_duration: Number(preset.exit_duration),
      exit_distance: preset.exit_distance,
      rest_duration: Number(preset.rest_duration),
      stagger_delay: Number(preset.stagger_delay),
      pile_max_visible: preset.pile_max_visible,
      pile_spacing: preset.pile_spacing,
      pile_y_offset: preset.pile_y_offset,
      pile_max_skew: Number(preset.pile_max_skew) || 2.5,
      pile_max_rotation: Number(preset.pile_max_rotation) || 2.0,
      easing_curve: preset.easing_curve || [0.16, 1, 0.3, 1],
    });
    setEditingPreset(preset);
    setIsCreating(false);
  };

  // Create new preset
  const startNewPreset = () => {
    setFormData({
      name: 'New Preset',
      description: '',
      flip_duration: 0.6,
      entry_duration: 0.5,
      entry_distance: 100,
      exit_duration: 0.4,
      exit_distance: -150,
      rest_duration: 1.5,
      stagger_delay: 0.03,
      pile_max_visible: 5,
      pile_spacing: 3,
      pile_y_offset: 2,
      pile_max_skew: 2.5,
      pile_max_rotation: 2.0,
      easing_curve: [0.16, 1, 0.3, 1],
    });
    setEditingPreset(null);
    setIsCreating(true);
  };

  // Save preset
  const handleSave = async () => {
    setIsSaving(true);
    try {
      const url = '/api/admin/animation-theme/presets';
      const method = isCreating ? 'POST' : 'PUT';

      // All form fields now exist in the database (pile_max_skew, pile_max_rotation added)
      const body = isCreating
        ? formData
        : { id: editingPreset?.id, ...formData };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        const data = await res.json();
        // Update local state with saved data from DB
        if (data.preset) {
          setEditingPreset(data.preset);
          // Refresh presets list
          await fetchData();
        }
        if (isCreating) {
          setIsCreating(false);
        }
      } else {
        const errorData = await res.json();
        console.error('Failed to save preset:', errorData.error);
      }
    } catch (error) {
      console.error('Failed to save preset:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Publish preset
  const handlePublish = async (presetId: string) => {
    setIsPublishing(true);
    try {
      const res = await fetch('/api/admin/animation-theme/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ presetId }),
      });

      if (res.ok) {
        await fetchData();
      }
    } catch (error) {
      console.error('Failed to publish preset:', error);
    } finally {
      setIsPublishing(false);
    }
  };

  // Delete preset
  const handleDelete = async (presetId: string) => {
    if (!confirm('Are you sure you want to delete this preset?')) return;

    try {
      const res = await fetch(`/api/admin/animation-theme/presets?id=${presetId}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        if (editingPreset?.id === presetId) {
          setEditingPreset(null);
          setIsCreating(false);
        }
        await fetchData();
      }
    } catch (error) {
      console.error('Failed to delete preset:', error);
    }
  };

  // Export current preset as comprehensive JSON
  const handleExportDownload = () => {
    if (!editingPreset) return;

    try {
      const exportData = buildExportFromPreset(editingPreset, {
        author: 'Admin',
        useCase: 'custom'
      });
      downloadExport(exportData);
      setExportMessage('Export downloaded!');
      setTimeout(() => setExportMessage(null), 3000);
    } catch (error) {
      console.error('Failed to export:', error);
      setExportMessage('Export failed');
      setTimeout(() => setExportMessage(null), 3000);
    }
  };

  // Copy export to clipboard
  const handleExportCopy = async () => {
    if (!editingPreset) return;

    try {
      const exportData = buildExportFromPreset(editingPreset, {
        author: 'Admin',
        useCase: 'custom'
      });
      await copyExportToClipboard(exportData);
      setExportMessage('Copied to clipboard!');
      setTimeout(() => setExportMessage(null), 3000);
    } catch (error) {
      console.error('Failed to copy export:', error);
      setExportMessage('Copy failed');
      setTimeout(() => setExportMessage(null), 3000);
    }
  };

  // Import from JSON file
  const handleImportFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);

        // Validate export structure
        if (!json.meta || !json.animation) {
          setImportError('Invalid export format: missing required fields');
          return;
        }

        // Create a new preset from the imported config
        const importedPreset: Partial<AnimationPreset> = {
          name: `${json.meta.name} (Imported)`,
          description: json.meta.description || '',
          flip_duration: json.animation.flip.duration,
          entry_duration: json.animation.entry.duration,
          entry_distance: json.animation.entry.distance,
          exit_duration: json.animation.exit.duration,
          exit_distance: json.animation.exit.distance,
          rest_duration: json.animation.rest,
          stagger_delay: json.animation.pile.stagger,
          pile_max_visible: json.animation.pile.maxVisible,
          pile_spacing: json.animation.pile.spacing,
          pile_y_offset: json.animation.pile.yOffset,
          pile_max_skew: json.animation.pile.randomness.maxSkew,
          pile_max_rotation: json.animation.pile.randomness.maxRotation,
          easing_curve: json.animation.entry.ease
        };

        // Load into form
        setFormData({
          name: importedPreset.name || '',
          description: importedPreset.description || '',
          flip_duration: importedPreset.flip_duration || 0.7,
          entry_duration: importedPreset.entry_duration || 1.4,
          entry_distance: importedPreset.entry_distance || -180,
          exit_duration: importedPreset.exit_duration || 0.6,
          exit_distance: importedPreset.exit_distance || 12,
          rest_duration: importedPreset.rest_duration || 2500,
          stagger_delay: importedPreset.stagger_delay || 0.02,
          pile_max_visible: importedPreset.pile_max_visible || 20,
          pile_spacing: importedPreset.pile_spacing || 3,
          pile_y_offset: importedPreset.pile_y_offset || 20,
          pile_max_skew: importedPreset.pile_max_skew || 2.5,
          pile_max_rotation: importedPreset.pile_max_rotation || 3,
          easing_curve: importedPreset.easing_curve || [0.16, 1, 0.3, 1]
        });

        setIsCreating(true);
        setEditingPreset(null);
        setShowImportModal(false);
        setImportError(null);
      } catch (error) {
        console.error('Import failed:', error);
        setImportError('Failed to parse JSON file');
      }
    };

    reader.readAsText(file);
  };

  // Duplicate a preset
  const handleDuplicatePreset = async (preset: AnimationPreset) => {
    try {
      const res = await fetch('/api/admin/animation-theme/presets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${preset.name} (Copy)`,
          description: preset.description,
          flip_duration: preset.flip_duration,
          entry_duration: preset.entry_duration,
          entry_distance: preset.entry_distance,
          exit_duration: preset.exit_duration,
          exit_distance: preset.exit_distance,
          rest_duration: preset.rest_duration,
          stagger_delay: preset.stagger_delay,
          pile_max_visible: preset.pile_max_visible,
          pile_spacing: preset.pile_spacing,
          pile_y_offset: preset.pile_y_offset,
          pile_max_skew: preset.pile_max_skew,
          pile_max_rotation: preset.pile_max_rotation,
          easing_curve: preset.easing_curve,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setPresets(prev => [...prev, data.preset]);
        setExportMessage('Preset duplicated!');
        setTimeout(() => setExportMessage(null), 2000);
      }
    } catch (error) {
      console.error('Failed to duplicate preset:', error);
      setExportMessage('Duplicate failed');
      setTimeout(() => setExportMessage(null), 2000);
    }
  };

  // Delete preset from library view
  const handleDeletePresetFromLibrary = async () => {
    if (!showDeleteModal) return;

    try {
      const res = await fetch(`/api/admin/animation-theme/presets?id=${showDeleteModal.id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setPresets(prev => prev.filter(p => p.id !== showDeleteModal.id));
        setShowDeleteModal(null);
        setDeleteConfirmText('');
      }
    } catch (error) {
      console.error('Failed to delete preset:', error);
    }
  };

  // Export preset from library
  const handleExportPreset = (preset: AnimationPreset) => {
    try {
      const exportData = buildExportFromPreset(preset, {
        author: 'Admin',
        useCase: 'custom'
      });
      downloadExport(exportData);
      setExportMessage('Export downloaded!');
      setTimeout(() => setExportMessage(null), 2000);
    } catch (error) {
      console.error('Failed to export:', error);
      setExportMessage('Export failed');
      setTimeout(() => setExportMessage(null), 2000);
    }
  };

  // Load preset into editor from library
  const handleEditFromLibrary = (preset: AnimationPreset) => {
    setEditingPreset(preset);
    loadPresetIntoForm(preset);
    setActiveTab('presets');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="w-8 h-8 animate-spin text-coral-500" />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Deck Animation</h1>
        <p className="mt-2 text-sm text-gray-600">
          Configure animation presets and manage component animation settings
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('presets')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'presets'
                ? 'border-coral-500 text-coral-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Settings2 className="w-4 h-4 inline mr-2" />
            Presets
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'library'
                ? 'border-coral-500 text-coral-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Layers className="w-4 h-4 inline mr-2" />
            Library
          </button>
        </nav>
      </div>

      {/* Presets Tab */}
      {activeTab === 'presets' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Presets List & Editor */}
          <div className="xl:col-span-1 space-y-6">
            {/* Preset List */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Presets</h2>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowImportModal(true)}
                    className="p-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
                    title="Import JSON"
                  >
                    <Upload className="w-4 h-4" />
                  </button>
                  <button
                    onClick={startNewPreset}
                    className="p-2 bg-coral-500 text-white rounded-lg hover:bg-coral-600"
                    title="New Preset"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {presets.map((preset) => (
                  <div
                    key={preset.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      editingPreset?.id === preset.id
                        ? 'border-coral-500 bg-coral-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => loadPresetIntoForm(preset)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-medium text-gray-900">{preset.name}</span>
                        {preset.is_default && (
                          <span className="ml-2 px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const exportData = buildExportFromPreset(preset, {
                              author: 'Admin',
                              useCase: 'custom'
                            });
                            downloadExport(exportData);
                          }}
                          className="p-1.5 text-gray-400 hover:text-teal-600 rounded"
                          title="Export JSON"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        {!preset.is_default && (
                          <>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePublish(preset.id);
                              }}
                              disabled={isPublishing}
                              className="p-1.5 text-gray-400 hover:text-green-600 rounded"
                              title="Publish"
                            >
                              <Upload className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(preset.id);
                              }}
                              className="p-1.5 text-gray-400 hover:text-red-600 rounded"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    {preset.description && (
                      <p className="text-xs text-gray-500 mt-1">{preset.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Editor */}
            {(editingPreset || isCreating) && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  {isCreating ? 'New Preset' : 'Edit Preset'}
                </h2>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-coral-500 focus:border-coral-500"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <input
                      type="text"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-coral-500 focus:border-coral-500"
                    />
                  </div>

                  {/* Timing Controls */}
                  <div className="border-t pt-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Timing</h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Flip Duration: {formData.flip_duration.toFixed(2)}s
                        </label>
                        <input
                          type="range"
                          min="0.2"
                          max="1.5"
                          step="0.05"
                          value={formData.flip_duration}
                          onChange={(e) =>
                            setFormData({ ...formData, flip_duration: Number(e.target.value) })
                          }
                          className="w-full"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                          <span>Faster</span>
                          <span>Slower</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Entry Duration: {formData.entry_duration.toFixed(2)}s
                        </label>
                        <input
                          type="range"
                          min="0.2"
                          max="1.5"
                          step="0.05"
                          value={formData.entry_duration}
                          onChange={(e) =>
                            setFormData({ ...formData, entry_duration: Number(e.target.value) })
                          }
                          className="w-full"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                          <span>Faster</span>
                          <span>Slower</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Exit Duration: {formData.exit_duration.toFixed(2)}s
                        </label>
                        <input
                          type="range"
                          min="0.2"
                          max="1.2"
                          step="0.05"
                          value={formData.exit_duration}
                          onChange={(e) =>
                            setFormData({ ...formData, exit_duration: Number(e.target.value) })
                          }
                          className="w-full"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                          <span>Faster</span>
                          <span>Slower</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Rest Duration: {formData.rest_duration.toFixed(1)}s
                        </label>
                        <input
                          type="range"
                          min="0.5"
                          max="5"
                          step="0.25"
                          value={formData.rest_duration}
                          onChange={(e) =>
                            setFormData({ ...formData, rest_duration: Number(e.target.value) })
                          }
                          className="w-full"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                          <span>Shorter</span>
                          <span>Longer</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pile Controls */}
                  <div className="border-t pt-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Pile Settings</h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Max Visible: {formData.pile_max_visible}
                        </label>
                        <input
                          type="range"
                          min="1"
                          max="20"
                          step="1"
                          value={formData.pile_max_visible}
                          onChange={(e) =>
                            setFormData({ ...formData, pile_max_visible: Number(e.target.value) })
                          }
                          className="w-full"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                          <span>Fewer cards</span>
                          <span>More cards</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Spacing: {formData.pile_spacing}px
                        </label>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          step="1"
                          value={formData.pile_spacing}
                          onChange={(e) =>
                            setFormData({ ...formData, pile_spacing: Number(e.target.value) })
                          }
                          className="w-full"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                          <span>Tight stack</span>
                          <span>Spread out</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Y Offset: {formData.pile_y_offset}px
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="50"
                          step="2"
                          value={formData.pile_y_offset}
                          onChange={(e) =>
                            setFormData({ ...formData, pile_y_offset: Number(e.target.value) })
                          }
                          className="w-full"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                          <span>Top aligned</span>
                          <span>Lower</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Randomness Controls */}
                  <div className="border-t pt-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Card Randomness</h3>
                    <p className="text-[10px] text-gray-500 mb-3">Controls the "thrown card" look in the pile</p>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Max Skew: {formData.pile_max_skew.toFixed(1)}°
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="8"
                          step="0.5"
                          value={formData.pile_max_skew}
                          onChange={(e) =>
                            setFormData({ ...formData, pile_max_skew: Number(e.target.value) })
                          }
                          className="w-full"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                          <span>No tilt</span>
                          <span>More tilted</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Max Rotation: {formData.pile_max_rotation.toFixed(1)}°
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="8"
                          step="0.5"
                          value={formData.pile_max_rotation}
                          onChange={(e) =>
                            setFormData({ ...formData, pile_max_rotation: Number(e.target.value) })
                          }
                          className="w-full"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                          <span>Aligned</span>
                          <span>More twisted</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Save Button */}
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-coral-500 text-white rounded-lg hover:bg-coral-600 disabled:opacity-50"
                  >
                    {isSaving ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    {isSaving ? 'Saving...' : 'Save Preset'}
                  </button>

                  {/* Export Buttons */}
                  {!isCreating && editingPreset && (
                    <div className="space-y-2 pt-4 border-t">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Export Configuration</p>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={handleExportDownload}
                          className="flex items-center justify-center gap-2 px-4 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </button>
                        <button
                          onClick={handleExportCopy}
                          className="flex items-center justify-center gap-2 px-4 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                          Copy
                        </button>
                      </div>
                      {exportMessage && (
                        <div className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
                          <Check className="w-4 h-4" />
                          {exportMessage}
                        </div>
                      )}
                      <p className="text-xs text-gray-500 mt-2">
                        Export includes animation timing, styling, foundation colors, and all visual properties for quick rebuilds.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Preview Controls */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Preview Controls</h2>

              <div className="space-y-3">
                <button
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-coral-500 text-white rounded-lg hover:bg-coral-600"
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="w-5 h-5" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      Play
                    </>
                  )}
                </button>

                <button
                  onClick={handleFlip}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                >
                  <RotateCw className="w-5 h-5" />
                  Flip
                </button>

                <button
                  onClick={() => setMobileView(!mobileView)}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg ${
                    mobileView
                      ? 'bg-coral-100 text-coral-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {mobileView ? (
                    <>
                      <Smartphone className="w-5 h-5" />
                      Mobile View
                    </>
                  ) : (
                    <>
                      <Monitor className="w-5 h-5" />
                      Desktop View
                    </>
                  )}
                </button>
              </div>

              {/* Vibe Selector */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Vibe Filter</h3>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setCurrentVibe('chill')}
                    className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      currentVibe === 'chill'
                        ? 'bg-blue-100 text-blue-700 ring-2 ring-blue-500'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Snowflake className="w-4 h-4" />
                    Chill
                  </button>
                  <button
                    onClick={() => setCurrentVibe('bold')}
                    className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      currentVibe === 'bold'
                        ? 'bg-yellow-100 text-yellow-700 ring-2 ring-yellow-500'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Zap className="w-4 h-4" />
                    Bold
                  </button>
                  <button
                    onClick={() => setCurrentVibe('wild')}
                    className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      currentVibe === 'wild'
                        ? 'bg-red-100 text-red-700 ring-2 ring-red-500'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Flame className="w-4 h-4" />
                    Wild
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Showing <span className="font-medium text-gray-700">{currentVibe}</span> vibe questions
                </p>
              </div>

              {/* Foundation Selector */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-700">Foundations</h3>
                  <button
                    onClick={selectAllFoundations}
                    disabled={isAllSelected}
                    className={`text-xs px-2 py-1 rounded ${
                      isAllSelected
                        ? 'text-gray-400 cursor-not-allowed'
                        : 'text-coral-600 hover:bg-coral-50'
                    }`}
                  >
                    Select All
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {ALL_FOUNDATIONS.map((foundation) => {
                    const isSelected = selectedFoundations.has(foundation);
                    const color = foundationColors[foundation];
                    return (
                      <button
                        key={foundation}
                        onClick={() => toggleFoundation(foundation)}
                        className={`flex items-center gap-2 px-2 py-1.5 rounded text-left text-xs transition-all ${
                          isSelected
                            ? 'bg-gray-100 ring-1 ring-gray-300'
                            : 'bg-gray-50 opacity-50 hover:opacity-75'
                        }`}
                      >
                        <div
                          className="w-3 h-3 rounded-sm flex-shrink-0"
                          style={{ backgroundColor: color }}
                        />
                        <span className="truncate text-gray-700">
                          {foundation}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {selectedFoundations.size} of {ALL_FOUNDATIONS.length} selected
                  {isLoadingQuestions ? (
                    <span className="ml-2 text-coral-500">• Loading questions...</span>
                  ) : dbQuestions.length > 0 ? (
                    <span className="ml-2 text-green-600">• {mockCards.length} questions</span>
                  ) : null}
                </p>
              </div>
            </div>
          </div>

          {/* Preview Area */}
          <div className="xl:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Live Preview</h2>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor:
                        foundationColors[currentCard?.foundation || 'Communication'],
                    }}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {currentCard?.foundation}
                  </span>
                </div>
              </div>

              <div className="w-full flex justify-center py-8">
                <div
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
                        questionId={currentCard.id}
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
                        maxVisible={formData.pile_max_visible}
                        spacing={formData.pile_spacing}
                        yOffset={formData.pile_y_offset}
                        animationOverrides={animationOverrides}
                      />
                    </>
                  )}
                </div>
              </div>

              {/* Current Settings */}
              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Current Preview Settings
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Flip:</span>
                    <span className="ml-2 font-mono">{formData.flip_duration.toFixed(2)}s</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Entry:</span>
                    <span className="ml-2 font-mono">{formData.entry_duration.toFixed(2)}s</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Exit:</span>
                    <span className="ml-2 font-mono">{formData.exit_duration.toFixed(2)}s</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Rest:</span>
                    <span className="ml-2 font-mono">{formData.rest_duration.toFixed(1)}s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preset Library Tab */}
      {activeTab === 'library' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Preset Library</h2>
            <p className="text-sm text-gray-500">
              {presets.length} preset{presets.length !== 1 ? 's' : ''} saved
            </p>
          </div>

          {/* Preset Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {presets.map((preset) => (
              <div
                key={preset.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow"
              >
                {/* Header */}
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-lg text-gray-900 flex-1 pr-2">
                      {preset.name}
                    </h3>
                    <div className="flex items-center gap-1">
                      {preset.is_default && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                          Default
                        </span>
                      )}
                      {preset.is_published && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                          Published
                        </span>
                      )}
                    </div>
                  </div>
                  {preset.description && (
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {preset.description}
                    </p>
                  )}
                </div>

                {/* Animation Settings Preview */}
                <div className="p-4 bg-gray-50">
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-gray-500">Flip:</span>
                      <span className="ml-1 font-medium text-gray-900">
                        {preset.flip_duration}s
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Entry:</span>
                      <span className="ml-1 font-medium text-gray-900">
                        {preset.entry_duration}s
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Exit:</span>
                      <span className="ml-1 font-medium text-gray-900">
                        {preset.exit_duration}s
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Rest:</span>
                      <span className="ml-1 font-medium text-gray-900">
                        {preset.rest_duration}s
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Pile:</span>
                      <span className="ml-1 font-medium text-gray-900">
                        {preset.pile_max_visible} cards
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Spacing:</span>
                      <span className="ml-1 font-medium text-gray-900">
                        {preset.pile_spacing}px
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
                  <button
                    onClick={() => handleEditFromLibrary(preset)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-coral-500 text-white text-sm font-medium rounded-lg hover:bg-coral-600 transition-colors"
                    title="Edit preset"
                  >
                    <Settings2 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDuplicatePreset(preset)}
                    className="px-3 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors"
                    title="Duplicate preset"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleExportPreset(preset)}
                    className="px-3 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors"
                    title="Export preset"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  {!preset.is_default && (
                    <button
                      onClick={() => setShowDeleteModal(preset)}
                      className="px-3 py-2 border border-gray-300 text-red-600 text-sm rounded-lg hover:bg-red-50 transition-colors"
                      title="Delete preset"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {presets.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No presets found. Create one in the Presets tab.</p>
            </div>
          )}
        </div>
      )}

      {/* Delete Preset Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 m-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Delete Preset</h2>
              <button
                onClick={() => {
                  setShowDeleteModal(null);
                  setDeleteConfirmText('');
                }}
                className="p-2 text-gray-400 hover:text-gray-600 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800">
                  You are about to delete <strong>{showDeleteModal.name}</strong>.
                  This action cannot be undone.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type <span className="font-mono text-red-600">DELETE</span> to confirm
                </label>
                <input
                  type="text"
                  placeholder="Type DELETE to confirm"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 font-mono text-sm"
                />
              </div>

              <button
                onClick={handleDeletePresetFromLibrary}
                disabled={deleteConfirmText !== 'DELETE'}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Trash2 className="w-4 h-4" />
                Delete Preset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
