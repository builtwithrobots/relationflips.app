# 🚀 RELATIONFLIPS PRE-LAUNCH EXECUTION PLAN

**Document Purpose:** Phased development and execution roadmap for viral Early Adopter launch
**Approach:** Strategic, elite-level execution with WOW moments at every phase
**Methodology:** Query → Plan → Build → Verify → Ship
**Status:** ✅ APPROVED - Ready for Execution
**Created:** January 28, 2026
**Branch:** `claude/review-launch-playbook-2FqNv`

---

## 📊 EXECUTION PHILOSOPHY

### **Core Principles:**
1. **Query First:** Always check DB state before migrations
2. **Build for WOW:** Every phase should have at least one elite moment
3. **Mobile-First:** Design flows for the device in your partner's hand
4. **Reduce Friction:** If it takes more than 2 clicks, rethink it
5. **Viral by Design:** Every feature should ask "will users share this?"

### **Development Context:**
- **Waitlist:** ✅ Live with Clerk auth
- **Site Gating:** ✅ Gated behind /waitlist and /launch-updates
- **Universal FlipCard:** ✅ Ready to reuse
- **Loops.so:** ✅ Connected
- **PostHog:** ✅ Integrated
- **Stripe:** ⏳ Account ready, integration needed

### **Execution Cadence:**
- Not timeline-driven, but **excellence-driven**
- Well-paced, high-quality execution
- Review/approve before implementation
- Iterate after seeing live

---

## 🎯 PHASE 1: VIRAL WAITLIST TRANSFORMATION
**Objective:** Transform /waitlist into a conversion-optimized Early Adopter acquisition page

### **Deliverables:**
1. **EarlyAdopterBanner Component**
   - Sticky top banner (dismissible, localStorage)
   - Purple → Pink → Coral gradient (brand-consistent)
   - Mobile: "Use Sandbox TODAY • $15.99 →"
   - Desktop: "Start Using TODAY - $15.99 • Sandbox access • Community co-creation • 30 days Plus FREE →"
   - Smooth scroll to #early-adopter-package

2. **EarlyAdopterPackage Component**
   - Hero section with immediate value prop
   - "Use TODAY, Not Feb 1" emphasis
   - Value breakdown accordion (mobile-optimized)
   - CTA button (will connect to Stripe in Phase 2)
   - Social proof elements (NO live count, just messaging)

3. **SandboxHighlight Component**
   - Visual preview of sandbox experience
   - **[IMAGE PLACEHOLDER: Sandbox screenshot showing flip card in action]**
   - "Test Drive" messaging
   - Feature comparison: Sandbox vs Full (table or cards)

4. **CommunityDeckSection Component**
   - Co-creation journey visualization
   - Submit → Vote → Build → Own (flow diagram)
   - Exclusive value prop
   - **[IMAGE PLACEHOLDER: Community Deck visualization]**

5. **TimelineSection Component**
   - Visual timeline (vertical on mobile, horizontal on desktop)
   - TODAY: Sandbox • Jan 15: Early Access • Feb 1: Community Deck • FOREVER: Early Adopter Status
   - Progress indicator style (not just text)

6. **Updated FinalCTA Component**
   - Urgent but not pressuring
   - Multiple entry points (anchor links)
   - Prepared for Stripe integration

### **🌟 ELITE/WOW OPPORTUNITIES:**
- **Micro-interactions:** Hover states on timeline that preview what happens at each stage
- **Scroll-triggered animations:** Fade-in effects for sections (use Framer Motion?)
- **Smart CTA:** Detect if user has scrolled entire page, change CTA from "Learn More" to "I'm Ready"
- **Exit Intent:** If user tries to leave, show subtle "Wait - see what 🔥 early adopters are doing" modal with testimonial placeholder

### **Design Guidelines:**
- **Mobile-first design** with desktop/tablet in mind
- **Reference existing components** for styling consistency
- Rob will provide **starter template** with instructions for inspiration
- Use **Sleek Tailwind UI** style from existing site

### **Dependencies:** None

### **Acceptance Criteria:**
- [ ] All 6 components built and mobile-responsive
- [ ] Page loads <2s on mobile
- [ ] Accessibility: keyboard navigation works
- [ ] CTA buttons ready for Stripe integration
- [ ] Rob approves copy and design

### **DB Queries Needed:** None (frontend only)

---

## 🎯 PHASE 2: STRIPE PAYMENT FLOW & EARLY ADOPTER GATING
**Objective:** Enable $15.99 one-time payments and mark users as Early Adopters

