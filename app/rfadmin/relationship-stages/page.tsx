// File: app/rfadmin/relationship-stages/page.tsx
// Created: 2026-01-03
// Version: 1.3.0
// Last Version: 1.2.1
// RelationFlips™ - Relationship Stages Management Interface
// CHANGES v1.3.0: Added visual color picker alongside hex input

'use client';

import { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, AlertTriangle, Check, X, Loader2,
  // Dating icons
  Heart, Sparkles, Users, MessageCircle, Coffee, Smile,
  // Serious/Exclusive icons
  HeartHandshake, Link, UserCheck, Lock, Key,
  // Engaged icons
  Gem, CircleDot, Calendar, Bell,
  // Newlywed icons
  Gift, PartyPopper, Cake, GlassWater, Home,
  // Established icons
  Anchor, Shield, TreeDeciduous, Building, Award,
  // Long-Term icons
  TreePine, Infinity, Mountain, Crown, Landmark, Medal,
  // Parents icons
  Baby, HandHeart,
  // Empty Nest icons
  Bird, Flower2, Sunrise, Compass, Plane, BookOpen,
  // Crisis/Recovery icons
  Wrench, HeartPulse, LifeBuoy, TrendingUp, RefreshCw,
  // Universal icons
  Globe, Star, Circle, CheckCircle, Layers,
  LucideIcon
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface RelationshipStage {
  id: string;
  display_name: string;
  description: string;
  sort_order: number;
  icon: string;
  color: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface UsageStats {
  in_questions: number;
  in_books: number;
  total_usage: number;
  can_delete: boolean;
}

// Icon mapping
const ICON_MAP: Record<string, LucideIcon> = {
  // Dating
  'Heart': Heart,
  'Sparkles': Sparkles,
  'Users': Users,
  'MessageCircle': MessageCircle,
  'Coffee': Coffee,
  'Smile': Smile,
  // Serious/Exclusive
  'HeartHandshake': HeartHandshake,
  'Link': Link,
  'UserCheck': UserCheck,
  'Lock': Lock,
  'Key': Key,
  // Engaged
  'Gem': Gem,
  'CircleDot': CircleDot,
  'Calendar': Calendar,
  'Bell': Bell,
  // Newlywed
  'Gift': Gift,
  'PartyPopper': PartyPopper,
  'Cake': Cake,
  'GlassWater': GlassWater,
  'Home': Home,
  // Established
  'Anchor': Anchor,
  'Shield': Shield,
  'TreeDeciduous': TreeDeciduous,
  'Building': Building,
  'Award': Award,
  // Long-Term
  'TreePine': TreePine,
  'Infinity': Infinity,
  'Mountain': Mountain,
  'Crown': Crown,
  'Landmark': Landmark,
  'Medal': Medal,
  // Parents
  'Baby': Baby,
  'HandHeart': HandHeart,
  // Empty Nest
  'Bird': Bird,
  'Flower2': Flower2,
  'Sunrise': Sunrise,
  'Compass': Compass,
  'Plane': Plane,
  'BookOpen': BookOpen,
  // Crisis/Recovery
  'Wrench': Wrench,
  'HeartPulse': HeartPulse,
  'LifeBuoy': LifeBuoy,
  'TrendingUp': TrendingUp,
  'RefreshCw': RefreshCw,
  // Universal
  'Globe': Globe,
  'Star': Star,
  'Circle': Circle,
  'CheckCircle': CheckCircle,
  'Layers': Layers,
};

const ICON_OPTIONS = [
  // Dating (6)
  { value: 'Heart', label: 'Heart', icon: Heart, category: 'Dating' },
  { value: 'Sparkles', label: 'Sparkles', icon: Sparkles, category: 'Dating' },
  { value: 'Users', label: 'Users', icon: Users, category: 'Dating' },
  { value: 'MessageCircle', label: 'Message Circle', icon: MessageCircle, category: 'Dating' },
  { value: 'Coffee', label: 'Coffee', icon: Coffee, category: 'Dating' },
  { value: 'Smile', label: 'Smile', icon: Smile, category: 'Dating' },
  
  // Serious/Exclusive (5)
  { value: 'HeartHandshake', label: 'Heart Handshake', icon: HeartHandshake, category: 'Serious' },
  { value: 'Link', label: 'Link', icon: Link, category: 'Serious' },
  { value: 'UserCheck', label: 'User Check', icon: UserCheck, category: 'Serious' },
  { value: 'Lock', label: 'Lock', icon: Lock, category: 'Serious' },
  { value: 'Key', label: 'Key', icon: Key, category: 'Serious' },
  
  // Engaged (4)
  { value: 'Gem', label: 'Gem', icon: Gem, category: 'Engaged' },
  { value: 'CircleDot', label: 'Ring/Circle', icon: CircleDot, category: 'Engaged' },
  { value: 'Calendar', label: 'Calendar', icon: Calendar, category: 'Engaged' },
  { value: 'Bell', label: 'Bell', icon: Bell, category: 'Engaged' },
  
  // Newlywed (5)
  { value: 'Gift', label: 'Gift', icon: Gift, category: 'Newlywed' },
  { value: 'PartyPopper', label: 'Party Popper', icon: PartyPopper, category: 'Newlywed' },
  { value: 'Cake', label: 'Cake', icon: Cake, category: 'Newlywed' },
  { value: 'GlassWater', label: 'Toast/Glass', icon: GlassWater, category: 'Newlywed' },
  { value: 'Home', label: 'Home', icon: Home, category: 'Newlywed' },
  
  // Established (5)
  { value: 'Anchor', label: 'Anchor', icon: Anchor, category: 'Established' },
  { value: 'Shield', label: 'Shield', icon: Shield, category: 'Established' },
  { value: 'TreeDeciduous', label: 'Tree', icon: TreeDeciduous, category: 'Established' },
  { value: 'Building', label: 'Building', icon: Building, category: 'Established' },
  { value: 'Award', label: 'Award', icon: Award, category: 'Established' },
  
  // Long-Term (6)
  { value: 'TreePine', label: 'Pine Tree', icon: TreePine, category: 'Long-Term' },
  { value: 'Infinity', label: 'Infinity', icon: Infinity, category: 'Long-Term' },
  { value: 'Mountain', label: 'Mountain', icon: Mountain, category: 'Long-Term' },
  { value: 'Crown', label: 'Crown', icon: Crown, category: 'Long-Term' },
  { value: 'Landmark', label: 'Landmark', icon: Landmark, category: 'Long-Term' },
  { value: 'Medal', label: 'Medal', icon: Medal, category: 'Long-Term' },
  
  // Parents (2)
  { value: 'Baby', label: 'Baby', icon: Baby, category: 'Parents' },
  { value: 'HandHeart', label: 'Hand Heart', icon: HandHeart, category: 'Parents' },
  
  // Empty Nest (6)
  { value: 'Bird', label: 'Bird', icon: Bird, category: 'Empty Nest' },
  { value: 'Flower2', label: 'Flower', icon: Flower2, category: 'Empty Nest' },
  { value: 'Sunrise', label: 'Sunrise', icon: Sunrise, category: 'Empty Nest' },
  { value: 'Compass', label: 'Compass', icon: Compass, category: 'Empty Nest' },
  { value: 'Plane', label: 'Plane', icon: Plane, category: 'Empty Nest' },
  { value: 'BookOpen', label: 'Book Open', icon: BookOpen, category: 'Empty Nest' },
  
  // Crisis/Recovery (5)
  { value: 'Wrench', label: 'Wrench', icon: Wrench, category: 'Crisis' },
  { value: 'HeartPulse', label: 'Heart Pulse', icon: HeartPulse, category: 'Crisis' },
  { value: 'LifeBuoy', label: 'Life Buoy', icon: LifeBuoy, category: 'Crisis' },
  { value: 'TrendingUp', label: 'Trending Up', icon: TrendingUp, category: 'Crisis' },
  { value: 'RefreshCw', label: 'Refresh', icon: RefreshCw, category: 'Crisis' },
  
  // Universal (5)
  { value: 'Globe', label: 'Globe', icon: Globe, category: 'Universal' },
  { value: 'Star', label: 'Star', icon: Star, category: 'Universal' },
  { value: 'Circle', label: 'Circle', icon: Circle, category: 'Universal' },
  { value: 'CheckCircle', label: 'Check Circle', icon: CheckCircle, category: 'Universal' },
  { value: 'Layers', label: 'Layers', icon: Layers, category: 'Universal' },
];

export default function RelationshipStagesPage() {
  const [stages, setStages] = useState<RelationshipStage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingStage, setEditingStage] = useState<RelationshipStage | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [usageStats, setUsageStats] = useState<Record<string, UsageStats>>({});

  useEffect(() => {
    loadStages();
  }, []);

  const loadStages = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/relationship-stages?include_inactive=true');
      const data = await response.json();
      setStages(data.stages || []);
      
      // Load usage stats for all stages
      const stats: Record<string, UsageStats> = {};
      for (const stage of data.stages || []) {
        const usageResponse = await fetch(`/api/admin/relationship-stages/usage?stage_id=${stage.id}`);
        const usageData = await usageResponse.json();
        stats[stage.id] = usageData.usage;
      }
      setUsageStats(stats);
    } catch (error) {
      console.error('Failed to load stages:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = () => {
    setIsCreating(true);
    setEditingStage({
      id: '',
      display_name: '',
      description: '',
      sort_order: (Math.max(...stages.map(s => s.sort_order), 0) + 1),
      icon: 'Heart',
      color: '#ff6f61',
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
  };

  const handleEdit = (stage: RelationshipStage) => {
    setIsCreating(false);
    setEditingStage({ ...stage });
  };

  const handleDelete = async (stage: RelationshipStage) => {
    const usage = usageStats[stage.id];
    
    if (!usage?.can_delete) {
      alert(`Cannot delete "${stage.display_name}" - it's in use by ${usage.in_questions} questions and ${usage.in_books} books`);
      return;
    }

    if (!confirm(`Delete "${stage.display_name}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/relationship-stages?stage_id=${stage.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await loadStages();
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to delete stage');
      }
    } catch (error) {
      console.error('Failed to delete stage:', error);
      alert('Failed to delete stage');
    }
  };

  const handleSave = async () => {
    if (!editingStage) return;

    // Validation
    if (!editingStage.id.trim()) {
      alert('Stage ID is required (lowercase, hyphenated)');
      return;
    }
    if (!editingStage.display_name.trim()) {
      alert('Display name is required');
      return;
    }
    if (!/^[a-z-]+$/.test(editingStage.id)) {
      alert('Stage ID must be lowercase letters and hyphens only');
      return;
    }

    try {
      const method = isCreating ? 'POST' : 'PUT';
      const response = await fetch('/api/admin/relationship-stages', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingStage)
      });

      if (response.ok) {
        setEditingStage(null);
        setIsCreating(false);
        await loadStages();
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to save stage');
      }
    } catch (error) {
      console.error('Failed to save stage:', error);
      alert('Failed to save stage');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-coral-500 mx-auto mb-4" />
          <p className="text-gray-600">Loading relationship stages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Relationship Stages
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Manage life stage taxonomy used by questions and books
              </p>
            </div>
            <Button onClick={handleCreate}>
              <Plus className="w-4 h-4 mr-2" />
              Add New Stage
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Usage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {stages.map((stage) => {
                const usage = usageStats[stage.id] || { in_questions: 0, in_books: 0, total_usage: 0, can_delete: true };
                const IconComponent = ICON_MAP[stage.icon] || Heart;
                
                return (
                  <tr key={stage.id} className={!stage.is_active ? 'bg-gray-50 opacity-60' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <IconComponent className="w-5 h-5" style={{ color: stage.color }} />
                        <span className="font-medium text-gray-900">{stage.display_name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <code className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {stage.id}
                      </code>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600 max-w-md">{stage.description}</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">
                        <div className="text-gray-900">{usage.in_questions} questions</div>
                        <div className="text-gray-600">{usage.in_books} books</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {stage.is_active ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <Check className="w-3 h-3 mr-1" />
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          <X className="w-3 h-3 mr-1" />
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleEdit(stage)}
                        className="text-coral-600 hover:text-coral-700 mr-3"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(stage)}
                        disabled={!usage.can_delete}
                        className="text-red-600 hover:text-red-700 disabled:opacity-30 disabled:cursor-not-allowed"
                        title={!usage.can_delete ? `In use by ${usage.total_usage} items` : 'Delete stage'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit/Create Modal */}
      {editingStage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {isCreating ? 'Add New Stage' : 'Edit Stage'}
              </h2>
              <button
                onClick={() => {
                  setEditingStage(null);
                  setIsCreating(false);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {/* ID */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Stage ID *
                  <span className="text-xs text-gray-500 font-normal ml-2">
                    (lowercase, hyphenated, cannot be changed after creation)
                  </span>
                </label>
                <input
                  type="text"
                  value={editingStage.id}
                  onChange={(e) => setEditingStage({ ...editingStage, id: e.target.value.toLowerCase().replace(/[^a-z-]/g, '') })}
                  disabled={!isCreating}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 disabled:bg-gray-50"
                  placeholder="second-marriage"
                />
              </div>

              {/* Display Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Display Name *
                </label>
                <input
                  type="text"
                  value={editingStage.display_name}
                  onChange={(e) => setEditingStage({ ...editingStage, display_name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500"
                  placeholder="Second Marriage"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={editingStage.description}
                  onChange={(e) => setEditingStage({ ...editingStage, description: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500"
                  placeholder="Remarried, blending families"
                />
              </div>

              {/* Icon & Color */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Icon
                  </label>
                  <select
                    value={editingStage.icon}
                    onChange={(e) => setEditingStage({ ...editingStage, icon: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500"
                  >
                    {ICON_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                    Preview: 
                    {(() => {
                      const PreviewIcon = ICON_MAP[editingStage.icon] || Heart;
                      return <PreviewIcon className="w-5 h-5" style={{ color: editingStage.color }} />;
                    })()}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Color
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={editingStage.color}
                      onChange={(e) => setEditingStage({ ...editingStage, color: e.target.value })}
                      className="h-10 w-16 rounded-lg border border-gray-300 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={editingStage.color}
                      onChange={(e) => setEditingStage({ ...editingStage, color: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 font-mono text-sm"
                      placeholder="#ff6f61"
                    />
                  </div>
                </div>
              </div>

              {/* Sort Order */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sort Order
                </label>
                <input
                  type="number"
                  value={editingStage.sort_order}
                  onChange={(e) => setEditingStage({ ...editingStage, sort_order: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500"
                  min="1"
                />
              </div>

              {/* Active Toggle */}
              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingStage.is_active}
                    onChange={(e) => setEditingStage({ ...editingStage, is_active: e.target.checked })}
                    className="w-4 h-4 text-coral-600 border-gray-300 rounded focus:ring-coral-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Active (visible in dropdowns)
                  </span>
                </label>
              </div>

              {!isCreating && usageStats[editingStage.id] && (
                <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <p className="font-medium mb-1">Currently in use:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>{usageStats[editingStage.id].in_questions} questions</li>
                        <li>{usageStats[editingStage.id].in_books} books</li>
                      </ul>
                      <p className="mt-2 text-xs">
                        Deactivating will hide this stage from new selections but preserve existing data.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setEditingStage(null);
                  setIsCreating(false);
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleSave}>
                {isCreating ? 'Create Stage' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
