// File: lib/supabase/server.ts
// Created: 2024-12-09
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Server-Side Supabase Client with Clerk JWT Integration
// This client automatically uses Clerk's JWT token for Supabase authentication in server contexts
// CHANGES v1.2.0: Fixed JWT template name from 'supabase' to 'rf-defaultv2' (matches middleware)

import { createServerClient } from '@supabase/ssr';
import { auth } from '@clerk/nextjs/server';
import { cookies } from 'next/headers';

/**
 * Create a Supabase client for server-side usage (Server Components, API Routes)
 * Automatically includes Clerk's JWT token for authentication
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
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing Supabase environment variables. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment variables.'
    );
  }
  
  // Get Clerk's session
  const { getToken } = await auth();
  
  // Get Clerk JWT token with rf-defaultv2 template (matches middleware)
  const clerkToken = await getToken({ template: 'rf-defaultv2' });
  
  const cookieStore = await cookies();
  
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: Array<{ name: string; value: string; options?: any }>) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch (error) {
          // Handle cookie errors in middleware
        }
      },
    },
    global: {
      headers: clerkToken
        ? {
            Authorization: `Bearer ${clerkToken}`,
          }
        : {},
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
