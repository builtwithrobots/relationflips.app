// File: app/rfadmin/books/components/browse-tab.tsx
// Created: 2024-12-29
// Version: 1.6.0
// Last Version: 1.5.0
// RelationFlips™ - Book Library Browser
// CHANGES v1.6.0: Added related_foundations display and filtering support

'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Edit2, Trash2, RefreshCw, ExternalLink, Star, Headphones, Eye, EyeOff, Tag, Church, AlertTriangle, Heart, Flame, BookOpen, ChevronDown, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { BookEditorModal } from './book-editor-modal';

const CONTENT_BADGES = [
  { value: 'faith_informed', label: 'Faith-Informed', icon: Church, color: 'bg-purple-100 text-purple-700' },
  { value: 'trauma_content', label: 'Trauma Content', icon: AlertTriangle, color: 'bg-red-100 text-red-700' },
  { value: 'non_traditional', label: 'Non-Traditional', icon: Heart, color: 'bg-pink-100 text-pink-700' },
  { value: 'death_mortality', label: 'Death/Mortality', icon: Flame, color: 'bg-gray-100 text-gray-700' },
  { value: 'clinical_dense', label: 'Clinical/Dense', icon: BookOpen, color: 'bg-blue-100 text-blue-700' },
];

interface Book {
  id: string;
  foundation: string;
  related_foundations: string[];
  vibe_level: string;
  priority_level: string;
  title: string;
  author: string;
  asin: string;
  cover_image_url?: string;
  rating?: number;
  review_count?: number;
  summary?: string;
  audible_available: boolean;
  audible_asin?: string;
  content_badges: string[];
  availability_status: string;
  micro_journey_tags: string[];
  created_at: string;
}

interface BrowseTabProps {
  onBookCountChange: (count: number) => void;
}

interface AffiliateConfig {
  amazon: { tag: string };
  audible: { tag: string };
}