### **DB Queries Required BEFORE Build:**
```sql
-- Query 1: Check profiles table structure
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'profiles'
ORDER BY ordinal_position;

-- Query 2: Check existing user roles/permissions columns
SELECT id, email, role, created_at
FROM profiles
LIMIT 5;
```

### **Deliverables:**
1. **Stripe Checkout Integration**
   - Create Product: "RelationFlips Early Adopter" ($15.99 one-time)
   - Checkout session creation API route
   - Success/cancel redirect handling
   - Pass userId in metadata
   - **One-time payment** for **lifetime access** to RelationFlips Standard

2. **Stripe Webhook Handler**
   - `/api/webhooks/stripe/route.ts`
   - Verify webhook signature
   - On `checkout.session.completed`:
     - Mark `is_early_adopter = true` in profiles
     - Set `early_adopter_joined_at = NOW()`
     - Create entry in `sandbox_user_stats` (will build table in Phase 3)
     - Trigger Loops.so welcome email
   - Error handling & logging

3. **Post-Purchase Experience**
   - Success page: `/sandbox/welcome`
   - Celebration animation/confetti
   - "You're in! Here's what happens next" messaging
   - "Share your early adopter status" CTA (will build in Phase 6)
   - Auto-redirect to /sandbox/playground after 3s

4. **Access Control Middleware**
   - Update middleware to check `is_early_adopter` flag
   - `/sandbox/*` routes: Require early adopter OR admin
   - Non-early adopters redirected to /launch-updates with upgrade CTA

### **DB Migration (after receiving query results):**
```sql
-- Migration 1: Add Early Adopter fields to profiles
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS is_early_adopter BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS early_adopter_joined_at TIMESTAMP,
ADD COLUMN IF NOT EXISTS purchased_products TEXT[] DEFAULT '{}';

-- Create index for performance
CREATE INDEX IF NOT EXISTS idx_profiles_early_adopter
ON profiles(is_early_adopter)
WHERE is_early_adopter = TRUE;
```

### **Verification Queries:**
```sql
-- Verify 1: Check columns added
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'profiles'
AND column_name IN ('is_early_adopter', 'early_adopter_joined_at', 'purchased_products');

-- Verify 2: Check index created
SELECT indexname, indexdef
FROM pg_indexes
WHERE tablename = 'profiles'
AND indexname = 'idx_profiles_early_adopter';

-- Verify 3: Test data integrity
SELECT is_early_adopter, COUNT(*) as count
FROM profiles
GROUP BY is_early_adopter;
```

### **🌟 ELITE/WOW OPPORTUNITIES:**
- **Instant Gratification:** After payment, show "Unlocking your sandbox..." loading animation (even if instant, add 1-2s for perceived value)
- **Personalized Welcome:** Use their name from Clerk in success message
- **Early Adopter Number:** Assign sequential number based on join order: "You're Early Adopter #247" (makes them feel special without showing total count)
- **Payment Security:** Show trust badges on checkout page (Stripe Verified, SSL, etc.)

### **Dependencies:** Phase 1 complete

### **Acceptance Criteria:**
- [ ] Can complete test payment successfully
- [ ] Webhook correctly marks user as early adopter
- [ ] Access control blocks non-early adopters from /sandbox
- [ ] Loops.so welcome email sends
- [ ] Rob completes test purchase successfully
- [ ] Stripe dashboard shows payment recorded

---

## 🎯 PHASE 3: DATABASE ARCHITECTURE (Sandbox + Referral)
**Objective:** Build complete sandbox and referral database infrastructure

### **DB Queries Required BEFORE Build:**
```sql
-- Query 1: List all existing tables
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;

-- Query 2: Check if any sandbox tables exist
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
AND table_name LIKE 'sandbox%';

-- Query 3: Check questions table structure (for reference)
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'questions'
ORDER BY ordinal_position;

-- Query 4: Check existing foundation/vibe values
SELECT DISTINCT foundation FROM questions LIMIT 12;
SELECT DISTINCT vibe FROM questions LIMIT 3;
```

### **Deliverables:**
1. **Sandbox Question Tables**
   - `sandbox_questions` - Curated 108 questions for playground (12 foundations × 3 vibes × 3 questions)
   - `sandbox_sessions` - Track early adopter usage
   - `sandbox_question_submissions` - Community submitted questions
   - `sandbox_votes` - Upvote/downvote tracking
   - `sandbox_user_stats` - Leaderboard & engagement scoring

2. **Referral System Tables**
   - `referrals` - Track referral links and conversions
   - Add columns to `profiles`: `referral_code`, `referred_by`, `referral_count`, `plus_bonus_days`

