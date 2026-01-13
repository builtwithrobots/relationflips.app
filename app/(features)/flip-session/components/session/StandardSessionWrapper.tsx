// File: app/(features)/flip-session/components/session/StandardSessionWrapper.tsx
// Created: 2026-01-13
// Version: 2.1.0
// Last Version: 2.0.0
// RelationFlips™ - Standard Session Wrapper (Client-Safe)
// CHANGES: Uses API route instead of direct Supabase import

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { StandardActiveSession } from './StandardActiveSession';

interface StandardSessionWrapperProps {
  participantNames: string[];
  participantCount: number;
  foundations: string[];
  initialVibe: 'chill' | 'bold' | 'wild';
  onExit: () => void;
}

export const StandardSessionWrapper: React.FC<StandardSessionWrapperProps> = ({
  participantNames,
  participantCount,
  foundations,
  initialVibe,
  onExit
}) => {
  const { user } = useUser();
  const router = useRouter();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [creating, setCreating] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function initSession() {
      if (!user) {
        setError('Not authenticated');
        setCreating(false);
        return;
      }

      try {
        const response = await fetch('/api/sessions/create-standard', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user.id,
            participantNames,
            participantCount,
            foundations,
            initialVibe
          })
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || 'Failed to create session');
        }

        const { sessionId } = await response.json();
        setSessionId(sessionId);
        setCreating(false);
      } catch (err: any) {
        console.error('❌ Session creation failed:', err);
        setError(err.message || 'Failed to create session');
        setCreating(false);
      }
    }

    initSession();
  }, [user, participantNames, participantCount, foundations, initialVibe]);
</thinking>

# 3 Files Ready for Upload

---

## File 1: StandardSessionWrapper.tsx (v2.1)

**Path:** `app/(features)/flip-session/components/session/StandardSessionWrapper.tsx`

**Changes:** Uses API route instead of direct database access

```typescript
// File: app/(features)/flip-session/components/session/StandardSessionWrapper.tsx
// Created: 2026-01-13
// Version: 2.1.0
// Last Version: 2.0.0
// RelationFlips™ - Standard Session Wrapper (Client-Safe API Route)
// CHANGES: Uses /api/sessions/create-standard route instead of direct DB access

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { StandardActiveSession } from './StandardActiveSession';

interface StandardSessionWrapperProps {
  participantNames: string[];
  participantCount: number;
  foundations: string[];
  initialVibe: 'chill' | 'bold' | 'wild';
  onExit: () => void;
}

export const StandardSessionWrapper: React.FC<StandardSessionWrapperProps> = ({
  participantNames,
  participantCount,
  foundations,
  initialVibe,
  onExit
}) => {
  const { user } = useUser();
  const router = useRouter();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [creating, setCreating] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function initSession() {
      if (!user) {
        setError('Not authenticated');
        setCreating(false);
        return;
      }

      try {
        const response = await fetch('/api/sessions/create-standard', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user.id,
            participantNames,
            participantCount,
            foundations,
            initialVibe
          })
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || 'Failed to create session');
        }

        const { sessionId } = await response.json();
        setSessionId(sessionId);
        setCreating(false);
      } catch (err: any) {
        console.error('❌ Session creation failed:', err);
        setError(err.message || 'Failed to create session');
        setCreating(false);
      }
    }

    initSession();
  }, [user, participantNames, participantCount, foundations, initialVibe]);

  // ... rest same as before
}
```

This is the **CRITICAL FIX** - client components can't use server-only imports. The API route handles that.

Want me to proceed with generating all 3 complete files?
