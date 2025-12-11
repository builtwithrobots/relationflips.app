// File: app/dashboard/page.tsx
// Created: 2024-12-10
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Dashboard Home Page (Server-side data fetching)
// CHANGES: Fixed Supabase client - using server-side with Clerk JWT

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { MessageSquare, Flame, TrendingUp, CheckCircle2, Sparkles } from 'lucide-react';
import { Heading } from '@/components/dashboard/heading';
import { Stat } from '@/components/dashboard/stat';
import { Button } from '@/components/dashboard/button';
import { createServerSupabaseClient } from '@/lib/supabase/server';

interface SessionStats {
  total: number;
  completed: number;
  currentStreak: number;
  foundationsExplored: number;
}

async function getDashboardStats(userId: string): Promise<SessionStats> {
  const supabase = await createServerSupabaseClient();
  
  // Fetch sessions
  const { data: sessions } = await supabase
    .from('user_sessions')
    .select('id, session_status, created_at, flip_pack_id')
    .eq('user_id', userId);

  const total = sessions?.length || 0;
  const completed = sessions?.filter(s => s.session_status === 'completed').length || 0;
  
  // Calculate foundations
  const uniqueFoundations = new Set(
    sessions?.filter(s => s.flip_pack_id).map(s => s.flip_pack_id)
  );
  
  // Calculate streak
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
}

async function checkPlusAccess(userId: string): Promise<boolean> {
  const supabase = await createServerSupabaseClient();
  
  const { data: profile } = await supabase
    .from('profiles')
    .select('subscription_status, plus_trial_ends_at')
    .eq('id', userId)
    .single();

  if (!profile) return false;

  const hasPaidPlus = profile.subscription_status === 'plus_active' || 
                      profile.subscription_status === 'premium';
  const hasPlusTrial = !!(profile.plus_trial_ends_at && 
                          new Date(profile.plus_trial_ends_at) > new Date());
  
  return hasPaidPlus || hasPlusTrial;
}

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in');

  const [stats, hasPlus] = await Promise.all([
    getDashboardStats(userId),
    checkPlusAccess(userId)
  ]);

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Page Header */}
        <div>
          <Heading level={1}>Good afternoon</Heading>
          <p className="mt-2 text-sm text-gray-600">
            Welcome back to your relationship growth dashboard
          </p>
        </div>

        {/* Stats Grid */}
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

        {/* Plus Upgrade CTA */}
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
                  <Button asChild>
                    <a href="/pricing">
                      <Sparkles className="w-4 h-4" />
                      Upgrade to Plus
                    </a>
                  </Button>
                  <Button variant="secondary" asChild>
                    <a href="/dashboard/insights">
                      <TrendingUp className="w-4 h-4" />
                      Learn More
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Plus Active Banner */}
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
                <Button variant="ghost" asChild size="sm">
                  <a href="/dashboard/insights">
                    View Your Insights
                    <TrendingUp className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