3. **RPC Functions**
   - `increment_sandbox_stat()` - Update user stats atomically
   - `increment_sandbox_vote()` - Handle voting with cascade updates
   - `apply_referral_reward()` - Calculate and apply Plus bonus days
   - `generate_referral_code()` - Create unique codes

4. **Indexes & Constraints**
   - Performance indexes on foreign keys
   - Unique constraints on referral codes
   - Check constraints on enums (foundation, vibe, status)

### **DB Migrations:**
Will be provided after Rob provides query results for current state analysis.

### **🌟 ELITE/WOW OPPORTUNITIES:**
- **Engagement Score Algorithm:** Make it sophisticated - weight recent activity higher, reward consistency (streaks), bonus for high-quality submissions
- **Viral Coefficient Tracking:** Build analytics table to track referral chains (who referred who), calculate viral coefficient in real-time
- **Question Quality Scoring:** Track engagement per question (skipped vs flipped), surface best questions to top

### **Dependencies:** Phase 2 complete

### **Acceptance Criteria:**
- [ ] All tables created without errors
- [ ] All RPC functions tested and working
- [ ] Foreign key relationships validated
- [ ] Sample data inserted successfully
- [ ] Query performance <100ms for common operations

---

## 🎯 PHASE 4: SANDBOX PLAYGROUND EXPERIENCE
**Objective:** Build the viral content engine - the test-drive experience

### **DB Queries Required BEFORE Build:**
```sql
-- Query 1: Verify sandbox_questions table ready
SELECT COUNT(*) as total_questions,
       foundation,
       vibe,
       COUNT(*) as count_per_combo
FROM sandbox_questions
GROUP BY foundation, vibe
ORDER BY foundation, vibe;

-- Query 2: Check for existing session structure to emulate
SELECT table_name
FROM information_schema.tables
WHERE table_name LIKE '%session%';

-- Query 3: Describe session table structure
-- (Will need table name from Query 2)
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = '[SESSION_TABLE_NAME]'
ORDER BY ordinal_position;
```

### **Deliverables:**
1. **Seed 108 Sandbox Questions**
   - **12 foundations × 3 vibes × 3 questions = 108 total**
   - Balanced distribution
   - Quality curated questions (Claude can help draft, Rob approves)
   - Mix of conversation starters, deep dives, playful prompts
   - **Goal:** Give users a taste, allow them to see changelog during development

2. **/sandbox/playground Page**
   - **Emulate /flipsession structure and design UI experience**
   - Load questions from `sandbox_questions`
   - UniversalFlipCard integration
   - Session flow: Welcome → Pick foundation/vibe → Flip cards → Session complete
   - Track in `sandbox_sessions` table
   - Progress indicator (X of Y questions)
   - "Submit your own question" CTA at end

3. **/sandbox/welcome Page**
   - Post-purchase landing page
   - "Welcome to the sandbox" hero
   - Quick tutorial (3-step visual)
   - "Start Your First Session" primary CTA
   - Secondary CTAs: Submit Question, Explore Community

4. **Session Tracking Logic**
   - Create session on start
   - Track questions shown (array of IDs)
   - Track questions flipped vs skipped
   - Calculate session duration
   - Update `sandbox_user_stats` on session end

5. **Sandbox Navigation**
   - Persistent nav for sandbox section
   - Links: Playground | Submit | Vote | Leaderboard | Profile
   - Active state indication
   - Mobile: Bottom tab bar

### **🌟 ELITE/WOW OPPORTUNITIES:**
- **First-Time Experience:** Animated tutorial overlay on first playground visit (use Shepherd.js or custom)
- **Card Flip Satisfaction:** Premium animation - use 3D CSS transforms, subtle sound effect (optional, can disable)
- **Progress Celebration:** Every 10 questions flipped, show mini-celebration ("10 conversations unlocked! 🎉")
- **Smart Question Selection:** ML-lite algorithm - if user skips certain vibes, adjust distribution
- **Session Insights:** At session end, show "You explored 3 foundations today" with visual breakdown
- **Shareable Moment:** After first session, prompt "Share your first sandbox experience" (Phase 6 integration)

### **Dependencies:** Phase 3 complete

### **Acceptance Criteria:**
- [ ] Can complete full sandbox session on mobile
- [ ] Session tracking works (verified in DB)
- [ ] Card flips are smooth (60fps)
- [ ] Navigation works across all sandbox pages
- [ ] Rob + partner complete session together successfully
- [ ] No bugs or console errors

---

