// File: app/site-login/page.tsx
// Created: 2025-12-01
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Password gate with mysterious design
// CHANGES v1.1.0: Added AnimatedBackground, removed site hints

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatedBackground } from '@/components/backgrounds/AnimatedBackground';
import { Lock } from 'lucide-react';

export default function SiteLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const res = await fetch('/api/site-auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push('/');
      router.refresh();
    } else {
      setError('Access denied');
      setLoading(false);
    }
  };

  return (
    <AnimatedBackground variant="elite-mesh" intensity="moderate">
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl max-w-md w-full border border-gray-200">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-coral-500 rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Private Access
          </h1>
          
          <p className="text-gray-600 mb-8 text-center text-sm">
            Authorization required
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter access code"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              autoFocus
              disabled={loading}
            />
            
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-coral-500 text-white py-3 rounded-lg font-semibold hover:bg-coral-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Verifying...' : 'Enter'}
            </button>
          </form>
        </div>
      </div>
    </AnimatedBackground>
  );
}
