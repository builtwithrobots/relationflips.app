// File: app/dashboard/page.tsx
// Created: 2024-12-10
// Version: 1.8.0
// Last Version: 1.7.0
// RelationFlips™ - Dashboard Home Page with Purchase Success Handling
// CHANGES v1.8.0: Phase 5 (onboarding nudge). If profile.onboarded_at is NULL and
//   the user didn't explicitly skip (?skip_onboarding=1), redirect to /onboarding
//   so the first-run flow can complete. Existing users (admins, EAs) have
//   onboarded_at NULL too — they're handled by setting that flag manually or by
//   the skip path.
// CHANGES v1.7.0: Phase 4.5 (gate fix). Removed admin-only redirect.

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { MessageSquare, Flame, TrendingUp, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { Heading } from '@/components/dashboard/heading';
import { Stat } from '@/components/dashboard/stat';
import { Button } from '@/components/dashboard/button';
import { PurchaseSuccessBanner } from '@/components/dashboard/purchase-success-banner';
import { createServerSupabaseClient } from '@/lib/supabase/server';

// Force dynamic rendering (uses auth/headers)
export const dynamic = 'force-dynamic';

interface SessionStats {
  total: number;
  completed: number;
  currentStreak: number;
  foundationsExplored: number;
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function getDashboardStats(userId: string): Promise<SessionStats> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data: sessions, error } = await supabase
      .from('user_sessions')
      .select('id, session_status, created_at, flip_pack_id')
      .eq('user_id', userId);

    if (error) {
      console.error('Error fetching sessions:', error);
      return { total: 0, completed: 0, currentStreak: 0, foundationsExplored: 0 };
    }

    const total = sessions?.length || 0;
    const completed = sessions?.filter(s => s.session_status === 'completed').length || 0;
    
    const uniqueFoundations = new Set(
      sessions?.filter(s => s.flip_pack_id).map(s => s.flip_pack_id)
    );
    
    let currentStreak = 0;
    if (sessions && sessions.length > 0) {
      const uniqueDates = [...new Set(sessions.map(s => {
        const date = new Date(s.created_at);
        date.setHours(0, 0, 0, 0);
        return date.getTime();
      }))].sort((a, b) => b - a);

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      const mostRecentSessionTime = uniqueDates[0];
      const isStreakActive = mostRecentSessionTime === today.getTime() || 
                            mostRecentSessionTime === yesterday.getTime();

      if (isStreakActive) {
        let expectedDate = new Date(mostRecentSessionTime);
        for (const sessionTime of uniqueDates) {
          if (sessionTime === expectedDate.getTime()) {
            currentStreak++;
            expectedDate.setDate(expectedDate.getDate() - 1);
          } else {
            break;
          }
        }
      }
    }

    return {
      total,
      completed,
      currentStreak,
      foundationsExplored: uniqueFoundations.size,
    };
  } catch (error) {
    console.error('Exception in getDashboardStats:', error);
    return { total: 0, completed: 0, currentStreak: 0, foundationsExplored: 0 };
  }
}

async function checkPlusAccess(userId: string): Promise<boolean> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('subscription_status, plus_trial_ends_at')
      .eq('id', userId)
      .single();

    if (error || !profile) {
      console.error('Error fetching profile:', error);
      return false;
    }

    const hasPaidPlus = profile.subscription_status === 'plus_active' || 
                        profile.subscription_status === 'premium';
    const hasPlusTrial = !!(profile.plus_trial_ends_at && 
                            new Date(profile.plus_trial_ends_at) > new Date());
    
    return hasPaidPlus || hasPlusTrial;
  } catch (error) {
    console.error('Exception in checkPlusAccess:', error);
    return false;
  }
}