## 🎯 PHASE 5: COMMUNITY SUBMISSION & VOTING SYSTEM
**Objective:** Enable co-creation and build the Community Deck pipeline

### **DB Queries Required BEFORE Build:**
```sql
-- Query 1: Check sandbox_question_submissions structure
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'sandbox_question_submissions'
ORDER BY ordinal_position;

-- Query 2: Check sandbox_votes structure
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'sandbox_votes'
ORDER BY ordinal_position;

-- Query 3: Verify sandbox_user_stats tracking
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'sandbox_user_stats'
ORDER BY ordinal_position;
```

### **Deliverables:**
1. **/sandbox/submit Page**
   - Clean submission form (mobile-optimized)
   - Question text input (150 char limit with live counter)
   - Foundation selector (12 options - visual cards not dropdown)
   - Vibe selector (Chill/Bold/Wild - radio buttons with icons)
   - Preview your question (shows as flip card before submit)
   - Submit button → Confirmation → Redirect to /sandbox/vote

2. **/sandbox/vote Page**
   - Feed of approved submissions
   - **Sorted by:** Foundation (tabs) + Vibe (filter chips)
   - Each submission shows:
     - Question text (in card format)
     - Foundation badge + Vibe indicator
     - Upvote/Downvote buttons (Reddit-style)
     - Vote count with animated counter
     - **"Popularity meter"** (visual bar showing % to threshold)
   - "Already voted" state (buttons disabled, shows your vote)
   - Infinite scroll or paginated (20 per page)

3. **Vote Mechanics**
   - One vote per user per submission
   - Real-time vote count updates (optimistic UI)
   - Track upvotes/downvotes separately
   - Calculate net score: `upvotes - downvotes`
   - Update `sandbox_user_stats` for both voter and submitter

4. **Dynamic Community Deck Threshold**
   - **Calculate threshold based on total early adopters**
   - Example: If 500 early adopters, threshold = 50 votes (10%)
   - Show progress meter on each submission
   - "🔥 This question is 75% to the Community Deck!" messaging
   - **Auto-add questions** that hit threshold percentage
   - **Ongoing dynamic post-launch** to keep people engaged

5. **/sandbox/profile Page**
   - Personal stats dashboard
   - Your submissions (pending/approved/in Community Deck)
   - Your votes cast
   - Your engagement score
   - Leaderboard rank
   - Session history

### **🌟 ELITE/WOW OPPORTUNITIES:**
- **Question Preview:** Before submitting, show "Here's how your question will look in a flip session" with interactive preview
- **Gamification Moments:** When question gets first upvote: "Someone loves your question! 💕"
- **Vote Streaks:** "You've voted on 10 questions today! You're shaping the Community Deck 🎨"
- **Quality Feedback:** If question is too long, show: "Best questions are punchy. Try cutting 15 chars?"
- **Community Pulse:** Show aggregate stats: "Early adopters have submitted 347 questions and cast 1,240 votes!"
- **Auto-Admission Celebration:** When question hits threshold: Push notification + email: "Your question just made it into the Community Deck! 🎉"

### **Moderation Notes:**
- Rob will moderate submissions in **evening**
- Manual review before questions appear in voting feed
- Filter criteria to be determined during build phase

### **Dependencies:** Phase 4 complete

### **Acceptance Criteria:**
- [ ] Can submit question successfully
- [ ] Can vote on submissions (upvote/downvote)
- [ ] Vote tracking prevents double-voting
- [ ] Stats update correctly in profile
- [ ] Dynamic threshold calculation works
- [ ] Mobile experience is smooth
- [ ] Rob submits 3 questions and votes on 10 others

---

## 🎯 PHASE 6: SOCIAL SHARING & VIRAL MECHANICS
**Objective:** Build the viral loop - make sharing effortless and rewarding

### **DB Queries Required BEFORE Build:**
```sql
-- Query 1: Check referrals table
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'referrals'
ORDER BY ordinal_position;

-- Query 2: Check referral_code generation
SELECT id, email, referral_code, referral_count, plus_bonus_days
FROM profiles
WHERE is_early_adopter = TRUE
LIMIT 10;
```

### **Deliverables:**
1. **Referral Code Generation**
   - Auto-generate on early adopter conversion
   - Format: `[FIRSTNAME]-[RANDOM-6-CHARS]` → `ROB-A7X9Q2`
   - Stored in `profiles.referral_code`
   - Unique constraint enforced

