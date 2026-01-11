// File: app/rfadmin/books/components/book-editor-modal.tsx
// Created: 2024-12-29
// Version: 1.6.0
// Last Version: 1.5.0
// RelationFlips™ - Book Editor Modal
// CHANGES v1.6.0: Added related_foundations multi-select for cross-foundation books

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { X, Loader2, ExternalLink, Church, AlertTriangle, Heart, Flame, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { RelationshipStageSelector } from '@/lib/components/relationship-stage-selector';

interface BookEditorModalProps {
  initialData?: any;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
  mode?: 'create' | 'edit';
}

interface Tag {
  id: string;
  tag_name: string;
  foundation: string;
  usage_count: number;
  is_custom: boolean;
  is_universal?: boolean;
}

const FOUNDATIONS = [
  'boundaries', 'communication', 'emotional_intelligence', 'honesty', 
  'humor', 'integrity', 'intimacy', 'playfulness', 'respect', 
  'safety', 'trust', 'vision'
].sort();

const CONTENT_BADGES = [
  { value: 'faith_informed', label: 'Faith-Informed', icon: Church, color: 'bg-purple-100 text-purple-700' },
  { value: 'trauma_content', label: 'Trauma Content', icon: AlertTriangle, color: 'bg-red-100 text-red-700' },
  { value: 'non_traditional', label: 'Non-Traditional', icon: Heart, color: 'bg-pink-100 text-pink-700' },
  { value: 'death_mortality', label: 'Death/Mortality', icon: Flame, color: 'bg-gray-100 text-gray-700' },
  { value: 'clinical_dense', label: 'Clinical/Dense', icon: BookOpen, color: 'bg-blue-100 text-blue-700' },
];

function formatFoundationLabel(foundation: string): string {
  return foundation
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function isValidTag(tag: string): boolean {
  const words = tag.trim().split(/\s+/);
  return words.length <= 2 && words.length > 0;
}

export function BookEditorModal({ initialData, onClose, onSave, mode = 'create' }: BookEditorModalProps) {
  const [formData, setFormData] = useState({
    foundation: initialData?.foundation || initialData?.suggestedFoundation || '',
    related_foundations: initialData?.related_foundations || [],
    vibe_level: initialData?.vibe_level || initialData?.suggestedVibe || '',
    priority_level: initialData?.priority_level || 'primary',
    title: initialData?.title || '',
    author: initialData?.author || '',
    asin: initialData?.asin || '',
    cover_image_url: initialData?.cover_image_url || initialData?.coverImageUrl || '',
    rating: initialData?.rating || '',
    review_count: initialData?.review_count || initialData?.reviewCount || '',
    summary: initialData?.summary || '',
    audible_available: initialData?.audible_available || initialData?.audibleAvailable || false,
    audible_asin: initialData?.audible_asin || initialData?.audibleAsin || '',
    content_badges: initialData?.content_badges || [],
    why_it_matters: initialData?.why_it_matters || initialData?.whyItMatters || '',
    review_summary: initialData?.review_summary || initialData?.reviewSummary || '',
    positioning_notes: initialData?.positioning_notes || '',
    availability_status: initialData?.availability_status || 'available',
    micro_journey_tags: (initialData?.micro_journey_tags || initialData?.microJourneyTags || []).sort(),
    relationship_stage: initialData?.relationship_stage || ['universal'],
  });

  const [isSaving, setIsSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState(formData.cover_image_url);
  const [customTagInput, setCustomTagInput] = useState('');
  const [makeUniversal, setMakeUniversal] = useState(false);
  const [availableTags, setAvailableTags] = useState<Tag[]>([]);
  const [isLoadingTags, setIsLoadingTags] = useState(false);

  // Fetch tags from database when foundation changes
  const loadTags = useCallback(async (foundation: string) => {
    if (!foundation) {
      setAvailableTags([]);
      return;
    }

    setIsLoadingTags(true);
    try {
      const response = await fetch(`/api/admin/tags/list?foundation=${foundation}`);
      if (response.ok) {
        const { tags } = await response.json();
        setAvailableTags(tags || []);
      }
    } catch (error) {
      console.error('Failed to load tags:', error);
    } finally {
      setIsLoadingTags(false);
    }
  }, []);

  useEffect(() => {
    if (formData.foundation) {
      loadTags(formData.foundation);
    }
  }, [formData.foundation, loadTags]);

  // Sort selected tags alphabetically
  useEffect(() => {
    const sorted = [...formData.micro_journey_tags].sort();
    if (JSON.stringify(sorted) !== JSON.stringify(formData.micro_journey_tags)) {
      setFormData(prev => ({ ...prev, micro_journey_tags: sorted }));
    }
  }, [formData.micro_journey_tags]);

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (field === 'cover_image_url') {
      setImagePreview(value);
    }
  };

  const toggleBadge = (badge: string) => {
    const current = formData.content_badges || [];
    if (current.includes(badge)) {
      handleChange('content_badges', current.filter((b: string) => b !== badge));
    } else {
      handleChange('content_badges', [...current, badge]);
    }
  };

  const toggleRelatedFoundation = (foundation: string) => {
    const current = formData.related_foundations || [];
    if (current.includes(foundation)) {
      handleChange('related_foundations', current.filter((f: string) => f !== foundation));
    } else {
      handleChange('related_foundations', [...current, foundation]);
    }
  };

  const addTag = async (tagName: string, isUniversal: boolean = false) => {
    const trimmedTag = tagName.trim();
    
    if (!isValidTag(trimmedTag)) {
      alert('Tags must be 2 words or less');
      return;
    }
    
    if (formData.micro_journey_tags.includes(trimmedTag)) {
      return;
    }

    const existingTag = availableTags.find(t => t.tag_name === trimmedTag);
    
    if (!existingTag) {
      try {
        const response = await fetch('/api/admin/tags/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            tag_name: trimmedTag,
            foundation: formData.foundation,
            is_universal: isUniversal
          })
        });

        if (response.ok) {
          await loadTags(formData.foundation);
        } else {
          const error = await response.json();
          alert(error.error || 'Failed to create tag');
          return;
        }
      } catch (error) {
        console.error('Failed to create tag:', error);
        alert('Failed to create tag');
        return;
      }
    }

    handleChange('micro_journey_tags', [...formData.micro_journey_tags, trimmedTag]);
  };

  const removeTag = (tagToRemove: string) => {
    handleChange('micro_journey_tags', formData.micro_journey_tags.filter((t: string) => t !== tagToRemove));
  };

  const deleteCustomTag = async (tag: Tag) => {
    if (!tag.is_custom) {
      alert('Cannot delete predefined tags');
      return;
    }

    if (tag.usage_count > 0) {
      alert(`Cannot delete tag in use by ${tag.usage_count} book(s)`);
      return;
    }

    if (!confirm(`Delete custom tag "${tag.tag_name}"?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/tags/delete?tag_name=${encodeURIComponent(tag.tag_name)}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        await loadTags(formData.foundation);
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to delete tag');
      }
    } catch (error) {
      console.error('Failed to delete tag:', error);
      alert('Failed to delete tag');
    }
  };

  const handleCustomTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && customTagInput.trim()) {
      e.preventDefault();
      addTag(customTagInput, makeUniversal);
      setCustomTagInput('');
      setMakeUniversal(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.relationship_stage.length === 0) {
      alert('Please select at least one relationship stage');
      return;
    }

    setIsSaving(true);

    try {
      const submitData = {
        ...formData,
        vibe_level: formData.vibe_level || null,
        rating: formData.rating ? parseFloat(formData.rating as string) : null,
        review_count: formData.review_count ? parseInt(formData.review_count as string) : null,
      };

      await onSave(submitData);
    } catch (error) {
      console.error('Save failed:', error);
      alert('Failed to save book. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const unselectedTags = availableTags.filter(tag => 
    !formData.micro_journey_tags.includes(tag.tag_name)
  );

  const availableRelatedFoundations = FOUNDATIONS.filter(f => f !== formData.foundation);

  const showProgressionNote = formData.priority_level === 'secondary' || formData.priority_level === 'tertiary';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {mode === 'edit' ? 'Edit Book' : 'Add Book to Library'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Classification Row */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Primary Foundation *
              </label>
              <select
                required
                value={formData.foundation}
                onChange={(e) => handleChange('foundation', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              >
                <option value="">Select...</option>
                {FOUNDATIONS.map(f => (
                  <option key={f} value={f}>{formatFoundationLabel(f)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Vibe (Optional)
              </label>
              <select
                value={formData.vibe_level}
                onChange={(e) => handleChange('vibe_level', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              >
                <option value="">None</option>
                <option value="chill">Chill</option>
                <option value="bold">Bold</option>
                <option value="wild">Wild</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority *
              </label>
              <select
                required
                value={formData.priority_level}
                onChange={(e) => handleChange('priority_level', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              >
                <option value="primary">Primary</option>
                <option value="secondary">Secondary</option>
                <option value="tertiary">Tertiary</option>
              </select>
            </div>
          </div>

          {/* Related Foundations - NEW */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Related Foundations (Optional)
              <span className="text-xs text-gray-500 font-normal ml-2">
                Other foundations this book significantly covers
              </span>
            </label>
            {formData.foundation ? (
              <div className="flex flex-wrap gap-2">
                {availableRelatedFoundations.map(foundation => (
                  <button
                    key={foundation}
                    type="button"
                    onClick={() => toggleRelatedFoundation(foundation)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      formData.related_foundations.includes(foundation)
                        ? 'bg-teal-100 text-teal-700 border-2 border-teal-400'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border-2 border-transparent'
                    }`}
                  >
                    {formatFoundationLabel(foundation)}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400 italic">Select primary foundation first</p>
            )}
            {formData.related_foundations.length > 0 && (
              <p className="text-xs text-gray-600 mt-2">
                🎯 Primary: {formatFoundationLabel(formData.foundation)} • 
                🔗 Also covers: {formData.related_foundations.map(formatFoundationLabel).join(', ')}
              </p>
            )}
          </div>

          {/* Book Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                placeholder="The Seven Principles for Making Marriage Work"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Author *
              </label>
              <input
                type="text"
                required
                value={formData.author}
                onChange={(e) => handleChange('author', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                placeholder="John Gottman, PhD"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ASIN *
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={formData.asin}
                  onChange={(e) => handleChange('asin', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                  placeholder="B001GQ3E7W"
                />
                {formData.asin && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(`https://www.amazon.com/dp/${formData.asin}`, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Cover Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cover Image URL
            </label>
            <div className="flex gap-4">
              <input
                type="url"
                value={formData.cover_image_url}
                onChange={(e) => handleChange('cover_image_url', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                placeholder="https://m.media-amazon.com/images/..."
              />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Cover preview"
                  className="w-16 h-20 object-cover rounded border border-gray-300"
                />
              )}
            </div>
          </div>

          {/* Rating & Reviews */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rating (0-5.0)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={formData.rating}
                onChange={(e) => handleChange('rating', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                placeholder="4.7"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Review Count
              </label>
              <input
                type="number"
                value={formData.review_count}
                onChange={(e) => handleChange('review_count', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                placeholder="10234"
              />
            </div>
          </div>

          {/* Audible */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.audible_available}
                  onChange={(e) => handleChange('audible_available', e.target.checked)}
                  className="w-4 h-4 text-coral-600 border-gray-300 rounded focus:ring-coral-500"
                />
                <span className="text-sm font-medium text-gray-700">
                  Audible Available
                </span>
              </label>
            </div>

            {formData.audible_available && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Audible ASIN (if different)
                </label>
                <input
                  type="text"
                  value={formData.audible_asin}
                  onChange={(e) => handleChange('audible_asin', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                />
              </div>
            )}
          </div>

          {/* RELATIONSHIP STAGES */}
          <RelationshipStageSelector
            selectedStages={formData.relationship_stage}
            onChange={(stages) => handleChange('relationship_stage', stages)}
            label="Relationship Stages *"
            helpText="Select all life stages where this book is relevant"
          />

          {/* Micro-Journey Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Micro-Journey Tags (2 words max)
            </label>
            
            {/* Selected Tags */}
            <div className="mb-3">
              <div className="text-xs font-medium text-gray-500 mb-2">Selected ({formData.micro_journey_tags.length})</div>
              {formData.micro_journey_tags.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {formData.micro_journey_tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-coral-500 text-white rounded-lg text-sm font-medium"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="hover:bg-coral-600 rounded-full p-0.5 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-gray-400 italic">No tags selected</div>
              )}
            </div>

            {/* Available Tags from Database */}
            {formData.foundation && (
              <div className="mb-3">
                <div className="text-xs font-medium text-gray-500 mb-2">
                  Available for {formatFoundationLabel(formData.foundation)}
                  {isLoadingTags && <span className="ml-2 text-gray-400">(loading...)</span>}
                </div>
                {unselectedTags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {unselectedTags.map((tag) => (
                      <button
                        key={tag.id}
                        type="button"
                        onClick={() => addTag(tag.tag_name)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          tag.is_universal
                            ? 'bg-teal-100 text-teal-700 hover:bg-teal-200'
                            : tag.is_custom
                            ? 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        + {tag.tag_name}
                        {tag.is_universal && <span className="text-xs">🌐</span>}
                        {tag.is_custom && tag.usage_count === 0 && !tag.is_universal && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteCustomTag(tag);
                            }}
                            className="ml-1 hover:bg-purple-300 rounded-full p-0.5"
                            title="Delete unused custom tag"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  !isLoadingTags && <div className="text-sm text-gray-400 italic">All tags selected</div>
                )}
              </div>
            )}

            {/* Add Custom Tag */}
            <div>
              <div className="text-xs font-medium text-gray-500 mb-2">Add Custom Tag</div>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customTagInput}
                    onChange={(e) => setCustomTagInput(e.target.value)}
                    onKeyDown={handleCustomTagKeyDown}
                    placeholder={formData.foundation ? "Type custom tag (2 words max)..." : "Select foundation first..."}
                    disabled={!formData.foundation}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (customTagInput.trim()) {
                        addTag(customTagInput, makeUniversal);
                        setCustomTagInput('');
                        setMakeUniversal(false);
                      }
                    }}
                    disabled={!formData.foundation || !customTagInput.trim()}
                    className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={makeUniversal}
                    onChange={(e) => setMakeUniversal(e.target.checked)}
                    disabled={!formData.foundation}
                    className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500 disabled:opacity-50"
                  />
                  <span className="text-xs text-gray-600">
                    Make universal (available across all foundations)
                  </span>
                </label>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Press Enter or click + to create • Capitalization preserved
              </p>
            </div>
          </div>

          {/* Content Badges */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Content Advisories
            </label>
            <div className="flex flex-wrap gap-2">
              {CONTENT_BADGES.map(badge => {
                const Icon = badge.icon;
                return (
                  <button
                    key={badge.value}
                    type="button"
                    onClick={() => toggleBadge(badge.value)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                      formData.content_badges.includes(badge.value)
                        ? badge.color
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {badge.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Summary */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Summary (User-Facing)
            </label>
            <textarea
              value={formData.summary}
              onChange={(e) => handleChange('summary', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              placeholder="Brief, engaging summary for users..."
            />
          </div>

          {/* Why It Matters */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Why This Book
              <span className="text-xs text-gray-500 font-normal ml-2">
                2-3 sentences explaining why this book was selected
              </span>
            </label>
            <textarea
              value={formData.why_it_matters}
              onChange={(e) => handleChange('why_it_matters', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              placeholder="Explain why this book is the best choice for this Foundation × Vibe × Priority tier..."
            />
          </div>

          {/* Progression Note - CONDITIONAL for SECONDARY/TERTIARY */}
          {showProgressionNote && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Progression Note (Optional)
                <span className="text-xs text-gray-500 font-normal ml-2">
                  How this book builds on the previous tier
                </span>
              </label>
              <input
                type="text"
                value={formData.positioning_notes}
                onChange={(e) => handleChange('positioning_notes', e.target.value)}
                maxLength={200}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                placeholder="Builds on PRIMARY by adding..."
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.positioning_notes?.length || 0}/200 characters
              </p>
            </div>
          )}

          {/* Review Summary */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Review Summary
            </label>
            <textarea
              value={formData.review_summary}
              onChange={(e) => handleChange('review_summary', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              placeholder="Key themes from customer reviews..."
            />
          </div>

          {/* Availability Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Availability Status
            </label>
            <select
              value={formData.availability_status}
              onChange={(e) => handleChange('availability_status', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
            >
              <option value="available">Available</option>
              <option value="coming_soon">Coming Soon</option>
              <option value="discontinued">Discontinued</option>
            </select>
          </div>
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Book'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
