// File: app/rfadmin/link-health/components/LinkHealthStats.tsx
// Created: 2026-01-08
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Link Health Statistics Grid

'use client';

import React from 'react';
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import type { Stats } from '../types';

interface LinkHealthStatsProps {
  stats: Stats;
  neverCheckedCount: number;
}

export function LinkHealthStats({ stats, neverCheckedCount }: LinkHealthStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 flex-shrink-0">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Total Books</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</p>
          </div>
          <TrendingUp className="w-8 h-8 text-gray-400" />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Active Links</p>
            <p className="text-3xl font-bold text-green-600 mt-1">{stats.active}</p>
          </div>
          <CheckCircle className="w-8 h-8 text-green-500" />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Broken Links</p>
            <p className="text-3xl font-bold text-red-600 mt-1">{stats.broken}</p>
          </div>
          <XCircle className="w-8 h-8 text-red-500" />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Unavailable</p>
            <p className="text-3xl font-bold text-orange-600 mt-1">{stats.unavailable}</p>
          </div>
          <AlertCircle className="w-8 h-8 text-orange-500" />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Never Checked</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{neverCheckedCount}</p>
          </div>
          <AlertTriangle className="w-8 h-8 text-orange-400" />
        </div>
      </div>
    </div>
  );
}