2. **Referral Landing Page: /join/[code]**
   - Personalized messaging: "Rob invited you to RelationFlips"
   - Show referrer's first name (friendly)
   - Apply **$2 discount** automatically ($15.99 → $13.99)
   - Track referral click in `referrals` table
   - On conversion: Mark referral as converted, increment referrer's count

3. **One-Click Social Share Buttons**
   - **Placement:** Post-purchase (/sandbox/welcome), Profile page, After first session
   - **Platforms:** Twitter/X, Facebook, LinkedIn, Copy Link
   - Pre-populated copy templates (from playbook)
   - **Implementation:** Lowest friction, elite-level solution (to be determined in build phase)
   - Track share button clicks in PostHog

4. **Share Copy Templates**
   - Post-purchase: "I'm a RelationFlips Early Adopter..."
   - Post-session: "Just had an amazing conversation with my partner..."
   - Achievement: "I just helped build the Community Deck..."
   - All include referral link

5. **Image Placeholders for Manual Graphics**
   - **[IMAGE PLACEHOLDER: "I'm a Founding Member" badge]** - Post-purchase
   - **[IMAGE PLACEHOLDER: Personal stats graphic]** - Profile
   - **[IMAGE PLACEHOLDER: "My question made it!" graphic]** - Each submission that makes Community Deck
   - Rob will manually manage shareable graphics, placeholders trigger reminder

6. **Referral Reward System**
   - Auto-apply rewards on milestone hits:
     - **1 friend → +7 days Plus trial** (30 → 37 days)
     - **3 friends → +30 days Plus trial** (30 → 60 days)
     - **5 friends → +90 days Plus trial** (3 months)
     - **10 friends → +36,500 days Plus trial** (lifetime)
   - Display rewards progress in profile
   - Email notification on reward unlock

7. **/sandbox/leaderboard Page**
   - Top 10 early adopters by engagement score
   - Top 10 referrers (referral_count)
   - Top question submitters
   - Anonymized or show first name + last initial
   - "Your rank: #42 of 247"

### **🌟 ELITE/WOW OPPORTUNITIES:**
- **Smart Referral Copy:** Detect which platform user shares to, optimize copy per platform (Twitter: shorter, LinkedIn: professional)
- **Viral Visualization:** Show referral tree: "You invited Sarah, who invited Mike and Jessica" (use simple hierarchy diagram)
- **Milestone Celebrations:** When hit referral milestone, show confetti + reward details + "Share your achievement" CTA
- **Competitive Leaderboard:** Add "Challenge" feature - "You're 5 points behind #9. Submit one more question to climb!"
- **Referral Link QR Code:** Generate QR code for in-person sharing (date nights with other couples)
- **Progressive Sharing:** After 1st share: "Nice! Share one more place for 2x exposure." After 2nd share: "You're on 🔥! One more?"

### **Dependencies:** Phase 5 complete

### **Acceptance Criteria:**
- [ ] Referral codes generated correctly
- [ ] /join/[code] page personalizes correctly
- [ ] $2 discount applied on referred purchases
- [ ] Referral rewards auto-apply at milestones
- [ ] Share buttons work on mobile and desktop
- [ ] Leaderboard ranks correctly
- [ ] Rob refers test user successfully
- [ ] PostHog tracks share events

---

## 🎯 PHASE 7: ADMIN MODERATION TOOLS
**Objective:** Give Rob efficient tools to manage sandbox and submissions

### **DB Queries Required BEFORE Build:**
```sql
-- Query 1: Get pending submissions count
SELECT status, COUNT(*) as count
FROM sandbox_question_submissions
GROUP BY status;

-- Query 2: Check admin role setup
SELECT id, email, role
FROM profiles
WHERE role = 'admin' OR email = 'rob@relationflips.com';
```

### **Deliverables:**
1. **/admin/submissions Page**
   - Pending submissions queue
   - Each submission shows:
     - Question text (large, readable)
     - Foundation + Vibe
     - Submitter name/email
     - Submission timestamp
     - Approve / Reject buttons
   - Rejection requires reason (textarea)
   - Approved submissions go to voting feed
   - Email notification to submitter (approved/rejected)
   - Keyboard shortcuts: A = approve, R = reject (for speed)

2. **/admin/sandbox-questions Page**
   - View all 108 curated sandbox questions
   - Edit question text inline
   - Toggle active/inactive
   - Add new questions manually
   - View engagement stats (times shown, times flipped, engagement rate)
   - Bulk actions (activate/deactivate multiple)

