// File: lib/schemas/user.ts
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - User data validation schemas

import { z } from 'zod';

/**
 * User profile validation schema
 */
export const userProfileSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(50, 'First name too long'),
  lastName: z.string().min(1, 'Last name is required').max(50, 'Last name too long'),
  email: z.string().email('Invalid email address'),
  phoneNumber: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number').optional(),
});

/**
 * User preferences validation schema
 */
export const userPreferencesSchema = z.object({
  emailNotifications: z.boolean().default(true),
  smsNotifications: z.boolean().default(false),
  marketingEmails: z.boolean().default(false),
  theme: z.enum(['light', 'dark', 'system']).default('system'),
});

/**
 * Participant name validation (for FlipSessions)
 */
export const participantNameSchema = z.object({
  hostName: z.string()
    .min(1, 'Host name is required')
    .max(30, 'Name too long (30 chars max)')
    .regex(/^[a-zA-Z\s'-]+$/, 'Only letters, spaces, hyphens, and apostrophes allowed'),
  guestName: z.string()
    .min(1, 'Guest name is required')
    .max(30, 'Name too long (30 chars max)')
    .regex(/^[a-zA-Z\s'-]+$/, 'Only letters, spaces, hyphens, and apostrophes allowed'),
});

/**
 * Subscription tier validation
 */
export const subscriptionTierSchema = z.enum(['standard', 'plus', 'pro']);

/**
 * User metadata validation
 */
export const userMetadataSchema = z.object({
  userId: z.string().min(1),
  subscriptionTier: subscriptionTierSchema,
  subscriptionStatus: z.enum(['active', 'canceled', 'expired', 'trial']),
  trialEndsAt: z.string().datetime().optional(),
  subscriptionEndsAt: z.string().datetime().optional(),
});

// Type inference
export type UserProfile = z.infer<typeof userProfileSchema>;
export type UserPreferences = z.infer<typeof userPreferencesSchema>;
export type ParticipantNames = z.infer<typeof participantNameSchema>;
export type SubscriptionTier = z.infer<typeof subscriptionTierSchema>;
export type UserMetadata = z.infer<typeof userMetadataSchema>;
