// File: app/rfadmin/books/components/book-editor-modal.tsx
// Created: 2024-12-29
// Version: 1.0.7
// Last Version: 1.0.6
// RelationFlips™ - Book Editor Modal
// CHANGES v1.0.7: Added micro-journey tag chip input with 2-word validation

'use client';

import { useState, useEffect, useRef } from 'react';
import { X, Save, Loader2, Upload, ExternalLink, Church, AlertTriangle, Heart, Flame, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface BookEditorModalProps {
  initialData?: any;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
  mode?: 'create' | 'edit';
}

const FOUNDATIONS = [
  'trust', 'communication', 'intimacy', 'safety', 'boundaries',
  'respect', 'playfulness', 'vision', 'honesty', 'humor',
  'emotional_intelligence', 'integrity'
];

const CONTENT_BADGES = [
  { value: 'faith_informed', label: 'Faith-Informed', icon: Church, color: 'bg-purple-100 text-purple-700' },
  { value: 'trauma_content', label: 'Trauma Content', icon: AlertTriangle, color: 'bg-red-100 text-red-700' },
  { value: 'non_traditional', label: 'Non-Traditional', icon: Heart, color: 'bg-pink-100 text-pink-700' },
  { value: 'death_mortality', label: 'Death/Mortality', icon: Flame, color: 'bg-gray-100 text-gray-700' },
  { value: 'clinical_dense', label: 'Clinical/Dense', icon: BookOpen, color: 'bg-blue-100 text-blue-700' },
];

const MICRO_JOURNEY_TAGS: Record<string, string[]> = {
  trust: ['Self-Trust', 'Vulnerability Basics', 'Trust Repair', 'After Betrayal', 'Trusting Others', 'Earned Security'],
  communication: ['Active Listening', 'Conflict Basics', 'Expressing Needs', 'Difficult Conversations', 'Listening Skills', 'Speaking Authentically'],
  intimacy: ['Emotional Intimacy', 'Physical Connection', 'Overcoming Fear', 'Deepening Closeness', 'Sexual Intimacy', 'Reconnecting'],
  safety: ['Emotional Safety', 'Creating Security', 'Trauma-Informed', 'System Regulation', 'Safe Attachment', 'Safety Building'],
  boundaries: ['Setting Boundaries', 'Boundary Basics', 'Saying No', 'Respecting Limits', 'Healthy Boundaries', 'Boundary Repair', 'Assertiveness'],
  respect: ['Mutual Respect', 'Showing Appreciation', 'Respectful Conflict', 'Honoring Differences', 'Respect Foundations'],
  playfulness: ['Rekindling Fun', 'Playful Connection', 'Adventure Together', 'Lightness Joy', 'Breaking Routines'],
  vision: ['Shared Dreams', 'Shared Vision', 'Future Planning', 'Goals Alignment', 'Purpose Meaning', 'Values Clarification'],
  honesty: ['Radical Honesty', 'Truth-Telling', 'Difficult Truths', 'Honesty Foundations', 'Transparency Building', 'Authentic Expression'],
  humor: ['Laughter Together', 'Comic Relief', 'Crisis Humor', 'Playful Teasing', 'Finding Lightness'],
  emotional_intelligence: ['Self-Awareness', 'Emotion Regulation', 'Empathy Building', 'Reading Emotions', 'Emotional Literacy', 'Processing Feelings'],
  integrity: ['Living Values', 'Keeping Promises', 'Moral Alignment', 'Character Building', 'Living Integrity', 'Authentic Living']
};

// Helper to format foundation labels
function formatFoundationLabel(foundation: string): string {
  return foundation
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Helper to validate tag (2 words max)
function isValidTag(tag: string): boolean {
  const words = tag.trim().split(/\s+/);
  return words.length <= 2 && words.length > 0;
}

// Helper to capitalize tag
function capitalizeTag(tag: string): string {
  return tag
    .trim()
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export function BookEditorModal({ initialData, onClose, onSave, mode = 'create' }: BookEditorModalProps) {
  const [formData, setFormData] = useState({
    foundation: initialData?.foundation || initialData?.suggestedFoundation || '',
    vibe_level: (initialData?.vibe_level || initialData?.suggestedVibe || 'chill').toLowerCase(),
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
    micro_journey_tags: initialData?.micro_journey_tags || initialData?.microJourneyTags || [],
  });

  const [isSaving, setIsSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState(formData.cover_image_url);
  const [tagInput, setTagInput] = useState('');
  const [showTagSuggestions, setShowTagSuggestions] = useState(false);
  const tagInputRef = useRef<HTMLInputElement>(null);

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

  // Get relevant tag suggestions based on selected foundation
  const relevantTags = formData.foundation ? MICRO_JOURNEY_TAGS[formData.foundation] || [] : [];
  
  // Filter suggestions based on input
  const filteredSuggestions = relevantTags.filter(tag => 
    tag.toLowerCase().includes(tagInput.toLowerCase()) &&
    !formData.micro_journey_tags.includes(tag)
  );

  const addTag = (tag: string) => {
    const capitalizedTag = capitalizeTag(tag);
    
    if (!isValidTag(capitalizedTag)) {
      alert('Tags must be 2 words or less');
      return;
    }
    
    if (!formData.micro_journey_tags.includes(capitalizedTag)) {
      handleChange('micro_journey_tags', [...formData.micro_journey_tags, capitalizedTag]);
    }
    
    setTagInput('');
    setShowTagSuggestions(false);
  };

  const removeTag = (tagToRemove: string) => {
    handleChange('micro_journey_tags', formData.micro_journey_tags.filter((t: string) => t !== tagToRemove));
  };

  const handleTagInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      addTag(tagInput);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      // Convert string numbers to proper types
      const submitData = {
        ...formData,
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
                Foundation *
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
                Vibe *
              </label>
              <select
                required
                value={formData.vibe_level}
                onChange={(e) => handleChange('vibe_level', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              >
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

          {/* Micro-Journey Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Micro-Journey Tags (2 words max)
            </label>
            
            {/* Selected Tags */}
            <div className="flex flex-wrap gap-2 mb-2">
              {formData.micro_journey_tags.map((tag: string) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-coral-100 text-coral-700 rounded-full text-sm font-medium"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="hover:bg-coral-200 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            {/* Tag Input */}
            <div className="relative">
              <input
                ref={tagInputRef}
                type="text"
                value={tagInput}
                onChange={(e) => {
                  setTagInput(e.target.value);
                  setShowTagSuggestions(true);
                }}
                onKeyDown={handleTagInputKeyDown}
                onFocus={() => setShowTagSuggestions(true)}
                placeholder={formData.foundation ? "Type tag or select below..." : "Select foundation first..."}
                disabled={!formData.foundation}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
              />
              
              {/* Tag Suggestions Dropdown */}
              {showTagSuggestions && filteredSuggestions.length > 0 && (
                <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                  {filteredSuggestions.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => addTag(tag)}
                      className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <p className="text-xs text-gray-500 mt-1">
              Press Enter to add custom tag, or click suggestions
            </p>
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
              Why This Matters
            </label>
            <textarea
              value={formData.why_it_matters}
              onChange={(e) => handleChange('why_it_matters', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              placeholder="Why this book matters for this foundation/vibe..."
            />
          </div>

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

          {/* Positioning Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Positioning Notes (Internal)
            </label>
            <textarea
              value={formData.positioning_notes}
              onChange={(e) => handleChange('positioning_notes', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              placeholder="Internal notes about book positioning..."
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
