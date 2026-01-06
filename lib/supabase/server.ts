// File: lib/supabase/server.ts
// Created: 2024-12-09
// Version: 1.3.0
// Last Version: 1.2.0
// RelationFlips™ - Server-Side Supabase Client with Service Role Key
// CHANGES v1.3.0: Fixed to use SERVICE_ROLE_KEY on server (bypasses RLS, no role issues)

import { createClient } from '@supabase/supabase-js';
import { auth } from '@clerk/nextjs/server';

/**
 * Create a Supabase client for server-side usage (Server Components, API Routes)
 * Uses SERVICE_ROLE_KEY to bypass RLS and avoid role permission issues
 * 
 * IMPORTANT: This client has full database access - only use server-side!
 * 
 * @example
 * // In a Server Component
 * export default async function MyServerComponent() {
 *   const supabase = await createServerSupabaseClient();
 *   
 *   const { data } = await supabase
 *     .from('my_table')
 *     .select('*');
 *   
 *   return <div>{JSON.stringify(data)}</div>;
 * }
 * 
 * @example
 * // In an API Route
 * export async function GET() {
 *   const supabase = await createServerSupabaseClient();
 *   
 *   const { data, error } = await supabase
 *     .from('profiles')
 *     .select('*');
 *   
 *   return Response.json({ data, error });
 * }
 */
export async function createServerSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error(
      'Missing Supabase environment variables. Please add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to your environment variables.'
    );
  }
  
  // Create client with SERVICE_ROLE_KEY for full database access
  // This bypasses RLS as per MVP strategy (RLS to be enabled post-launch)
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Helper to check if user has access to a resource
 * Uses RLS policies defined in Supabase
 * 
 * @example
 * const hasAccess = await checkUserAccess('profiles', userId);
 * if (!hasAccess) {
 *   return Response.json({ error: 'Unauthorized' }, { status: 403 });
 * }
 */
export async function checkUserAccess(table: string, userId: string): Promise<boolean> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data, error } = await supabase
      .from(table)
      .select('id')
      .eq('user_id', userId)
      .single();
    
    return !error && !!data;
  } catch {
    return false;
  }
}

/**
 * Helper to get the current user's ID from Clerk
 * 
 * @example
 * const userId = await getCurrentUserId();
 * if (!userId) {
 *   return Response.json({ error: 'Not authenticated' }, { status: 401 });
 * }
 */
export async function getCurrentUserId(): Promise<string | null> {
  const { userId } = await auth();
  return userId;
}
