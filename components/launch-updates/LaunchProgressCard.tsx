// File: components/launch-updates/LaunchProgressCard.tsx
// Created: 2026-01-30
// Version: 1.0.0
// RelationFlips™ - Launch Progress Card
// Purpose: Show development progress and timeline

'use client';

import { motion } from 'framer-motion';
import { Rocket, CheckCircle, Code, Bell } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface StatusUpdate {
  title: string;
  description: string;
  status: 'done' | 'in-progress' | 'upcoming';
  icon: LucideIcon;
}

export interface TimelineItem {
  icon: LucideIcon;
  label: string;
  timeframe: string;
  description: string;
  color: string;
}

export interface LaunchProgressCardProps {
  progressPercentage: number;
  statusUpdates: StatusUpdate[];
  timelineItems: TimelineItem[];
}

const statusConfig = {
  done: {
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    iconBgColor: 'bg-green-500',
    badgeBgColor: 'bg-green-100',
    badgeTextColor: 'text-green-600',
    badgeLabel: 'DONE',
  },
  'in-progress': {
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    iconBgColor: 'bg-blue-500',
    badgeBgColor: 'bg-blue-100',
    badgeTextColor: 'text-blue-600',
    badgeLabel: 'IN PROGRESS',
  },
  upcoming: {
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200',
    iconBgColor: 'bg-gray-300',
    badgeBgColor: 'bg-gray-200',
    badgeTextColor: 'text-gray-600',
    badgeLabel: 'UPCOMING',
  },
};

export function LaunchProgressCard({
  progressPercentage,
  statusUpdates,
  timelineItems,
}: LaunchProgressCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-white rounded-2xl shadow-xl border-2 border-coral-200 overflow-hidden mb-8"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-coral-500 to-coral-600 p-6">
        <h2 className="text-2xl font-bold text-white text-center flex items-center justify-center gap-3">
          <Rocket className="w-7 h-7" />
          Launch Progress
        </h2>
      </div>

      <div className="p-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-semibold text-gray-700">Development Status</span>
            <span className="text-sm font-bold text-coral-600">{progressPercentage}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
              className="bg-gradient-to-r from-coral-500 to-coral-600 h-4 rounded-full"
            />
          </div>
        </div>

        {/* Status Updates */}
        <div className="space-y-4 mb-8">
          {statusUpdates.map((update, index) => {
            const config = statusConfig[update.status];
            const Icon = update.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                className={`flex items-start gap-4 p-4 ${config.bgColor} border-2 ${config.borderColor} rounded-xl`}
              >
                <div className={`flex-shrink-0 w-10 h-10 ${config.iconBgColor} rounded-full flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-gray-900">{update.title}</h4>
                    <span className={`text-xs font-semibold ${config.badgeTextColor} ${config.badgeBgColor} px-3 py-1 rounded-full`}>
                      {config.badgeLabel}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{update.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="border-t-2 border-gray-200 pt-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">
            Estimated Timeline
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {timelineItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
                  className="text-center"
                >
                  <div className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{item.label}</h4>
                  <p className="text-sm text-gray-500 mb-1">{item.timeframe}</p>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
