// File: app/rfadmin/question-mgmt/components/browse-tab.tsx
// Created: 2024-12-23
// Version: 1.0.4
// Last Version: 1.0.3
// RelationFlips™ - Question Browser Orchestrator
// CHANGES v1.0.4: Changed from server actions to API route fetch calls

'use client';

import { useState, useEffect, useMemo } from 'react';
import { QuestionStatsHeader } from './browse/question-stats-header';
import { QuestionFilters } from './browse/question-filters';
import { BulkActionsBar } from './browse/bulk-actions-bar';
import { QuestionTable } from './browse/question-table';
import { PaginationControls } from './browse/pagination-controls';
import { QuestionEditorModal } from './editing/question-editor-modal';

interface Question {
  id: string;
  question_text: string;
  foundation: string;
  vibe: string;
  directed: string | null;
  character_count: number;
  combo_key: string | null;
  life_stage: string | null;
  question_type: string;
  created_at: string;
  template_if_directed: string | null;
}

export function BrowseTab() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [foundationFilter, setFoundationFilter] = useState('all');
  const [vibeFilter, setVibeFilter] = useState('all');
  const [directedFilter, setDirectedFilter] = useState('all');
  const [lifeStageFilter, setLifeStageFilter] = useState('all');
  const [dateFromFilter, setDateFromFilter] = useState('');
  const [dateToFilter, setDateToFilter] = useState('');
  
  const itemsPerPage = 50;

  // Load questions on mount
  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/questions/browse');
      const data = await response.json();
      setQuestions(data.questions || []);
      console.log(`✅ Loaded ${data.total || data.questions?.length || 0} questions`);
    } catch (error) {
      console.error('Failed to load questions:', error);
      setQuestions([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter questions
  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      // Search filter
      if (searchTerm && !q.question_text.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      
      // Foundation filter
      if (foundationFilter !== 'all' && q.foundation !== foundationFilter) {
        return false;
      }
      
      // Vibe filter
      if (vibeFilter !== 'all' && q.vibe !== vibeFilter) {
        return false;
      }
      
      // Directed filter
      if (directedFilter === 'directed' && q.directed !== 'true') {
        return false;
      }
      if (directedFilter === 'universal' && q.directed === 'true') {
        return false;
      }
      
      // Life stage filter
      if (lifeStageFilter !== 'all' && q.life_stage !== lifeStageFilter) {
        return false;
      }
      
      // Date filters
      if (dateFromFilter && new Date(q.created_at) < new Date(dateFromFilter)) {
        return false;
      }
      if (dateToFilter && new Date(q.created_at) > new Date(dateToFilter)) {
        return false;
      }
      
      return true;
    });
  }, [questions, searchTerm, foundationFilter, vibeFilter, directedFilter, lifeStageFilter, dateFromFilter, dateToFilter]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredQuestions.length]);

  // Pagination
  const totalPages = Math.ceil(filteredQuestions.length / itemsPerPage);
  const paginatedQuestions = filteredQuestions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Selection handlers
  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const toggleSelectAll = (ids: string[]) => {
    const allSelected = ids.every(id => selectedIds.has(id));
    if (allSelected) {
      const newSelected = new Set(selectedIds);
      ids.forEach(id => newSelected.delete(id));
      setSelectedIds(newSelected);
    } else {
      setSelectedIds(new Set([...selectedIds, ...ids]));
    }
  };

  const clearSelection = () => {
    setSelectedIds(new Set());
  };

  // Available filter options
  const availableFoundations = useMemo(() => {
    const foundations = new Set(questions.map(q => q.foundation));
    return Array.from(foundations).sort();
  }, [questions]);

  const availableVibes = useMemo(() => {
    const vibes = new Set(questions.map(q => q.vibe));
    return Array.from(vibes).sort();
  }, [questions]);

  const availableLifeStages = useMemo(() => {
    const stages = new Set(
      questions
        .map(q => q.life_stage)
        .filter((stage): stage is string => stage !== null)
    );
    return Array.from(stages).sort();
  }, [questions]);

  const handleEdit = (question: Question) => {
    setEditingQuestion(question);
  };

  const handleSaveEdit = async (updates: Partial<Question>) => {
    if (!editingQuestion) return;

    try {
      const response = await fetch('/api/admin/questions/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question_id: editingQuestion.id,
          updates,
          edit_reason: 'Manual edit from browse tab',
          ai_assisted: false
        })
      });

      if (response.ok) {
        await loadQuestions();
        setEditingQuestion(null);
      } else {
        throw new Error('Update failed');
      }
    } catch (error) {
      console.error('Failed to save edit:', error);
      throw error;
    }
  };

  const handleDelete = async (questionId: string) => {
    if (!confirm('Delete this question?')) return;

    try {
      const response = await fetch('/api/admin/questions/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId })
      });

      if (response.ok) {
        loadQuestions();
      }
    } catch (error) {
      console.error('Failed to delete question:', error);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (!confirm(`Delete ${selectedIds.size} selected questions?`)) return;

    try {
      const response = await fetch('/api/admin/questions/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionIds: Array.from(selectedIds) })
      });

      if (response.ok) {
        clearSelection();
        loadQuestions();
      }
    } catch (error) {
      console.error('Failed to bulk delete:', error);
    }
  };

  const clearDateFilters = () => {
    setDateFromFilter('');
    setDateToFilter('');
  };

  return (
    <div className="space-y-6">
      <QuestionStatsHeader
        totalCount={questions.length}
        filteredCount={filteredQuestions.length}
        missingComboKeyCount={questions.filter(q => !q.combo_key).length}
        isLoading={isLoading}
        onRefresh={loadQuestions}
      />

      <QuestionFilters
        searchTerm={searchTerm}
        foundationFilter={foundationFilter}
        vibeFilter={vibeFilter}
        directedFilter={directedFilter}
        lifeStageFilter={lifeStageFilter}
        dateFromFilter={dateFromFilter}
        dateToFilter={dateToFilter}
        onSearchChange={setSearchTerm}
        onFoundationChange={setFoundationFilter}
        onVibeChange={setVibeFilter}
        onDirectedChange={setDirectedFilter}
        onLifeStageChange={setLifeStageFilter}
        onDateFromChange={setDateFromFilter}
        onDateToChange={setDateToFilter}
        onClearDates={clearDateFilters}
        availableFoundations={availableFoundations}
        availableVibes={availableVibes}
        availableLifeStages={availableLifeStages}
      />

      <BulkActionsBar
        selectedCount={selectedIds.size}
        onDelete={handleBulkDelete}
      />

      <QuestionTable
        questions={paginatedQuestions}
        selectedIds={selectedIds}
        onToggleSelect={toggleSelect}
        onToggleSelectAll={() => toggleSelectAll(paginatedQuestions.map(q => q.id))}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {totalPages > 1 && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredQuestions.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      )}

      {/* Question Editor Modal */}
      {editingQuestion && (
        <QuestionEditorModal
          question={editingQuestion}
          onClose={() => setEditingQuestion(null)}
          onSave={handleSaveEdit}
        />
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-coral-500 mx-auto"></div>
            <p className="mt-4 text-sm text-gray-600">Loading questions...</p>
          </div>
        </div>
      )}
    </div>
  );
}
