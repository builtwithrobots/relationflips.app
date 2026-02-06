// File: config/foundations.ts
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - 12 Relationship Foundations Configuration

import {
  Shield,
  ShieldCheck,
  MessageCircle,
  Eye,
  HeartHandshake,
  Heart,
  Award,
  Compass,
  Target,
  Sparkles,
  Smile,
  Telescope,
  Lightbulb,
} from 'lucide-react';

export type FoundationKey =
  | 'trust'
  | 'safety'
  | 'integrity'
  | 'communication'
  | 'honesty'
  | 'emotional_intelligence'
  | 'intimacy'
  | 'respect'
  | 'boundaries'
  | 'playfulness'
  | 'humor'
  | 'vision';

export type FoundationCategory =
  | 'Security & Reliability'
  | 'Expression & Connection'
  | 'Intimacy & Bonding'
  | 'Development & Joy';

export interface Foundation {
  name: string;
  color: string;
  gradient: string;
  bgGradient: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  category: FoundationCategory;
  description: string;
}

export const foundationConfig: Record<FoundationKey, Foundation> = {
  // ==========================================
  // SECURITY & RELIABILITY
  // ==========================================
  trust: {
    name: 'Trust',
    color: '#059669',
    gradient: 'from-emerald-600 to-green-700',
    bgGradient: 'bg-gradient-to-br from-emerald-600 to-green-700',
    icon: Shield,
    accent: '#10b981',
    category: 'Security & Reliability',
    description: 'Building reliability and emotional safety',
  },
  safety: {
    name: 'Safety',
    color: '#1e3a8a',
    gradient: 'from-blue-800 to-blue-950',
    bgGradient: 'bg-gradient-to-br from-blue-800 to-blue-950',
    icon: ShieldCheck,
    accent: '#2563eb',
    category: 'Security & Reliability',
    description: 'Creating secure emotional environments',
  },
  integrity: {
    name: 'Integrity',
    color: '#0f766e',
    gradient: 'from-teal-700 to-teal-900',
    bgGradient: 'bg-gradient-to-br from-teal-700 to-teal-900',
    icon: Compass,
    accent: '#14b8a6',
    category: 'Security & Reliability',
    description: 'Alignment between values and actions',
  },

  // ==========================================
  // EXPRESSION & CONNECTION
  // ==========================================
  communication: {
    name: 'Communication',
    color: '#ff6f61',
    gradient: 'from-orange-500 to-red-500',
    bgGradient: 'bg-gradient-to-br from-orange-500 to-red-500',
    icon: MessageCircle,
    accent: '#fb7185',
    category: 'Expression & Connection',
    description: 'Effective dialogue and active listening',
  },
  honesty: {
    name: 'Honesty',
    color: '#eab308',
    gradient: 'from-yellow-500 to-amber-600',
    bgGradient: 'bg-gradient-to-br from-yellow-500 to-amber-600',
    icon: Eye,
    accent: '#fbbf24',
    category: 'Expression & Connection',
    description: 'Practicing authenticity and transparency',
  },
  emotional_intelligence: {
    name: 'Emotional Intelligence',
    color: '#0891b2',
    gradient: 'from-cyan-600 to-blue-700',
    bgGradient: 'bg-gradient-to-br from-cyan-600 to-blue-700',
    icon: Lightbulb,
    accent: '#06b6d4',
    category: 'Expression & Connection',
    description: 'Awareness and regulation of emotions',
  },

  // ==========================================
  // INTIMACY & BONDING
  // ==========================================
  intimacy: {
    name: 'Intimacy',
    color: '#ec4899',
    gradient: 'from-pink-500 to-pink-700',
    bgGradient: 'bg-gradient-to-br from-pink-500 to-pink-700',
    icon: Heart,
    accent: '#f472b6',
    category: 'Intimacy & Bonding',
    description: 'Deepening emotional and physical connection',
  },
  respect: {
    name: 'Respect',
    color: '#78350f',
    gradient: 'from-amber-900 to-yellow-900',
    bgGradient: 'bg-gradient-to-br from-amber-900 to-yellow-900',
    icon: Award,
    accent: '#92400e',
    category: 'Intimacy & Bonding',
    description: 'Honoring differences and individual worth',
  },
  boundaries: {
    name: 'Boundaries',
    color: '#7c3aed',
    gradient: 'from-violet-600 to-purple-700',
    bgGradient: 'bg-gradient-to-br from-violet-600 to-purple-700',
    icon: Target,
    accent: '#a855f7',
    category: 'Intimacy & Bonding',
    description: 'Healthy limits and personal space',
  },

  // ==========================================
  // DEVELOPMENT & JOY
  // ==========================================
  playfulness: {
    name: 'Playfulness',
    color: '#e11d48',
    gradient: 'from-rose-600 to-pink-700',
    bgGradient: 'bg-gradient-to-br from-rose-600 to-pink-700',
    icon: Sparkles,
    accent: '#f43f5e',
    category: 'Development & Joy',
    description: 'Maintaining joy and lightness',
  },
  humor: {
    name: 'Humor',
    color: '#84cc16',
    gradient: 'from-lime-500 to-green-600',
    bgGradient: 'bg-gradient-to-br from-lime-500 to-green-600',
    icon: Smile,
    accent: '#a3e635',
    category: 'Development & Joy',
    description: 'Using lightness to navigate challenges',
  },
  vision: {
    name: 'Vision',
    color: '#6366f1',
    gradient: 'from-indigo-500 to-purple-600',
    bgGradient: 'bg-gradient-to-br from-indigo-500 to-purple-600',
    icon: Telescope,
    accent: '#818cf8',
    category: 'Development & Joy',
    description: 'Aligning dreams and future direction',
  },
};

// Helper function to get foundation by key
export function getFoundation(key: FoundationKey): Foundation {
  return foundationConfig[key];
}

// Get all foundations as array
export function getAllFoundations(): Foundation[] {
  return Object.values(foundationConfig);
}

// Get foundations by category
export function getFoundationsByCategory(
  category: FoundationCategory
): Foundation[] {
  return Object.values(foundationConfig).filter(
    (f) => f.category === category
  );
}

// Get foundation keys
export function getFoundationKeys(): FoundationKey[] {
  return Object.keys(foundationConfig) as FoundationKey[];
}
