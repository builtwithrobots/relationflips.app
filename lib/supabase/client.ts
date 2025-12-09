// File: lib/supabase/client.ts
// Created: 2024-12-09
// Version: 1.2.1
// Last Version: 1.2.0
// RelationFlips™ - Client-Side Supabase Client (Minimal Version)
// NOTE: This is a minimal version to get builds passing
// Full Clerk JWT integration will be added when needed for client components

import { createBrowserClient } from '@supabase/ssr';

/**
 * Create a Supabase client for client-side usage (React components)
 * 
 * @example
 * function MyComponent() {
 *   const supabase = createClient();
 *   
 *   const { data, error } = await supabase
 *     .from('my_table')
 *     .select('*');
 * }
 */
export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing Supabase environment variables. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment variables.'
    );
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

/**
 * USAGE NOTES:
 * 
 * This is a basic client without automatic Clerk JWT injection.
 * For authenticated requests, use lib/supabase/server.ts in Server Components.
 * 
 * Clerk JWT integration for client components will be added when needed.
 * For now, most authenticated queries should use Server Components anyway.
 * 
 * ENVIRONMENT VARIABLES REQUIRED:
 * - NEXT_PUBLIC_SUPABASE_URL: Your Supabase project URL
 * - NEXT_PUBLIC_SUPABASE_ANON_KEY: Your Supabase anon/public key
 */
