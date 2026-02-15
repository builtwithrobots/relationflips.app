// File: app/rfadmin/question-mgmt/components/browse-tab.tsx
// Created: 2024-12-23
// Version: 1.6.0
// Last Version: 1.5.0
// RelationFlips™ - Question Browser Orchestrator
// CHANGES v1.6.0: Added batch edit modal for bulk field updates on selected questions

'use client';

import { useState, useEffect, useMemo } from 'react';
import { QuestionStatsHeader } from './browse/question-stats-header';
import { QuestionFilters } from './browse/question-filters';
import { BulkActionsBar } from './browse/bulk-actions-bar';
import { QuestionTable } from './browse/question-table';
import { PaginationControls } from './browse/pagination-controls';
import { QuestionEditorModal } from './editing/question-editor-modal';
import { BatchEditModal } from './browse/batch-edit-modal';

interface Question {
  id: string;
  question_text: string;
  foundation: string;
  vibe: string;
  directed: string | null;
  character_count: number;
  combo_key: string | null;
  relationship_stage: string[] | null;
  question_type: string;
  created_at: string;
  template_if_directed: string | null;
  is_sandbox_curated?: boolean;
  content_status?: string;
  why_it_matters?: string;
}

interface RelationshipStage {
  id: string;
  display_name: string;
  is_active: boolean;
  sort_order: number;
}

export function BrowseTab() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [allRelationshipStages, setAllRelationshipStages] = useState<RelationshipStage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [showBatchEditModal, setShowBatchEditModal] = useState(false);
  
  // Column widths
  const [columnWidths, setColumnWidths] = useState({
    checkbox: 50,
    edit: 80,
    question: 400,
    why_it_matters: 300,
    type: 120,
    foundation: 150,
    vibe: 100,
    chars: 80,
    stages: 150,
    created: 120,
    actions: 80
  });
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [conditionFilter, setConditionFilter] = useState('live'); // live, beta, inactive
  const [foundationFilter, setFoundationFilter] = useState('all');
  const [vibeFilter, setVibeFilter] = useState('all');
  const [directedFilter, setDirectedFilter] = useState('all');
  const [relationshipStageFilter, setRelationshipStageFilter] = useState('all');
  const [dateFromFilter, setDateFromFilter] = useState('');
  const [dateToFilter, setDateToFilter] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(25);

  // Load questions and relationship stages on mount
  useEffect(() => {
    loadQuestions();
    loadRelationshipStages();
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

  const loadRelationshipStages = async () => {
    try {
      const response = await fetch('/api/admin/relationship-stages');
      const data = await response.json();
      setAllRelationshipStages(data.stages || []);
    } catch (error) {
      console.error('Failed to load relationship stages:', error);
    }
  };

  // Filter questions
  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      // Condition filter (Live/Beta/Inactive)
      if (conditionFilter === 'live') {
        // Live = published AND NOT sandbox beta
        if (q.content_status !== 'published' || q.is_sandbox_curated === true) {
          return false;
        }
      } else if (conditionFilter === 'beta') {
        // Beta = sandbox curated (regardless of content_status)
        if (!q.is_sandbox_curated) {
          return false;
        }
      } else if (conditionFilter === 'inactive') {
        // Inactive = NOT published (draft, archived, etc.)
        if (q.content_status === 'published') {
          return false;
        }
      }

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

      // Relationship stage filter (array contains check)
      if (relationshipStageFilter !== 'all') {
        if (!q.relationship_stage || !q.relationship_stage.includes(relationshipStageFilter)) {
          return false;
        }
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
  }, [questions, searchTerm, conditionFilter, foundationFilter, vibeFilter, directedFilter, relationshipStageFilter, dateFromFilter, dateToFilter]);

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

  // Use API-fetched stages for filter (active only, sorted)
  const availableRelationshipStages = useMemo(() => {
    return allRelationshipStages
      .filter(stage => stage.is_active)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map(stage => ({ id: stage.id, name: stage.display_name }));
  }, [allRelationshipStages]);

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

  const handleBatchEdit = async (updates: Record<string, any>) => {
    if (selectedIds.size === 0) return;

    try {
      const response = await fetch('/api/admin/questions/batch-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionIds: Array.from(selectedIds),
          updates,
        })
      });

      if (response.ok) {
        const data = await response.json();
        console.log(`✅ Batch updated ${data.updated_count} questions`);
        clearSelection();
        loadQuestions();
      } else {
        throw new Error('Batch update failed');
      }
    } catch (error) {
      console.error('Failed to batch edit:', error);
      throw error;
    }
  };

  const clearDateFilters = () => {
    setDateFromFilter('');
    setDateToFilter('');
  };

  // Column resize handler
  const handleColumnResize = (column: keyof typeof columnWidths, delta: number) => {
    setColumnWidths(prev => ({
      ...prev,
      [column]: Math.max(50, prev[column] + delta)
    }));
  };

  return (
    <div className="space-y-6">
      {/* Sticky Header Section */}
      <div className="sticky top-0 z-10 bg-gray-50 pb-4 -mx-6 px-6 pt-6 -mt-6">
        <QuestionStatsHeader
          totalCount={questions.length}
          filteredCount={filteredQuestions.length}
          missingComboKeyCount={questions.filter(q => !q.combo_key).length}
          isLoading={isLoading}
          onRefresh={loadQuestions}
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={(value) => {
            setItemsPerPage(value);
            setCurrentPage(1); // Reset to first page when changing page size
          }}
        />
      </div>

      <QuestionFilters
        searchTerm={searchTerm}
        conditionFilter={conditionFilter}
        foundationFilter={foundationFilter}
        vibeFilter={vibeFilter}
        directedFilter={directedFilter}
        relationshipStageFilter={relationshipStageFilter}
        dateFromFilter={dateFromFilter}
        dateToFilter={dateToFilter}
        onSearchChange={setSearchTerm}
        onConditionChange={setConditionFilter}
        onFoundationChange={setFoundationFilter}
        onVibeChange={setVibeFilter}
        onDirectedChange={setDirectedFilter}
        onRelationshipStageChange={setRelationshipStageFilter}
        onDateFromChange={setDateFromFilter}
        onDateToChange={setDateToFilter}
        onClearDates={clearDateFilters}
        availableFoundations={availableFoundations}
        availableVibes={availableVibes}
        availableRelationshipStages={availableRelationshipStages}
      />

      <BulkActionsBar
        selectedCount={selectedIds.size}
        onDelete={handleBulkDelete}
        onBatchEdit={() => setShowBatchEditModal(true)}
      />

      <QuestionTable
        questions={paginatedQuestions}
        selectedIds={selectedIds}
        columnWidths={columnWidths}
        onToggleSelect={toggleSelect}
        onToggleSelectAll={() => toggleSelectAll(paginatedQuestions.map(q => q.id))}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onColumnResize={handleColumnResize}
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

      {/* Batch Edit Modal */}
      {showBatchEditModal && (
        <BatchEditModal
          selectedCount={selectedIds.size}
          onClose={() => setShowBatchEditModal(false)}
          onApply={handleBatchEdit}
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