const capitalizeFoundation = (foundation: string): string => {
  return foundation
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export function BrowseTab({ onBookCountChange }: BrowseTabProps) {
  const searchParams = useSearchParams();
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [visibleCovers, setVisibleCovers] = useState<Set<string>>(new Set());
  const [expandedTags, setExpandedTags] = useState<Set<string>>(new Set());
  const [affiliateConfig, setAffiliateConfig] = useState<AffiliateConfig | null>(null);
  const [highlightedBookId, setHighlightedBookId] = useState<string | null>(null);
  const bookRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [foundationFilter, setFoundationFilter] = useState('all');
  const [vibeFilter, setVibeFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [tagFilter, setTagFilter] = useState('all');

  useEffect(() => {
    loadBooks();
    loadAffiliateConfig();
  }, []);

  useEffect(() => {
    onBookCountChange(books.length);
  }, [books.length, onBookCountChange]);

  // Handle URL param highlighting
  useEffect(() => {
    const bookId = searchParams?.get('bookId');
    if (bookId && books.length > 0 && bookRefs.current[bookId]) {
      setTimeout(() => {
        bookRefs.current[bookId]?.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });
        
        setHighlightedBookId(bookId);
        
        setTimeout(() => {
          setHighlightedBookId(null);
        }, 3000);
      }, 300);
    }
  }, [searchParams, books]);

  const loadBooks = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/books/list');
      const data = await response.json();
      setBooks(data.books || []);
    } catch (error) {
      console.error('Failed to load books:', error);
      setBooks([]);
    } finally {
      setIsLoading(false);
    }
  };

  const loadAffiliateConfig = async () => {
    try {
      const response = await fetch('/api/admin/affiliate-config');
      const data = await response.json();
      setAffiliateConfig(data);
    } catch (error) {
      console.error('Failed to load affiliate config:', error);
    }
  };

  const generateAffiliateLink = (provider: 'amazon' | 'audible', asin: string): string => {
    if (!affiliateConfig) return '#';
    const tag = provider === 'amazon' ? affiliateConfig.amazon.tag : affiliateConfig.audible.tag;
    
    if (provider === 'amazon') {
      return `https://www.amazon.com/dp/${asin}?tag=${tag}`;
    } else {
      return `https://www.audible.com/pd/${asin}?tag=${tag}`;
    }
  };

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    books.forEach(book => {
      (book.micro_journey_tags || []).forEach(tag => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      if (searchTerm && !book.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !book.author.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      
      // Foundation filter includes primary OR related foundations
      if (foundationFilter !== 'all') {
        const hasFoundation = book.foundation === foundationFilter || 
          (book.related_foundations && book.related_foundations.includes(foundationFilter));
        if (!hasFoundation) {
          return false;
        }
      }
      
      if (vibeFilter !== 'all' && book.vibe_level !== vibeFilter) {
        return false;
      }
      if (priorityFilter !== 'all' && book.priority_level !== priorityFilter) {
        return false;
      }
      if (tagFilter !== 'all' && !(book.micro_journey_tags || []).includes(tagFilter)) {
        return false;
      }
      return true;
    });
  }, [books, searchTerm, foundationFilter, vibeFilter, priorityFilter, tagFilter]);

  const foundations = useMemo(() => {
    const foundationSet = new Set<string>();
    books.forEach(book => {
      foundationSet.add(book.foundation);
      (book.related_foundations || []).forEach(f => foundationSet.add(f));
    });
    return Array.from(foundationSet).sort();
  }, [books]);

  const toggleCoverVisibility = (bookId: string) => {
    setVisibleCovers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(bookId)) {
        newSet.delete(bookId);
      } else {
        newSet.add(bookId);
      }
      return newSet;
    });
  };

  const toggleTagsExpanded = (bookId: string) => {
    setExpandedTags(prev => {
      const newSet = new Set(prev);
      if (newSet.has(bookId)) {
        newSet.delete(bookId);
      } else {
        newSet.add(bookId);
      }
      return newSet;
    });
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
  };

  const handleSaveEdit = async (updates: any) => {
    if (!editingBook) return;

    try {
      const response = await fetch('/api/admin/books/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingBook.id,
          ...updates
        })
      });

      if (response.ok) {
        await loadBooks();
        setEditingBook(null);
      }
    } catch (error) {
      console.error('Failed to update book:', error);
      throw error;
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"?`)) return;

    try {
      const response = await fetch(`/api/admin/books/delete?id=${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        loadBooks();
      }
    } catch (error) {
      console.error('Failed to delete book:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Library Overview
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              {filteredBooks.length} of {books.length} books shown
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={loadBooks}
            disabled={isLoading}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search books..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-coral-500 focus:border-transparent"
            />
          </div>

          <select
            value={foundationFilter}
            onChange={(e) => setFoundationFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-coral-500 focus:border-transparent"
          >
            <option value="all">All Foundations</option>
            {foundations.map(f => (
              <option key={f} value={f}>{capitalizeFoundation(f)}</option>
            ))}
          </select>

          <select
            value={vibeFilter}
            onChange={(e) => setVibeFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-coral-500 focus:border-transparent"
          >
            <option value="all">All Vibes</option>
            <option value="chill">Chill</option>
            <option value="bold">Bold</option>
            <option value="wild">Wild</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-coral-500 focus:border-transparent"
          >
            <option value="all">All Priorities</option>
            <option value="primary">Primary</option>
            <option value="secondary">Secondary</option>
            <option value="tertiary">Tertiary</option>
          </select>

          <select
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-coral-500 focus:border-transparent"
          >
            <option value="all">All Micro-Journeys</option>
            {allTags.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Books Grid */}
      {isLoading ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-coral-500 mx-auto mb-4"></div>
          <p className="text-sm text-gray-600">Loading books...</p>
        </div>
      ) : filteredBooks.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-600">No books found. Use the Build AI tab to research and add books.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => {
            const isCoverVisible = visibleCovers.has(book.id);
            const isHighlighted = highlightedBookId === book.id;
            const tagsExpanded = expandedTags.has(book.id);
            const hasTags = book.micro_journey_tags && book.micro_journey_tags.length > 0;
            const hasRelated = book.related_foundations && book.related_foundations.length > 0;
            
            return (
              <div
                key={book.id}
                ref={(el) => { bookRefs.current[book.id] = el; }}
                className={`bg-white rounded-lg border shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col ${
                  isHighlighted 
                    ? 'border-coral-500 ring-4 ring-coral-100' 
                    : 'border-gray-200'
                }`}
              >
                {/* Cover Image (optional) */}
                {book.cover_image_url && isCoverVisible && (
                  <div className="aspect-[3/4] bg-gray-100 relative flex-shrink-0">
                    <img
                      src={book.cover_image_url}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Content Area - Grows to fill space */}
                <div className="flex-1 flex flex-col p-4">
                  {/* Foundation Badges - Primary + Related */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    <Badge variant="foundation">
                      🎯 {book.foundation}
                    </Badge>
                    {hasRelated && book.related_foundations.map(relatedFoundation => (
                      <Badge 
                        key={relatedFoundation} 
                        variant="outline"
                        className="text-xs border-teal-300 text-teal-700"
                      >
                        🔗 {relatedFoundation}
                      </Badge>
                    ))}
                    <Badge variant="vibe">
                      {book.vibe_level}
                    </Badge>
                    <Badge variant="priority">
                      {book.priority_level}
                    </Badge>
                  </div>

                  {/* Title & Author */}
                  <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">by {book.author}</p>

                  {/* Content Badges */}
                  {book.content_badges && book.content_badges.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {book.content_badges.map((badgeValue) => {
                        const badge = CONTENT_BADGES.find(b => b.value === badgeValue);
                        if (!badge) return null;
                        const Icon = badge.icon;
                        return (
                          <span
                            key={badgeValue}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${badge.color}`}
                          >
                            <Icon className="w-3 h-3" />
                            {badge.label}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {/* Micro-Journey Tags - COLLAPSIBLE DROPDOWN */}
                  {hasTags && (
                    <div className="mb-3">
                      <button
                        onClick={() => toggleTagsExpanded(book.id)}
                        className="flex items-center gap-1.5 text-xs font-medium text-gray-700 hover:text-coral-600 transition-colors"
                      >
                        <Tag className="w-3.5 h-3.5" />
                        <span>{book.micro_journey_tags.length} tag{book.micro_journey_tags.length !== 1 ? 's' : ''}</span>
                        {tagsExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>
                      
                      {tagsExpanded && (
                        <div className="flex flex-wrap gap-1 mt-2 pl-5">
                          {book.micro_journey_tags.map((tag) => (
                            <Badge key={tag} variant="tag" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Spacer - pushes bottom section down */}
                  <div className="flex-1"></div>
                </div>

                {/* Bottom Section - Always at bottom */}
                <div className="mt-auto border-t border-gray-200 p-4">
                  {/* Rating */}
                  <div className="flex items-center justify-between mb-3">
                    {book.rating ? (
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          <span className="text-sm font-medium">{book.rating}</span>
                        </div>
                        {book.review_count && (
                          <span className="text-xs text-gray-500">
                            ({book.review_count.toLocaleString()})
                          </span>
                        )}
                      </div>
                    ) : (
                      <div></div>
                    )}

                    {/* Links */}
                    <div className="flex items-center gap-2">
                      <a
                        href={affiliateConfig ? generateAffiliateLink('amazon', book.asin) : `https://www.amazon.com/dp/${book.asin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Amazon
                      </a>
                      {book.audible_available && book.audible_asin && (
                        <a
                          href={affiliateConfig ? generateAffiliateLink('audible', book.audible_asin) : `https://www.audible.com/pd/${book.audible_asin}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
                        >
                          <Headphones className="w-3 h-3" />
                          Audible
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    {book.cover_image_url && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toggleCoverVisibility(book.id)}
                        title={isCoverVisible ? 'Hide Cover' : 'Show Cover'}
                        className="flex items-center justify-center"
                      >
                        {isCoverVisible ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(book)}
                      className="flex-1 flex items-center justify-center"
                    >
                      <Edit2 className="w-3.5 h-3.5 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(book.id, book.title)}
                      className="text-red-600 hover:bg-red-50 flex items-center justify-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editingBook && (
        <BookEditorModal
          initialData={editingBook}
          onClose={() => setEditingBook(null)}
          onSave={handleSaveEdit}
          mode="edit"
        />
      )}
    </div>
  );
}
