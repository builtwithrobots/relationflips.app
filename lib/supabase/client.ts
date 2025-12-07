// File: lib/supabase/client.ts
// Created: 2024-12-07
// Version: 1.0.0
// RelationFlips™ - Clerk-Authenticated Supabase Client

'use client';

import { createClient } from '@supabase/supabase-js';
import { useAuth } from '@clerk/nextjs';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

// ================================================================
// CLIENT-SIDE: Authenticated Supabase Client (Uses Clerk JWT)
// ================================================================

export function useSupabaseClient() {
  const { getToken } = useAuth();

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      headers: {
        'X-Client-Info': 'relationflips-web'
      }
    },
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false
    },
    // Inject Clerk JWT for RLS
    accessToken: async () => {
      const token = await getToken({ template: 'supabase' });
      return token || '';
    }
  });

  return supabase;
}

// ================================================================
// SERVER-SIDE: Admin Client (Service Role - Bypasses RLS)
// Use in API routes, webhooks, and server components
// ================================================================

export const supabaseAdmin = createClient(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

// ================================================================
// TYPES
// ================================================================

export interface UserProfile {
  id: string; // Clerk user ID (TEXT)
  email: string;
  full_name?: string;
  avatar_url?: string;
  relationship_stage?: string;
  role?: string;
  preferences?: any;
  signup_source?: string;
  referral_code?: string;
  total_sessions?: number;
  last_active_at?: string;
  subscription_status?: string;
  subscription_ends_at?: string;
  trial_started_at?: string;
  trial_ends_at?: string;
  daily_card_limit?: number;
  cards_used_today?: number;
  last_card_reset?: string;
  stripe_customer_id?: string;
  purchased_products?: string[];
  plus_trial_started_at?: string;
  plus_trial_ends_at?: string;
  plus_terms_accepted_at?: string;
  plus_terms_version?: string;
  trend_analyses_used_this_month?: number;
  trend_analyses_reset_date?: string;
  terms_accepted_at?: string;
  terms_version?: string;
  current_streak?: number;
  longest_streak?: number;
  last_session_date?: string;
  created_at?: string;
  updated_at?: string;
}
