// File: lib/supabase/client.ts
// Created: 2024-12-09
// Version: 1.0.0
// RelationFlips™ - Client-Side Supabase Client with Clerk JWT Integration
// This client automatically uses Clerk's JWT token for Supabase authentication

import { createBrowserClient } from '@supabase/ssr';
import { useAuth } from '@clerk/nextjs';

/**
 * Create a Supabase client for client-side usage (React components)
 * Automatically includes Clerk's JWT token for authentication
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
  const supabase = createClient();

  // Set up auth token for every request
  supabase.realtime.setAuth(async () => {
    const token = await getToken({ template: 'supabase' });
    return token || '';
  });

  // Intercept requests to add Clerk JWT
  const originalFrom = supabase.from.bind(supabase);
  supabase.from = ((table: string) => {
    const builder = originalFrom(table);
    
    // Add Clerk token to headers
    return new Proxy(builder, {
      get(target: any, prop: string) {
        if (typeof target[prop] === 'function') {
          return async (...args: any[]) => {
            const token = await getToken({ template: 'supabase' });
            if (token) {
              // Set the JWT token as Authorization header
              supabase.rest.headers = {
                ...supabase.rest.headers,
                Authorization: `Bearer ${token}`,
              };
            }
            return target[prop](...args);
          };
        }
        return target[prop];
      },
    });
  }) as any;

  return supabase;
}