async function getUserPurchaseInfo(userId: string): Promise<{ hasStandard: boolean; hasPlus: boolean }> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('subscription_status, purchased_products')
      .eq('id', userId)
      .single();

    if (error || !profile) {
      return { hasStandard: false, hasPlus: false };
    }

    const hasStandard = profile.purchased_products?.includes('standard') || false;
    const hasPlus = profile.subscription_status === 'plus_active' || 
                    profile.subscription_status === 'premium';
    
    return { hasStandard, hasPlus };
  } catch (error) {
    console.error('Error getting purchase info:', error);
    return { hasStandard: false, hasPlus: false };
  }
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-red-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Unavailable</h1>
        <p className="text-gray-600 mb-6">{message}</p>
        <div className="flex gap-3 justify-center">
          <Link href="/">
            <Button variant="secondary">Go Home</Button>
          </Link>
          <Link href="/dashboard">
            <Button>Try Again</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default async function DashboardPage({ searchParams }: PageProps) {
  try {
    const { userId } = await auth();

    if (!userId) {
      redirect('/sign-in');
    }

    // Await searchParams
    const params = await searchParams;
    const purchaseSuccess = params.success === 'true';
    const purchaseType = params.purchase as string | undefined;
    const skipOnboarding = params.skip_onboarding === '1';

    // Onboarding nudge: if the user hasn't finished /onboarding and didn't
    // explicitly skip, route them through it. Existing users have onboarded_at
    // backfilled (see migration 20260526_backfill_onboarded_at.sql) so this
    // only catches genuine new sign-ups.
    if (!skipOnboarding) {
      const supabaseForCheck = await createServerSupabaseClient();
      const { data: onboardingProfile } = await supabaseForCheck
        .from('profiles')
        .select('onboarded_at')
        .eq('id', userId)
        .single();
      if (onboardingProfile && !onboardingProfile.onboarded_at) {
        redirect('/onboarding');
      }
    }

    const [stats, hasPlus, purchaseInfo] = await Promise.all([
      getDashboardStats(userId),
      checkPlusAccess(userId),
      getUserPurchaseInfo(userId)
    ]);

    return (
      <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Purchase Success Banner */}
          {purchaseSuccess && purchaseType && (
            <PurchaseSuccessBanner 
              purchaseType={purchaseType}
              hasStandard={purchaseInfo.hasStandard}
              hasPlus={purchaseInfo.hasPlus}
            />
          )}

          <div>
            <Heading level={1}>Good afternoon</Heading>
            <p className="mt-2 text-sm text-gray-600">
              Welcome back to your relationship growth dashboard
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Stat
              title="Total Sessions"
              value={stats.total}
              change={stats.completed > 0 ? `${stats.completed} completed` : 'Start your first'}
              changeType="neutral"
              icon={MessageSquare}
              href="/dashboard/growth"
              compact
            />
            <Stat
              title="Completed"
              value={stats.completed}
              change={stats.total > 0 ? `${Math.round((stats.completed / stats.total) * 100)}%` : 'No sessions yet'}
              changeType={stats.completed > 0 ? 'positive' : 'neutral'}
              icon={CheckCircle2}
              href="/dashboard/growth"
              compact
            />
            <Stat
              title="Current Streak"
              value={`${stats.currentStreak}`}
              change={stats.currentStreak > 0 ? 'Keep it up!' : 'Start today'}
              changeType={stats.currentStreak > 0 ? 'positive' : 'neutral'}
              icon={Flame}
              href="/dashboard/growth"
              compact
            />
            <Stat
              title="Foundations"
              value={`${stats.foundationsExplored}/12`}
              change={stats.foundationsExplored === 12 ? 'Complete!' : `${12 - stats.foundationsExplored} remaining`}
              changeType={stats.foundationsExplored === 12 ? 'positive' : 'neutral'}
              icon={TrendingUp}
              href="/dashboard/progress"
              compact
            />
          </div>

          {!hasPlus && stats.completed > 0 && (
            <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 rounded-2xl border-2 border-purple-200 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <Heading level={3} className="mb-2">
                    Unlock AI-Powered Relationship Insights
                  </Heading>
                  <p className="text-sm sm:text-base text-gray-700 mb-4">
                    You have <span className="font-semibold text-purple-700">{stats.completed} completed session{stats.completed !== 1 ? 's' : ''}</span> ready for deep analysis.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link href="/#products">
                      <Button>
                        <Sparkles className="w-4 h-4" />
                        Upgrade to Plus
                      </Button>
                    </Link>
                    <Link href="/dashboard/insights">
                      <Button variant="secondary">
                        <TrendingUp className="w-4 h-4" />
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {hasPlus && (
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-200 p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <Heading level={3} className="mb-1">RelationFlips Plus Active</Heading>
                  <p className="text-sm text-gray-700 mb-3">
                    Enjoy unlimited AI insights, voice sessions, and relationship intelligence.
                  </p>
                  <Link href="/dashboard/insights">
                    <Button variant="ghost" size="sm">
                      View Your Insights
                      <TrendingUp className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    );
  } catch (error) {
    console.error('Dashboard page error:', error);
    return <ErrorState message="We're having trouble loading your data. Please try again." />;
  }
}
