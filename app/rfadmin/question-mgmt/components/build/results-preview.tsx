// File: app/rfadmin/question-mgmt/components/build/results-preview.tsx
// Created: 2025-11-20
// Version: 2.5.2
// Last Version: 2.5.1
// RelationFlips™ - AI Generation Results Preview - Centered Layout & Lucide Icons
// CHANGES: Version bump for custom descriptions support (parameters already contain descriptions from parameter-selector)

'use client';

import { useState, useEffect } from 'react';
import { Loader2, CheckCircle, RefreshCw, Download, Pencil, X, AlertCircle, Target, Lightbulb, Sparkles, Brain, Palette, MessageCircle, BookOpen, Zap, Moon, FlaskConical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedBackground } from '@/components/backgrounds/AnimatedBackground';

interface ResultsPreviewProps {
  parameters: {
    foundation: string;
    vibe: 'chill' | 'bold' | 'wild';
    life_stage: string;
    target_audience: string;
    player_number: string;
    count: number;
    custom_foundation_description?: string;
    custom_life_stage_description?: string;
    custom_target_audience_description?: string;
  };
  systemPrompt: string;
  onComplete: (result: any) => void;
  onReset: () => void;
}

interface GeneratedQuestion {
  question_text: string;
  template_if_directed: string | null;
  directed: string | null;
  player_number: string;
  foundation: string;
  vibe: string;
  character_count: number;
  why_it_matters: string;
  book_recommendation: string;
  amazon_link: string;
  created: string;
  target_audience: string;
  life_stage: string;
}

interface ColumnWidths {
  [key: string]: number;
}

// 12 Foundation options with colors
const FOUNDATIONS = [
  { value: 'trust', label: 'Trust', color: '#10b981' },
  { value: 'communication', label: 'Communication', color: '#ff6f61' },
  { value: 'intimacy', label: 'Intimacy', color: '#ec4899' },
  { value: 'safety', label: 'Safety', color: '#8b5cf6' },
  { value: 'boundaries', label: 'Boundaries', color: '#f59e0b' },
  { value: 'respect', label: 'Respect', color: '#3b82f6' },
  { value: 'playfulness', label: 'Playfulness', color: '#f97316' },
  { value: 'vision', label: 'Vision', color: '#06b6d4' },
  { value: 'honesty', label: 'Honesty', color: '#84cc16' },
  { value: 'humor', label: 'Humor', color: '#eab308' },
  { value: 'emotional_intelligence', label: 'Emotional Intelligence', color: '#a855f7' },
  { value: 'integrity', label: 'Integrity', color: '#14b8a6' }
];

const VIBE_OPTIONS = [
  { value: 'chill', label: 'Chill' },
  { value: 'bold', label: 'Bold' },
  { value: 'wild', label: 'Wild' }
];