3. **/admin/analytics Dashboard**
   - Key metrics cards:
     - Total early adopters
     - Active today (DAU)
     - Total sandbox sessions
     - Total submissions (pending/approved/rejected)
     - Total votes cast
     - Avg session duration
   - Charts:
     - Early adopter signups over time (line chart)
     - Sandbox usage by day (bar chart)
     - Top 10 questions by engagement (table)
   - Community Deck preview:
     - Questions that hit threshold
     - Vote counts
     - Foundation distribution

4. **Admin Navigation**
   - Add /admin link to main nav (only visible to admin role)
   - Admin subnav: Submissions | Questions | Analytics

### **🌟 ELITE/WOW OPPORTUNITIES:**
- **Batch Moderation Mode:** Select 10 submissions, see them in swipeable carousel, swipe right = approve, left = reject (Tinder-style moderation)
- **AI-Assisted Moderation:** Use Claude API to flag submissions (profanity, off-topic, too long) → Rob just confirms
- **Smart Rejection Reasons:** Preset templates: "Too long (try under 120 chars)", "Off-topic for RelationFlips", "Too similar to existing question"
- **Moderation Insights:** Show "You've approved 87% of submissions - you're generous!" or "Peak submission time: 9-10pm"
- **Quick Edits:** If question is good but has typo, allow inline edit before approving (don't reject for minor issues)

### **Dependencies:** Phase 5 complete

### **Acceptance Criteria:**
- [ ] Can moderate submissions efficiently (<1 min per submission)
- [ ] Keyboard shortcuts work
- [ ] Email notifications send correctly
- [ ] Analytics dashboard loads <2s
- [ ] Rob completes moderation session successfully

---

## 🎯 PHASE 8: LAUNCH PREPARATION & MIGRATION SCRIPTS
**Objective:** Prepare for seamless Feb 1 launch transition

### **DB Queries Required BEFORE Build:**
```sql
-- Query 1: Count questions ready for Community Deck
SELECT COUNT(*) as ready_for_deck,
       foundation,
       COUNT(*) as count_per_foundation
FROM sandbox_question_submissions
WHERE status = 'approved'
AND (upvotes - downvotes) >= [CALCULATED_THRESHOLD]
GROUP BY foundation;

-- Query 2: Verify flip_packs table structure
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'flip_packs'
ORDER BY ordinal_position;

-- Query 3: Check early adopter count for threshold calculation
SELECT COUNT(*) as total_early_adopters
FROM profiles
WHERE is_early_adopter = TRUE;
```

### **Deliverables:**
1. **Environment Variable Setup**
   - Add `NEXT_PUBLIC_SITE_STATUS=pre-launch` to .env
   - Document how to flip to `live` on launch day
   - To be added at logical step in phased rollout

2. **Launch Day Migration SQL Script**
   - Create Community Deck FlipPack
   - Migrate approved submissions to `questions` table
   - Link questions to Community Deck pack
   - Mark early adopters with `has_community_deck_access = true`
   - Add verification queries

3. **Launch Day Procedures Document**
   - Step-by-step checklist
   - Timing recommendations (8am, 12pm, 6pm checkpoints from playbook)
   - Rollback plan if issues arise
   - Support response templates

4. **Loops.so Email Sequences**
   - Early Adopter Welcome sequence (4 emails)
   - Launch Day announcement
   - Community Deck reveal
   - Plus trial reminder sequence (3 emails - **30 days confirmed**)
   - Configure in Loops.so

5. **Community Deck Badge/Display**
   - Visual indicator on Community Deck questions in app
   - "🏆 Community Deck" badge
   - "Created by Early Adopters" subtext
   - Only visible to early adopters post-launch

### **🌟 ELITE/WOW OPPORTUNITIES:**
- **Launch Day Countdown:** Add countdown timer to /sandbox for early adopters in last week (builds anticipation)
- **Personal Impact Report:** Email each early adopter: "You submitted 3 questions, voted 47 times, and 2 of your questions made the Community Deck!"
- **Community Deck Reveal Event:** On Feb 1, show animated reveal of Community Deck (curtain lift effect, spotlight each question)
- **Contributor Credits:** In Community Deck, show question author (opt-in): "Question by Sarah M., Early Adopter #42"
- **Migration Celebration:** Success page after migration: "The Community Deck is LIVE! See your impact 🎉"

### **Dependencies:** Phases 1-7 complete

### **Acceptance Criteria:**
- [ ] Migration script tested in staging (if applicable)
- [ ] Environment variable documented
- [ ] Email sequences configured in Loops.so
- [ ] Launch procedures reviewed and approved
- [ ] Backup strategy confirmed
- [ ] Rob can execute launch independently

---

## 🎯 PHASE 9: POLISH & PRE-LAUNCH OPTIMIZATION
**Objective:** Eliminate friction, add delight, prepare for viral growth

### **Deliverables:**
1. **Performance Optimization**
   - Lighthouse audit on all pages (target: 90+ performance score)
   - Image optimization (next/image for all placeholders)
   - Code splitting for sandbox pages
   - Lazy load components below fold

2. **Mobile Experience Audit**
   - Test on iOS and Android
   - Test flip card gestures on mobile
   - Ensure share buttons use native OS sharing
   - Fix any mobile-specific bugs

3. **Accessibility Audit**
   - Keyboard navigation for all interactive elements
   - Screen reader testing
   - Color contrast compliance (WCAG AA)
   - Focus states visible

4. **Error Handling & Edge Cases**
   - Payment failure handling
   - Network offline states
   - Empty states (no submissions yet, no votes yet)
   - Loading states (skeletons not spinners)

5. **Onboarding Refinements**
   - First-time user tooltips
   - Progressive disclosure (don't overwhelm)
   - Success states (micro-celebrations)

6. **Analytics Event Tracking**
   - PostHog events for key actions:
     - Early adopter purchase
     - Sandbox session start/complete
     - Question submission
     - Vote cast
     - Referral link click
     - Social share
   - Set up funnels for conversion tracking

7. **Testing & QA**
   - Rob completes full user journey (waitlist → purchase → sandbox → submit → vote → share)
   - Partner completes sandbox session
   - Test referral flow with friend
   - Test on multiple devices

### **🌟 ELITE/WOW OPPORTUNITIES:**
- **Micro-animations:** Subtle motion on hover, click, success states (use Framer Motion)
- **Sound Design:** Optional sound effects (toggle in settings) - card flip sound, upvote ding, milestone celebration
- **Haptic Feedback:** On mobile, vibrate on card flip, vote, milestone (subtle)
- **Easter Eggs:** Hidden delighters for engaged users (e.g., "Flip 100 cards" achievement unlocks special message)
- **Loading Personality:** Instead of generic "Loading...", use: "Shuffling the deck...", "Preparing questions...", "Building your session..."
- **Empty States with Character:** "No submissions yet? Be the first! Your question could change someone's relationship 💕"

### **Dependencies:** Phases 1-8 complete

### **Acceptance Criteria:**
- [ ] Lighthouse performance score >90
- [ ] No console errors or warnings
- [ ] Mobile experience is flawless
- [ ] Accessibility audit passes
- [ ] Rob completes end-to-end test successfully
- [ ] All PostHog events tracking correctly

---

## 🎯 PHASE 10: SOFT LAUNCH & ITERATION
**Objective:** Get first 10-20 early adopters, gather feedback, iterate

### **Deliverables:**
1. **Soft Launch to Inner Circle**
   - Share with 10-20 close friends/family
   - Personal invitation (not public yet)
   - Gather qualitative feedback

2. **Feedback Collection**
   - Quick survey after first sandbox session
   - 3 questions:
     - What did you love?
     - What was confusing?
     - Would you share this with friends? Why/why not?

3. **Rapid Iteration**
   - Fix critical bugs immediately
   - Adjust messaging based on feedback
   - Optimize conversion funnel based on data

4. **Testimonial Collection**
   - Ask satisfied early users for testimonials
   - Get permission to use names/photos
   - Add testimonials to /waitlist page

5. **Public Launch Preparation**
   - Once inner circle feedback incorporated
   - Prepare launch post (Twitter, LinkedIn, Product Hunt?)
   - Prepare social media content
   - Go public with /waitlist

### **🌟 ELITE/WOW OPPORTUNITIES:**
- **Personal Outreach:** Rob personally thanks first 20 early adopters (handwritten feel)
- **Beta Tester Badge:** Give inner circle special "Beta Tester" badge (different from Early Adopter)
- **Feedback Incentive:** "Share detailed feedback, get extra 30 days Plus free"
- **Behind-the-Scenes:** Share development journey with early adopters (builds connection)

### **Dependencies:** Phases 1-9 complete

### **Acceptance Criteria:**
- [ ] 10+ early adopters acquired
- [ ] Feedback collected and analyzed
- [ ] Critical issues fixed
- [ ] Testimonials collected
- [ ] Ready for public launch

---

## 📊 MEASUREMENT FRAMEWORK

### **Track These KPIs Per Phase:**

**Phase 1-2 (Waitlist & Stripe):**
- Waitlist visitors
- Click-through rate on Early Adopter CTAs
- Payment initiation rate
- Payment completion rate
- Average time from landing to purchase

**Phase 4 (Sandbox):**
- % early adopters who start first session
- Average session duration
- Questions flipped per session
- Return usage rate (come back next day)
- Time to first session after purchase

**Phase 5 (Community):**
- % early adopters who submit questions
- % early adopters who vote
- Average votes per user
- Submission quality (approval rate)
- Repeat participation rate

**Phase 6 (Viral):**
- Referral link shares
- Referral click-through rate
- Referral conversion rate
- Viral coefficient (calculated weekly)
- Cost per acquisition (CPA)

**Phase 7-10 (Launch):**
- Early adopter count at launch
- Community Deck question count
- Launch day traffic
- Post-launch retention
- Plus trial conversion rate (30 days)

---

## 🚨 RISK MITIGATION

### **Technical Risks:**
1. **Stripe webhook delays** → Implement polling fallback
2. **DB performance issues** → Index optimization, query profiling
3. **Mobile rendering issues** → Progressive enhancement approach
4. **Launch day downtime** → Load testing, Vercel Pro plan, backup plan

### **Product Risks:**
1. **Low sandbox engagement** → Gamification, email nudges, quality questions
2. **Poor submission quality** → Clear guidelines, examples, AI moderation
3. **Low viral coefficient** → Optimize share copy, add more share triggers
4. **Payment conversion drop-off** → Reduce friction, test pricing, add urgency

### **Operational Risks:**
1. **Rob moderation bandwidth** → AI-assisted moderation, batch mode
2. **Support volume** → FAQ page, email templates, community help
3. **Scope creep** → Strict phase gates, "parking lot" for future ideas

---

## ✅ READINESS CHECKLIST

Before starting Phase 1, confirm:
- [x] Design system/component library clear (existing components reviewed)
- [x] Clerk auth working and tested
- [x] Supabase DB accessible and backed up
- [x] Stripe account in production mode
- [x] Loops.so account configured
- [x] PostHog tracking installed
- [ ] Development environment set up
- [ ] Git branch strategy clear
- [ ] Rob has time to review/test each phase

---

## 🎯 SUCCESS DEFINITION

**This execution plan succeeds when:**

1. **Users Say WOW:** Unsolicited feedback like "This is the coolest thing I've seen"
2. **Viral Coefficient >1.0:** Users actively refer without being asked
3. **High Engagement:** 60%+ early adopters use sandbox multiple times
4. **Smooth Launch:** Feb 1 transition happens without issues
5. **Community Thrives:** 30%+ early adopters submit questions
6. **Rob is Proud:** You look at this and think "We built something special"

---

## 🤝 EXECUTION AGREEMENT

**Claude commits to:**
1. Create execution bible MD document ✅
2. Always query DB before migrations
3. Provide separate verification queries
4. Flag elite opportunities in each phase
5. Build mobile-first with WOW moments
6. Test thoroughly before handoff
7. Document everything clearly

**Rob commits to:**
1. Review and approve designs/copy
2. Test each phase before moving forward
3. Provide DB query results promptly
4. Curate/approve 108 sandbox questions
5. Moderate submissions in evening
6. Make final strategic decisions

---

## 🚀 NEXT STEPS

**To Begin Execution:**

1. **Rob reviews and approves** this execution plan
2. **Start Phase 1:** Database query for current state (if needed for planning)
3. **Build Phase 1 components** with mobile-first, WOW-driven approach
4. **Review → Iterate → Ship** each phase
5. **Celebrate wins** along the way

---

## 📝 NOTES & DECISIONS

### **Key Decisions Made:**
- **Sandbox Questions:** 108 total (12 foundations × 3 vibes × 3 questions)
- **Plus Trial:** 30 days confirmed
- **Community Deck:** Dynamic threshold based on % of early adopters
- **Early Adopter Count:** NOT displayed publicly (everyone can experience it)
- **Moderation:** Manual review by Rob in evening
- **Social Sharing:** Lowest friction solution (to be determined in build phase)
- **Graphics:** Manual management by Rob, placeholders trigger reminders

### **Open for Build Phase:**
- Social sharing implementation approach (Phase 6)
- Submission moderation filter criteria (Phase 5)
- Community Deck final size (dynamic based on threshold)

---

**STATUS:** ✅ APPROVED FOR EXECUTION
**READY TO BUILD:** Phase 1
**OWNER:** Claude (development) + Rob (product/testing)

---

*Last Updated: January 28, 2026*
*Document Version: 1.0*
*Referenced Playbook: docs/launch/pre-launch-playbook-2.0.md v1.1.0*
