// File: components/launch-updates/UpdatesFeed.tsx
// Created: 2026-01-30
// Version: 1.0.0
// RelationFlips™ - Updates Feed
// Purpose: Timeline of launch announcements

'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

export interface Update {
  date: string;
  title: string;
  content: string;
  status: 'published' | 'upcoming';
}

export interface UpdatesFeedProps {
  updates: Update[];
}

export function UpdatesFeed({ updates }: UpdatesFeedProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="bg-white rounded-2xl shadow-xl border-2 border-gray-200 overflow-hidden mb-8 mt-8"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-700 to-gray-800 p-6">
        <h2 className="text-2xl font-bold text-white text-center flex items-center justify-center gap-3">
          <Mail className="w-7 h-7" />
          Latest Updates
        </h2>
      </div>

      <div className="p-8 space-y-6">
        {updates.map((update, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
            className={`border-l-4 ${
              update.status === 'published' ? 'border-coral-500' : 'border-gray-300'
            } pl-6 py-2`}
          >
            <div className="flex items-center gap-3 mb-2">
              <span
                className={`text-xs font-bold ${
                  update.status === 'published'
                    ? 'text-coral-600 bg-coral-100'
                    : 'text-gray-600 bg-gray-200'
                } px-3 py-1 rounded-full`}
              >
                {update.date}
              </span>
              <h3 className="font-bold text-gray-900">{update.title}</h3>
            </div>
            <p className="text-gray-600 text-sm">{update.content}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