export function ResultsPreview({ parameters, systemPrompt, onComplete, onReset }: ResultsPreviewProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAccepting, setIsAccepting] = useState(false);
  const [questions, setQuestions] = useState<GeneratedQuestion[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [generationId, setGenerationId] = useState<string>('');
  const [metadata, setMetadata] = useState<any>(null);
  const [error, setError] = useState<string>('');
  
  // Edit Modal State
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editFormData, setEditFormData] = useState<GeneratedQuestion | null>(null);
  
  // Column resizing state
  const [columnWidths, setColumnWidths] = useState<ColumnWidths>({
    checkbox: 50,
    edit: 60,
    question_text: 200,
    template: 200,
    why_it_matters: 250,
    book_recommendation: 180,
    amazon_link: 120,
    directed: 80,
    player_number: 90,
    foundation: 110,
    vibe: 70,
    character_count: 60,
    target_audience: 90,
    life_stage: 100
  });

  const [resizingColumn, setResizingColumn] = useState<string | null>(null);
  const [startX, setStartX] = useState(0);
  const [startWidth, setStartWidth] = useState(0);

  useEffect(() => {
    generateQuestions();
  }, []);

  // Handle column resize
  const handleMouseDown = (e: React.MouseEvent, columnKey: string) => {
    e.preventDefault();
    setResizingColumn(columnKey);
    setStartX(e.clientX);
    setStartWidth(columnWidths[columnKey]);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!resizingColumn) return;
      
      const diff = e.clientX - startX;
      const newWidth = Math.max(50, startWidth + diff);
      
      setColumnWidths(prev => ({
        ...prev,
        [resizingColumn]: newWidth
      }));
    };

    const handleMouseUp = () => {
      setResizingColumn(null);
    };

    if (resizingColumn) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [resizingColumn, startX, startWidth]);

  const generateQuestions = async () => {
    setIsGenerating(true);
    setError('');

    try {
      // NOTE: parameters object already contains custom_foundation_description,
      // custom_life_stage_description, and custom_target_audience_description
      // if they were set in parameter-selector. No additional handling needed.
      const response = await fetch('/api/admin/questions/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...parameters,
          custom_system_prompt: systemPrompt
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Generation failed');
      }

      const data = await response.json();
      setQuestions(data.questions);
      setGenerationId(data.generation_id);
      setMetadata(data.metadata);
      
      // Select all by default
      setSelectedIds(new Set(data.questions.map((_: any, i: number) => i)));
      
      onComplete(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleQuestion = (index: number) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedIds(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === questions.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(questions.map((_, i) => i)));
    }
  };

  const acceptSelected = async () => {
    if (selectedIds.size === 0) {
      alert('Please select at least one question to accept');
      return;
    }

    setIsAccepting(true);

    try {
      const selectedQuestions = questions.filter((_, i) => selectedIds.has(i));

      const response = await fetch('/api/admin/questions/accept-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questions: selectedQuestions,
          generation_log_id: generationId
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to accept questions');
      }

      alert(`Successfully accepted ${selectedIds.size} questions!`);
      onReset();
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setIsAccepting(false);
    }
  };

  // ============================================================================
  // EDIT MODAL FUNCTIONS
  // ============================================================================
  
  const openEditModal = (index: number) => {
    setEditingIndex(index);
    setEditFormData({ ...questions[index] });
  };

  const closeEditModal = () => {
    setEditingIndex(null);
    setEditFormData(null);
  };

  const handleEditChange = (field: keyof GeneratedQuestion, value: string) => {
    if (!editFormData) return;
    
    const updatedData = { ...editFormData, [field]: value };
    
    // Update character count if question text changes
    if (field === 'question_text') {
      updatedData.character_count = value.length;
    }
    
    setEditFormData(updatedData);
  };

  const saveEdit = () => {
    if (editingIndex === null || !editFormData) return;
    
    const updatedQuestions = [...questions];
    updatedQuestions[editingIndex] = editFormData;
    setQuestions(updatedQuestions);
    
    closeEditModal();
  };

  // ============================================================================
  // CSV EXPORT FUNCTION
  // ============================================================================
  
  const exportToCSV = () => {
    const headers = [
      'question_text',
      'template_if_directed',
      'directed',
      'player_number',
      'foundation',
      'vibe',
      'character_count',
      'why_it_matters',
      'book_recommendation',
      'amazon_link',
      'created',
      'target_audience',
      'life_stage'
    ];

    const csvRows = questions.map(q => {
      return [
        escapeCSV(q.question_text || ''),
        escapeCSV(q.template_if_directed || ''),
        q.directed || '',
        q.player_number || '',
        q.foundation || '',
        q.vibe || '',
        q.character_count.toString(),
        escapeCSV(q.why_it_matters || ''),
        escapeCSV(q.book_recommendation || ''),
        q.amazon_link || '',
        q.created || '',
        q.target_audience || '',
        q.life_stage || ''
      ].join(',');
    });

    const csvContent = [headers.join(','), ...csvRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `relationflips_questions_${Date.now()}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const escapeCSV = (value: string): string => {
    if (value.includes(',') || value.includes('"') || value.includes('\n')) {
      return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
  };

  // Loading message rotation
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [loadingStage, setLoadingStage] = useState(0);

  const LOADING_MESSAGES = [
    { icon: Target, text: 'Analyzing your foundation selection...', type: 'progress' },
    { icon: Lightbulb, text: 'Did you know? The average couple only asks 3 deep questions per month', type: 'fact' },
    { icon: Sparkles, text: 'Selecting formulas for perfect conversation flow...', type: 'progress' },
    { icon: Brain, text: 'Fun fact: Questions starting with "Tell me about..." get 2x longer answers', type: 'fact' },
    { icon: Palette, text: 'Calibrating question intensity for your vibe...', type: 'progress' },
    { icon: MessageCircle, text: 'Pro tip: The best questions have no "right" answer', type: 'tip' },
    { icon: BookOpen, text: 'Research shows: Couples who ask deep questions are 67% more likely to stay together', type: 'fact' },
    { icon: Zap, text: 'Reviewing 156 relationship psychology formulas...', type: 'progress' },
    { icon: Moon, text: 'Remember: The best conversations happen after 10pm when defenses are down', type: 'tip' },
    { icon: FlaskConical, text: 'Quality checking character counts for mobile optimization...', type: 'progress' },
    { icon: Sparkles, text: 'Polishing your questions for maximum impact...', type: 'progress' },
    { icon: Target, text: 'Insider tip: Laughter during deep talks increases connection by 40%', type: 'tip' }
  ];

  const LOADING_STAGES = [
    { label: 'Analyzing', progress: 25 },
    { label: 'Generating', progress: 60 },
    { label: 'Polishing', progress: 90 }
  ];

  // Rotate messages every 5 seconds (slower, more readable)
  useEffect(() => {
    if (!isGenerating) return;

    const messageInterval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 5000);

    return () => clearInterval(messageInterval);
  }, [isGenerating]);

  // Progress through stages more deliberately
  useEffect(() => {
    if (!isGenerating) {
      setLoadingStage(0);
      setCurrentMessageIndex(0);
      return;
    }

    const stageInterval = setInterval(() => {
      setLoadingStage((prev) => Math.min(prev + 1, LOADING_STAGES.length - 1));
    }, 10000);

    return () => clearInterval(stageInterval);
  }, [isGenerating]);

  if (isGenerating) {
    const currentMessage = LOADING_MESSAGES[currentMessageIndex];
    const currentStage = LOADING_STAGES[loadingStage];
    const MessageIcon = currentMessage.icon;

    return (
      <div className="min-h-[600px] flex items-center justify-center p-8 bg-gradient-to-br from-coral-50 to-peach-50">
        <div className="max-w-3xl w-full">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border border-white/50">
            {/* Animated Spinner with Glow - CENTERED */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="relative"
                >
                  <Loader2 className="w-16 h-16 text-coral-500" />
                  {/* Glow effect */}
                  <div className="absolute inset-0 blur-xl bg-coral-500/30 rounded-full" />
                </motion.div>
              </div>
            </div>

            {/* Enhanced Stage Indicator - CENTERED */}
            <div className="mb-10">
              <div className="flex justify-center items-center mb-4">
                <div className="flex items-center gap-0">
                  {LOADING_STAGES.map((stage, index) => (
                    <div key={stage.label} className="flex items-center">
                      <div className="flex flex-col items-center">
                        {/* Stage circle with glow when active */}
                        <motion.div 
                          className={`flex items-center justify-center w-12 h-12 rounded-full font-bold text-sm transition-all duration-700 ${
                            index <= loadingStage 
                              ? 'bg-coral-500 text-white shadow-lg' 
                              : 'bg-gray-200 text-gray-500'
                          }`}
                          animate={index === loadingStage ? {
                            boxShadow: [
                              '0 0 0 0 rgba(255, 111, 97, 0)',
                              '0 0 0 8px rgba(255, 111, 97, 0.2)',
                              '0 0 0 0 rgba(255, 111, 97, 0)'
                            ]
                          } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {index + 1}
                        </motion.div>
                        
                        {/* Stage label */}
                        <span 
                          className={`mt-3 whitespace-nowrap text-sm font-semibold transition-colors duration-700 ${
                            index <= loadingStage ? 'text-coral-600' : 'text-gray-400'
                          }`}
                        >
                          {stage.label}
                        </span>
                      </div>
                      
                      {/* Connecting line */}
                      {index < LOADING_STAGES.length - 1 && (
                        <div className="w-24 h-1 mx-4 bg-gray-200 rounded-full overflow-hidden relative" style={{ marginTop: '-28px' }}>
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-coral-500 to-coral-400 rounded-full"
                            initial={{ width: '0%' }}
                            animate={{ 
                              width: index < loadingStage ? '100%' : '0%' 
                            }}
                            transition={{ duration: 0.7, ease: "easeInOut" }}
                          />
                          {/* Glow on active line */}
                          {index < loadingStage && (
                            <motion.div
                              className="absolute inset-0 bg-coral-500/30 blur-sm rounded-full"
                              initial={{ width: '0%' }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 0.7 }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Progress Bar with Multiple Layers - CENTERED */}
              <div className="space-y-2 mt-12">
                {/* Progress percentage */}
                <div className="flex justify-between items-center text-sm font-medium text-gray-700 mb-2">
                  <span>Progress</span>
                  <span className="text-coral-600">{currentStage.progress}%</span>
                </div>
                
                {/* Multi-layer progress bar */}
                <div className="relative h-3 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full overflow-hidden shadow-inner">
                  {/* Background shimmer */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Main progress bar with gradient and glow */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-coral-500 via-coral-400 to-coral-500 rounded-full shadow-lg"
                    initial={{ width: '0%' }}
                    animate={{ width: `${currentStage.progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    style={{
                      boxShadow: '0 0 20px rgba(255, 111, 97, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
                    }}
                  />
                  
                  {/* Glowing edge effect */}
                  <motion.div
                    className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-white/60 to-transparent rounded-r-full"
                    initial={{ width: '0%' }}
                    animate={{ width: `${currentStage.progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
                
                {/* Progress milestones */}
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Start</span>
                  <span className="font-medium text-coral-600">In Progress</span>
                  <span>Complete</span>
                </div>
              </div>
            </div>

            {/* Rotating Messages with Lucide Icons - CENTERED */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMessageIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-8"
              >
                <div className="flex flex-col items-center justify-center gap-4 mb-3">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex items-center justify-center w-16 h-16 rounded-full bg-coral-100"
                  >
                    <MessageIcon className="w-8 h-8 text-coral-600" />
                  </motion.div>
                  <p className="text-lg font-medium text-gray-800 max-w-xl">
                    {currentMessage.text}
                  </p>
                </div>
                <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide ${
                  currentMessage.type === 'fact' ? 'bg-blue-100 text-blue-700' :
                  currentMessage.type === 'tip' ? 'bg-purple-100 text-purple-700' :
                  'bg-coral-100 text-coral-700'
                }`}>
                  {currentMessage.type === 'fact' ? 'Research-Backed' :
                   currentMessage.type === 'tip' ? 'Pro Tip' :
                   'AI Processing'}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Time Estimate with Visual Enhancement - CENTERED */}
            <div className="text-center pt-6 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Generating {parameters.count} premium questions with Claude AI
              </p>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <div className="flex gap-1">
                  <motion.div
                    className="w-1.5 h-1.5 bg-coral-500 rounded-full"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                  />
                  <motion.div
                    className="w-1.5 h-1.5 bg-coral-500 rounded-full"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                  />
                  <motion.div
                    className="w-1.5 h-1.5 bg-coral-500 rounded-full"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                  />
                </div>
                <span>Typically takes 10-30 seconds</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
          <div className="text-red-600">⚠️</div>
          <div>
            <p className="text-sm font-medium text-red-900">Generation Error</p>
            <p className="text-sm text-red-700 mt-1">{error}</p>
          </div>
        </div>
        <div className="flex justify-end mt-6">
          <button
            onClick={generateQuestions}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Sticky Header with Actions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Generated Questions</h3>
            <p className="text-sm text-gray-600 mt-1">{selectedIds.size} of {questions.length} selected</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={exportToCSV}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button
              onClick={generateQuestions}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <RefreshCw className="w-4 h-4" />
              Regenerate
            </button>
            <button
              onClick={acceptSelected}
              disabled={selectedIds.size === 0 || isAccepting}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white disabled:opacity-50"
              style={{ backgroundColor: '#ff6f61' }}
            >
              {isAccepting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Accepting...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Accept Selected ({selectedIds.size})
                </>
              )}
            </button>
          </div>
        </div>

        {/* Metadata */}
        {metadata && (
          <div className="grid grid-cols-4 gap-4 pt-4 border-t border-gray-200">
            <div>
              <p className="text-xs text-gray-600">Cost</p>
              <p className="text-sm font-semibold text-gray-900">${metadata.cost_usd.toFixed(4)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Response Time</p>
              <p className="text-sm font-semibold text-gray-900">{(metadata.response_time_ms / 1000).toFixed(1)}s</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Tokens</p>
              <p className="text-sm font-semibold text-gray-900">{metadata.tokens_used.input + metadata.tokens_used.output}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Formulas</p>
              <p className="text-sm font-semibold text-gray-900">{metadata.formulas_used}</p>
            </div>
          </div>
        )}
      </div>

      {/* Resizable Table with Bottom Scroll */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto overflow-y-auto" style={{ maxHeight: '600px' }}>
          <table className="border-collapse" style={{ width: 'max-content' }}>
            <thead className="bg-gray-50 sticky top-0 z-10">
              <tr>
                {/* Checkbox Column */}
                <th 
                  className="px-3 py-3 text-left sticky left-0 bg-gray-50 z-20 border-r border-gray-200"
                  style={{ width: `${columnWidths.checkbox}px` }}
                >
                  <input 
                    type="checkbox" 
                    checked={selectedIds.size === questions.length} 
                    onChange={toggleSelectAll} 
                    className="rounded" 
                  />
                </th>

                {/* Edit Column */}
                <th 
                  className="px-3 py-3 text-left sticky bg-gray-50 z-20 border-r border-gray-200 font-semibold text-gray-600 uppercase tracking-wide text-xs"
                  style={{ width: `${columnWidths.edit}px`, left: `${columnWidths.checkbox}px` }}
                >
                  Edit
                </th>

                {/* Resizable Columns */}
                {[
                  { key: 'question_text', label: 'Question Text' },
                  { key: 'template', label: 'Template' },
                  { key: 'why_it_matters', label: 'Why It Matters' },
                  { key: 'book_recommendation', label: 'Book Rec' },
                  { key: 'amazon_link', label: 'Amazon' },
                  { key: 'directed', label: 'Directed' },
                  { key: 'player_number', label: 'Player' },
                  { key: 'foundation', label: 'Foundation' },
                  { key: 'vibe', label: 'Vibe' },
                  { key: 'character_count', label: 'Chars' },
                  { key: 'target_audience', label: 'Target' },
                  { key: 'life_stage', label: 'Life Stage' }
                ].map(col => (
                  <th 
                    key={col.key}
                    className="px-3 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs border-r border-gray-200 relative"
                    style={{ width: `${columnWidths[col.key]}px` }}
                  >
                    {col.label}
                    <div
                      className="absolute top-0 right-0 w-1 h-full cursor-col-resize hover:bg-coral-400 bg-gray-300"
                      onMouseDown={(e) => handleMouseDown(e, col.key)}
                      style={{ 
                        opacity: resizingColumn === col.key ? 1 : 0.3,
                        transition: 'opacity 0.2s'
                      }}
                    />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white">
              {questions.map((q, index) => (
                <tr 
                  key={index} 
                  className={`border-b border-gray-200 ${selectedIds.has(index) ? 'bg-coral-50' : 'hover:bg-gray-50'} transition-colors`}
                >
                  {/* Checkbox */}
                  <td 
                    className="px-3 py-2 sticky left-0 z-10 border-r border-gray-200" 
                    style={{ 
                      width: `${columnWidths.checkbox}px`,
                      backgroundColor: selectedIds.has(index) ? '#fff5f3' : 'white' 
                    }}
                  >
                    <input 
                      type="checkbox" 
                      checked={selectedIds.has(index)} 
                      onChange={() => toggleQuestion(index)} 
                      className="rounded" 
                    />
                  </td>

                  {/* Edit Button */}
                  <td 
                    className="px-3 py-2 sticky z-10 border-r border-gray-200" 
                    style={{ 
                      width: `${columnWidths.edit}px`,
                      left: `${columnWidths.checkbox}px`,
                      backgroundColor: selectedIds.has(index) ? '#fff5f3' : 'white' 
                    }}
                  >
                    <button
                      onClick={() => openEditModal(index)}
                      className="p-1.5 rounded hover:bg-coral-100 text-gray-500 hover:text-coral-600 transition-colors"
                      title="Edit question"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  </td>
                  
                  {/* Question Text */}
                  <td 
                    className="px-3 py-2 text-sm text-gray-800 border-r border-gray-200 truncate"
                    style={{ width: `${columnWidths.question_text}px`, maxWidth: `${columnWidths.question_text}px` }}
                    title={q.question_text || ''}
                  >
                    {q.question_text || <span className="text-gray-400 italic">(empty)</span>}
                  </td>
                  
                  {/* Template */}
                  <td 
                    className="px-3 py-2 text-sm text-gray-800 border-r border-gray-200 truncate"
                    style={{ width: `${columnWidths.template}px`, maxWidth: `${columnWidths.template}px` }}
                    title={q.template_if_directed || ''}
                  >
                    {q.template_if_directed || '—'}
                  </td>
                  
                  {/* Why It Matters */}
                  <td 
                    className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 truncate"
                    style={{ width: `${columnWidths.why_it_matters}px`, maxWidth: `${columnWidths.why_it_matters}px` }}
                    title={q.why_it_matters || ''}
                  >
                    {q.why_it_matters || '—'}
                  </td>
                  
                  {/* Book Recommendation */}
                  <td 
                    className="px-3 py-2 text-sm text-gray-800 border-r border-gray-200 truncate"
                    style={{ width: `${columnWidths.book_recommendation}px`, maxWidth: `${columnWidths.book_recommendation}px` }}
                    title={q.book_recommendation || ''}
                  >
                    {q.book_recommendation || '—'}
                  </td>
                  
                  {/* Amazon Link */}
                  <td 
                    className="px-3 py-2 border-r border-gray-200 truncate"
                    style={{ width: `${columnWidths.amazon_link}px`, maxWidth: `${columnWidths.amazon_link}px` }}
                  >
                    {q.amazon_link ? (
                      <a 
                        href={q.amazon_link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 underline text-xs"
                      >
                        Link
                      </a>
                    ) : '—'}
                  </td>
                  
                  {/* Directed */}
                  <td 
                    className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 truncate"
                    style={{ width: `${columnWidths.directed}px` }}
                  >
                    {q.directed || '—'}
                  </td>
                  
                  {/* Player Number */}
                  <td 
                    className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 truncate"
                    style={{ width: `${columnWidths.player_number}px` }}
                  >
                    {q.player_number || '—'}
                  </td>
                  
                  {/* Foundation */}
                  <td 
                    className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 capitalize truncate"
                    style={{ width: `${columnWidths.foundation}px` }}
                  >
                    {q.foundation || '—'}
                  </td>
                  
                  {/* Vibe */}
                  <td 
                    className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 capitalize truncate"
                    style={{ width: `${columnWidths.vibe}px` }}
                  >
                    {q.vibe || '—'}
                  </td>
                  
                  {/* Character Count */}
                  <td 
                    className="px-3 py-2 text-sm border-r border-gray-200"
                    style={{ width: `${columnWidths.character_count}px` }}
                  >
                    <span className={q.character_count > 150 ? 'text-red-600 font-bold' : 'text-gray-700'}>
                      {q.character_count || 0}
                    </span>
                  </td>
                  
                  {/* Target Audience */}
                  <td 
                    className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 capitalize truncate"
                    style={{ width: `${columnWidths.target_audience}px` }}
                  >
                    {q.target_audience || '—'}
                  </td>
                  
                  {/* Life Stage */}
                  <td 
                    className="px-3 py-2 text-sm text-gray-700 capitalize truncate"
                    style={{ width: `${columnWidths.life_stage}px` }}
                  >
                    {q.life_stage || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingIndex !== null && editFormData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={closeEditModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Edit Question</h3>
                  <p className="text-sm text-gray-600 mt-1">Make changes to refine the question</p>
                </div>
                <button
                  onClick={closeEditModal}
                  className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {/* Question Text */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Question Text
                    <span className="ml-2 text-xs font-normal text-gray-500">
                      ({editFormData.question_text.length} characters)
                    </span>
                  </label>
                  <textarea
                    value={editFormData.question_text}
                    onChange={(e) => handleEditChange('question_text', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent text-sm"
                    placeholder="Enter question text..."
                  />
                  {editFormData.question_text.length > 150 && (
                    <p className="text-xs text-red-600 mt-1">⚠️ Over 150 character limit (mobile optimized)</p>
                  )}
                </div>

                {/* Foundation & Vibe Row */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Foundation Dropdown */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Foundation
                    </label>
                    <select
                      value={editFormData.foundation}
                      onChange={(e) => handleEditChange('foundation', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent text-sm capitalize"
                    >
                      {FOUNDATIONS.map(f => (
                        <option key={f.value} value={f.value}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                    <div className="mt-2 flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: FOUNDATIONS.find(f => f.value === editFormData.foundation)?.color }}
                      />
                      <span className="text-xs text-gray-600 capitalize">
                        {FOUNDATIONS.find(f => f.value === editFormData.foundation)?.label}
                      </span>
                    </div>
                  </div>

                  {/* Vibe Dropdown */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Vibe Level
                    </label>
                    <select
                      value={editFormData.vibe}
                      onChange={(e) => handleEditChange('vibe', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent text-sm capitalize"
                    >
                      {VIBE_OPTIONS.map(v => (
                        <option key={v.value} value={v.value}>
                          {v.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Why It Matters */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Why It Matters
                  </label>
                  <textarea
                    value={editFormData.why_it_matters}
                    onChange={(e) => handleEditChange('why_it_matters', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent text-sm"
                    placeholder="Explain the psychological significance..."
                  />
                </div>

                {/* Book Recommendation */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Book Recommendation
                  </label>
                  <textarea
                    value={editFormData.book_recommendation}
                    onChange={(e) => handleEditChange('book_recommendation', e.target.value)}
                    rows={2}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent text-sm"
                    placeholder="Recommended book title and author..."
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
                <button
                  onClick={closeEditModal}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={saveEdit}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors"
                  style={{ backgroundColor: '#ff6f61' }}
                >
                  Save Changes
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Raw JSON Debug */}
      <details className="bg-gray-50 rounded-lg p-4">
        <summary className="text-sm font-medium text-gray-700 cursor-pointer">View Raw JSON</summary>
        <pre className="mt-2 text-xs overflow-auto">{JSON.stringify(questions, null, 2)}</pre>
      </details>
    </div>
  );
}
