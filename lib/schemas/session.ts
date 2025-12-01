// File: lib/schemas/session.ts
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - Session data validation schemas

import { z } from 'zod';

/**
 * FlipSession creation validation
 */
export const createSessionSchema = z.object({
  hostName: z.string()
    .min(1, 'Host name is required')
    .max(30, 'Name too long'),
  guestName: z.string()
    .min(1, 'Guest name is required')
    .max(30, 'Name too long'),
  deckType: z.enum(['universal', 'foundation', 'lifeStage']),
  foundationId: z.string().uuid().optional(),
  lifeStageId: z.string().uuid().optional(),
});

/**
 * Question vote validation
 */
export const questionVoteSchema = z.object({
  questionId: z.string().uuid(),
  sessionId: z.string().uuid(),
  userId: z.string().min(1),
  voteType: z.enum(['skip', 'keep', 'favorite']),
});

/**
 * VibeCheck validation (1-10 intensity scale)
 */
export const vibeCheckSchema = z.object({
  sessionId: z.string().uuid(),
  currentVibe: z.number().int().min(1).max(10),
  desiredVibe: z.number().int().min(1).max(10).optional(),
});

/**
 * Session progress validation
 */
export const sessionProgressSchema = z.object({
  sessionId: z.string().uuid(),
  currentQuestionIndex: z.number().int().min(0),
  totalQuestions: z.number().int().min(1),
  completedAt: z.string().datetime().optional(),
});

/**
 * Voice transcription validation
 */
export const voiceTranscriptionSchema = z.object({
  sessionId: z.string().uuid(),
  audioData: z.string().min(1, 'Audio data required'),
  speaker: z.enum(['host', 'guest']),
  duration: z.number().positive(),
});

/**
 * AI Insight request validation
 */
export const insightRequestSchema = z.object({
  sessionId: z.string().uuid(),
  analysisType: z.enum(['relationship', 'communication', 'foundation', 'custom']),
  customPrompt: z.string().max(500).optional(),
});

// Type inference
export type CreateSession = z.infer<typeof createSessionSchema>;
export type QuestionVote = z.infer<typeof questionVoteSchema>;
export type VibeCheck = z.infer<typeof vibeCheckSchema>;
export type SessionProgress = z.infer<typeof sessionProgressSchema>;
export type VoiceTranscription = z.infer<typeof voiceTranscriptionSchema>;
export type InsightRequest = z.infer<typeof insightRequestSchema>;
