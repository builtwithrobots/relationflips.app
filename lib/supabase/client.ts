// File: lib/supabase/client.ts
// Created: 2024-12-09
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Client-Side Supabase Client with Clerk JWT Integration
// Simplified version that avoids protected property access

import { createBrowserClient } from '@supabase/ssr';
import { useAuth } from '@clerk/nextjs';
import { useMemo } from 'react';

/**
 * Create a basic Supabase client for client-side usage
 * Use this when you don't need automatic Clerk authentication
 * 
 * @example
 * // In a React component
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
 * Hook to get Supabase client with Clerk authentication
 * Use this in React components to get an authenticated Supabase client
 * 
 * IMPORTANT: This creates a new client instance with the current Clerk token.
 * The token is fetched once when the hook is called and used for that client instance.
 * 
 * @example
 * function MyComponent() {
 *   const supabase = useSupabaseClient();
 *   
 *   useEffect(() => {
 *     async function fetchData() {
 *       const { data } = await supabase.from('profiles').select('*');
 *     }
 *     fetchData();
 *   }, [supabase]);
 * }
 */
export function useSupabaseClient() {
  const { getToken } = useAuth();
  
  // Create client with Clerk token in global headers
  const supabase = useMemo(() => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    // Get token synchronously won't work, so we'll use a different approach
    // We'll create the client and set the session when token is available
    const client = createBrowserClient(supabaseUrl, supabaseAnonKey);

    // Set up auth session with Clerk token
    getToken({ template: 'supabase' }).then((token) => {
      if (token) {
        // Set the session with the Clerk JWT
        client.auth.setSession({
          access_token: token,
          refresh_token: '', // Clerk handles refresh
        });
      }
    });

    return client;
  }, [getToken]);

  return supabase;
}

/**
 * USAGE NOTES:
 * 
 * 1. For React components, use useSupabaseClient() hook
 * 2. For Server Components/API Routes, use lib/supabase/server.ts
 * 3. The Clerk JWT token is automatically included via setSession
 * 4. RLS policies will use auth.jwt() to read the token claims
 * 
 * ENVIRONMENT VARIABLES REQUIRED:
 * - NEXT_PUBLIC_SUPABASE_URL: Your Supabase project URL
 * - NEXT_PUBLIC_SUPABASE_ANON_KEY: Your Supabase anon/public key
 * 
 * CLERK JWT TEMPLATE REQUIRED:
 * - Template name: "supabase"
 * - Must include user.id in the 'sub' claim
 * - Must include role in claims for RLS policies
 */
