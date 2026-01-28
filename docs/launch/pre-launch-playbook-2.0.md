# 📋 RELATIONFLIPS PRE-LAUNCH PLAYBOOK

**Document Version:** 1.1.0  
**Previous Version:** 1.0.0  
**Created:** January 27, 2026  
**Updated:** January 28, 2026  
**Launch Target:** February 1, 2026 (4 days remaining)  
**Status:** Pre-Launch Phase - Early Adopter Program Active

---

## 📝 VERSION HISTORY

### **v1.1.0 - January 28, 2026**
**MAJOR STRATEGIC SHIFT: Sandbox as Viral Content Engine**

**Changes:**
- ✅ **ADDED:** Sandbox environment now prioritized as marketing/content engine (not just feature)
- ✅ **ADDED:** Comprehensive social sharing mechanics and viral growth strategy
- ✅ **ADDED:** Viral coefficient modeling (0.8-1.5 projected)
- ✅ **ADDED:** User-generated content strategy (500+ pieces of shareable content)
- ✅ **UPDATED:** Revenue projections with viral growth multipliers (2-10x increase)
- ✅ **UPDATED:** ROI analysis - Sandbox saves $9K in ad spend + generates organic content
- ✅ **UPDATED:** Implementation roadmap - Sandbox + Social Sharing combined (80 hours total)
- ✅ **UPDATED:** Success metrics to include viral growth KPIs
- ✅ **RATIONALE:** "Test drive" psychology - people share experiences, not purchases

**Key Insight from Rob:**
> "Nothing is more motivating than a test drive. People have things they can show in their social media. If users can test drive a lite version in the sandbox and then share it could go viral."

**Strategic Impact:**
- Previous recommendation: Skip sandbox, focus on core product
- New recommendation: Build sandbox + social sharing = viral content engine
- Expected outcome: 3-5x more early adopters through organic viral growth vs paid ads alone

### **v1.0.0 - January 27, 2026**
- Initial playbook created
- Complete database architecture
- User journey mapping
- Access control strategy
- 4-week implementation roadmap

---

## 🎯 EXECUTIVE SUMMARY

### **Mission**
Launch RelationFlips with a viral-ready Early Adopter program that combines immediate product value (sandbox), social sharing mechanics, and community co-creation to achieve exponential organic growth while generating pre-launch revenue.

### **Core Strategy: Sandbox as Viral Content Engine** 🚀
- **Single-tier Early Adopter** program at $15.99 (eliminates 3-tier complexity)
- **Sandbox = Marketing Engine** (not just a feature - creates shareable content)
- **"Test Drive" Psychology** (people share experiences, not purchases)
- **Social Sharing Amplification** (referral system + viral loops)
- **Community co-creation** through question submission and voting
- **Complete database isolation** (sandbox tables separate from production)
- **User-Generated Content** (500+ shareable moments before launch)

### **Why Sandbox is Critical (The Insight)**
```
WITHOUT Sandbox:
├─ User pays $15.99
├─ Waits until Jan 15
├─ Shares generic announcement ("I bought early access")
├─ Low engagement, minimal viral spread
└─ Viral coefficient: 0.2-0.3 (decay)

WITH Sandbox:
├─ User pays $15.99
├─ IMMEDIATELY uses sandbox with partner
├─ Real conversations, real breakthroughs
├─ Shares screenshots, stories, achievements
├─ High engagement, organic viral spread
└─ Viral coefficient: 0.8-1.5 (exponential growth)
```

### **Viral Growth Projection (Conservative)**
```
Week 1: 100 initial early adopters (paid acquisition)
├─ 60% create shareable moment (screenshots, stories)
├─ Each reaches 300 followers (18,000 impressions)
├─ 3% click-through (540 visitors)
├─ 25% convert (135 new early adopters)
└─ Viral coefficient: 1.35

Week 2: 235 total early adopters
├─ 135 new users share (81 actual shares)
├─ 24,300 impressions
├─ 729 visitors
└─ 182 new early adopters

Week 3: 417 total early adopters
Week 4: 662 total early adopters

Result: 6.6x growth from viral loops (vs 1.0x without)
```

### **Revenue Projection (Updated with Viral Growth)**
```
Pre-Launch (Now - Jan 31):
├─ Organic viral growth: 662 Early Adopters × $15.99 = $10,585
├─ Ad spend savings: $9,000 (viral vs paid acquisition)
├─ Plus tier trial conversion (60%): 397 × $19.99/mo = $7,936/month
└─ Year 1 from Early Adopters: $105,817

Post-Launch (Feb 1+):
├─ Continued viral growth from user-generated content
├─ Standard tier sales amplified by social proof
├─ Plus tier conversions from engaged users
├─ Community Deck exclusive retention driver
└─ Projected Year 1 Total: $180,000+

User-Generated Content Value:
├─ 500+ shareable card screenshots (worth $10,000 if hired creators)
├─ 200+ authentic testimonial posts (worth $8,000)
├─ 100+ couple photos using app (worth $5,000)
└─ Total UGC value: $23,000+ created organically
```

---

## 📊 COMPLETE USER JOURNEY ARCHITECTURE

### **Journey 1: Free Waitlist User (No Payment)**

```
Step 1: Visit /waitlist
├─ See hero with card demo
├─ See Early Adopter banner at top
└─ Can sign up via Clerk (FREE)

Step 2: After Free Signup
├─ Redirect to /launch-updates
├─ See blog-style build updates
├─ See "Become Early Adopter" CTA throughout
└─ Can upgrade anytime for $15.99

Access Granted:
✅ /waitlist (public)
✅ /launch-updates (authenticated, free)
❌ /sandbox/* (requires Early Adopter payment)
❌ /dashboard/* (blocked until Feb 1 launch)

Post-Launch (Feb 1+):
├─ /dashboard unlocks for all users
├─ Can purchase Standard ($24.99) or Plus ($19.99/mo)
└─ No Community Deck access (early adopter exclusive)
```

---

### **Journey 2: Early Adopter ($15.99 Payment)**

```
Step 1: Purchase Decision
├─ Can buy from /waitlist banner/CTA
└─ OR from /launch-updates upgrade CTAs

Step 2: Stripe Checkout
├─ Pay $15.99 via Stripe
├─ Webhook marks user: is_early_adopter = true
└─ Redirect to /sandbox/welcome

Step 3: Immediate Sandbox Access
├─ /sandbox/playground - Use app NOW with curated questions
├─ /sandbox/submit - Submit question ideas
├─ /sandbox/vote - Vote on community submissions
├─ /sandbox/leaderboard - See engagement stats
└─ /sandbox/profile - Early adopter profile & stats

Step 4: Early Access (Jan 15 - 2 weeks early)
├─ Full /dashboard access unlocked
├─ All 1,500+ questions available
├─ Plus tier 30-day trial begins
└─ Sandbox remains accessible

Step 5: Launch Day (Feb 1)
├─ /sandbox redirects to /dashboard
├─ Community Deck unlocks (exclusive access)
├─ Early Adopter badge displayed
├─ Plus trial continues or convert to paid
└─ Lifetime priority support activated

Access Granted:
✅ /waitlist (public)
✅ /launch-updates (authenticated)
✅ /sandbox/* (Early Adopter exclusive - TODAY)
❌ /dashboard/* (opens Jan 15 for early access)

Post-Launch:
✅ Full /dashboard access
✅ Community Deck (exclusive forever)
✅ Early Adopter badge & perks
✅ Priority support
```

---

### **Journey 3: Admin (You - Rob)**

```
Complete Access:
✅ /waitlist (public)
✅ /launch-updates (can edit content)
✅ /sandbox/* (can see early adopter experience)
✅ /dashboard/* (build production app in parallel)
✅ /admin/sandbox-questions (manage sandbox questions)
✅ /admin/submissions (moderate community submissions)
✅ /admin/analytics (see early adopter engagement)

Workflow:
├─ Build production /dashboard in parallel
├─ Add questions to sandbox_questions table
├─ Moderate community submissions (approve/reject)
├─ Monitor early adopter engagement
├─ Prepare for Feb 1 launch cutover
└─ Execute migration scripts at launch
```

---

## 🚀 SOCIAL SHARING & VIRAL MECHANICS

### **Strategic Foundation: Sandbox Creates Content, Sharing Amplifies It**

**The Viral Loop:**
```
User pays $15.99 → Use sandbox immediately → Have shareable experience
     ↓
Share to social media (screenshot/story/achievement)
     ↓
Friends see REAL usage, not just announcement
     ↓
3% click referral link → 25% convert → New users repeat cycle
     ↓
Exponential growth (viral coefficient >1.0)
```

---

### **1. REFERRAL SYSTEM (Priority 1 - MUST BUILD)** ⭐⭐⭐⭐⭐

#### **Mechanics:**
```
Every Early Adopter gets unique referral code:
├─ Format: relationflips.com/join/USERNAME-ABC123
├─ Displayed prominently in sandbox
├─ Easy one-click copy
└─ Tracked in database

Referrer Rewards (Graduated):
├─ 1 friend joins → +7 days Plus trial (30 → 37 days)
├─ 3 friends join → +30 days Plus trial (30 → 60 days)
├─ 5 friends join → Plus FREE for 3 months
├─ 10 friends join → Plus FREE for LIFE

Referred Friend Benefits:
├─ $2 discount ($15.99 → $13.99)
├─ Personalized: "Your friend [Name] invited you"
└─ Immediate social proof

Public Leaderboard:
├─ Top 10 referrers displayed on /waitlist
├─ "Sarah M. has invited 23 friends!"
├─ Competitive gamification
└─ Social proof for new visitors
```

#### **Implementation:**
```sql
-- Database schema additions
ALTER TABLE profiles ADD COLUMN referral_code TEXT UNIQUE;
ALTER TABLE profiles ADD COLUMN referred_by UUID REFERENCES profiles(id);
ALTER TABLE profiles ADD COLUMN referral_count INT DEFAULT 0;
ALTER TABLE profiles ADD COLUMN plus_bonus_days INT DEFAULT 0;

CREATE TABLE referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id UUID REFERENCES profiles(id) NOT NULL,
  referred_id UUID REFERENCES profiles(id) NOT NULL,
  referral_code TEXT NOT NULL,
  converted BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(referrer_id, referred_id)
);

-- Auto-reward function
CREATE OR REPLACE FUNCTION apply_referral_reward(p_referrer_id UUID)
RETURNS VOID AS $$
DECLARE
  referral_count INT;
  bonus_days INT;
BEGIN
  SELECT COUNT(*) INTO referral_count
  FROM referrals
  WHERE referrer_id = p_referrer_id AND converted = true;
  
  bonus_days := CASE
    WHEN referral_count >= 10 THEN 36500  -- Lifetime
    WHEN referral_count >= 5 THEN 90
    WHEN referral_count >= 3 THEN 30
    WHEN referral_count >= 1 THEN 7
    ELSE 0
  END;
  
  UPDATE profiles
  SET plus_bonus_days = bonus_days,
      referral_count = referral_count
  WHERE id = p_referrer_id;
END;
$$ LANGUAGE plpgsql;
```

---

### **2. ONE-CLICK SOCIAL SHARING (Priority 1 - MUST BUILD)** ⭐⭐⭐⭐⭐

#### **Share Triggers & Templates:**

**A. Post-Purchase Share (Immediate)**
```
Trigger: Right after Stripe payment success
Button: "Share with your friends 🎉"

Platforms:
├─ Twitter/X
├─ Facebook
├─ LinkedIn
└─ Copy link (for Instagram, WhatsApp, etc.)

Pre-populated Copy:
"🎉 I just became an Early Adopter of @RelationFlips - 
the Tesla of relationship tools!

✨ Using it TODAY (not waiting for launch)
💡 Building the Community Deck with [X] other couples
🎁 60 days of AI relationship insights FREE

Best $16 I've spent on my relationship.

Join me: [unique referral link]

#RelationshipGoals #RelationFlips"
```

**B. After First Sandbox Session**
```
Trigger: Complete first FlipSession in sandbox
Button: "Share your experience 💕"

Copy:
"Just completed my first @RelationFlips session with my partner.

One question opened up a conversation we've been 
avoiding for months.

This is what therapy costs $200/session for.

I paid $16 for lifetime access as an Early Adopter.

You should try it: [referral link]"
```

**C. Question Screenshot Share**
```
Trigger: User clicks "Share this question" on any card
Auto-generates: Beautiful card graphic with question

Features:
├─ RelationFlips branding
├─ Foundation badge (color-coded)
├─ Vibe indicator (chill/bold/wild)
├─ "Founding Member" watermark
└─ QR code with referral link

Copy:
"This @RelationFlips question hit different 💕

[Generated card image]

Join as a Founding Member: [referral link]"
```

**D. Achievement/Milestone Share**
```
Triggers:
├─ First question submitted
├─ Question gets approved
├─ Reach leaderboard top 10
├─ Complete all 12 foundations
├─ 7-day streak
└─ Hit 10 sessions

Copy:
"🎉 Just hit [milestone] on @RelationFlips!

[Generated achievement graphic]

Using it as a Founding Member - join me: [link]"
```

---

### **3. SHAREABLE CONTENT GENERATION** ⭐⭐⭐⭐

#### **Auto-Generated Share Graphics:**

**A. "I'm a Founding Member" Badge**
```
Design specs:
├─ User name: "Rob is a Founding Member"
├─ Beautiful gradient background (purple → pink → coral)
├─ Badge graphic (shareable status symbol)
├─ Member number: "Founding Member #247"
├─ QR code with referral link
└─ "Join 1,247 Founding Members"

Formats:
├─ Instagram Story (1080×1920)
├─ Instagram Post (1080×1080)
├─ Twitter/X Image (1200×675)
└─ Facebook Post (1200×630)

Download options:
├─ Save to phone
├─ Share directly to social
└─ Copy link
```

**B. Question Card Graphics**
```
Auto-generates beautiful card image:
├─ Front of card with question
├─ Foundation color scheme
├─ Vibe badge
├─ RelationFlips logo
├─ "Founding Member exclusive"
└─ Referral QR code

Perfect for:
├─ Instagram posts
├─ Stories
├─ TikTok backgrounds
└─ Pinterest pins
```

**C. Progress/Stats Graphics**
```
Weekly auto-generated stats:
├─ "10 sessions completed this week"
├─ "Explored 5 new foundations"
├─ "Asked 47 questions together"
├─ Beautiful data visualization
└─ Shareable to social media

Gamification elements:
├─ Streak counter
├─ Level badges
├─ Foundation completion circles
└─ Leaderboard position
```

---

### **4. VIRAL CONTENT TYPES (What Users Will Share)**

#### **A. Breakthrough Moments** 💡
```
Example Posts:
"We've been together 7 years and NEVER talked about this. 
One @RelationFlips question changed everything. 💕"

"This question made my partner cry (in the good way). 
We're closer now than we've been in months."

"We laughed so hard we had to pause the session. 
Best date night ever thanks to @RelationFlips."

Why This Goes Viral:
├─ Emotional authenticity
├─ Relationship goals content
├─ Relatable struggles
├─ Happy ending (people want this)
└─ Clear CTA (join as Founding Member)
```

#### **B. Beautiful Card Screenshots** 📸
```
Users naturally screenshot:
├─ Questions that resonated
├─ Beautiful card designs
├─ Foundation badges
├─ Progress screens
└─ Achievement unlocks

Instagram-worthy, Twitter-ready, TikTok-able
No additional work needed - sandbox IS the content
```

#### **C. Couple Content** 👫
```
Users will post:
├─ Selfies using the app together
├─ "Date night with @RelationFlips"
├─ Videos of card flips
├─ Reaction videos to questions
└─ Before/after relationship state

TikTok potential:
├─ "POV: You ask your partner a RelationFlips question"
├─ Couple challenges
├─ Reaction compilations
└─ "Questions that made us closer"
```

#### **D. Achievement Flexing** 🏆
```
Competitive shareable moments:
├─ "#5 on the Founding Member leaderboard!"
├─ "My question got 89 votes!"
├─ "30-day streak with my partner 🔥"
├─ "Just submitted my 10th question"
└─ "We completed all 12 foundations"

Gamification psychology:
├─ Public recognition
├─ Social status
├─ Accomplishment
└─ Community belonging
```

---

### **5. REFERRAL LEADERBOARD (Priority 2)** ⭐⭐⭐⭐

#### **Public Display on /waitlist:**
```
🏆 TOP FOUNDING MEMBERS

1. Sarah M. - 47 friends invited
2. Mike & Jessica - 39 friends
3. Rob S. - 23 friends
4. Alex K. - 19 friends
5. Jordan & Casey - 17 friends
...

"Be like Sarah - share your referral link and earn 
FREE Plus for life!"

[Your Referral Link: ____________] [Copy]
```

#### **Personal Dashboard:**
```
YOUR REFERRAL STATS

Friends Invited: 8
Conversions: 5 (62% rate)
Your Rank: #12 of 1,247

REWARDS EARNED:
✅ +7 days Plus (1 friend)
✅ +30 days Plus (3 friends)
🔒 +3 months Plus (5 friends) - 2 more to unlock!
🔒 Lifetime Plus (10 friends) - 7 more to unlock!

Next Milestone: 2 more friends = +3 months FREE Plus

[Share Your Link] [View Leaderboard]
```

---

### **6. WAITLIST GAMIFICATION (Pre-Purchase Viral)** ⭐⭐⭐

#### **For Free Waitlist Users:**
```
Not ready to purchase yet?
Join the waitlist and move up by sharing!

YOUR WAITLIST POSITION: #427 of 1,247

Move up faster:
├─ Share your link
├─ Each friend who joins: Move up 10 spots
├─ Top 100: Get $3 off Early Adopter price
├─ Top 50: Get $5 off Early Adopter price
└─ Top 10: Get $7 off Early Adopter price

Your Referral Link: [___________] [Copy]

Friends Referred: 3
New Position: #397 (moved up 30 spots!)
```

**Why This Works:**
├─ Incentivizes sharing BEFORE purchase
├─ Builds waitlist momentum
├─ Creates FOMO (people want to move up)
├─ Competition drives engagement
└─ Free acquisition (they do the marketing)

---

### **7. VIRAL GROWTH PROJECTIONS**

#### **Conservative Scenario (Viral Coefficient 0.8):**
```
Week 1: 100 seed users (paid ads)
├─ 60% create shareable moment (60 shares)
├─ Average reach: 300 followers each
├─ Total impressions: 18,000
├─ Click-through rate: 3% (540 clicks)
├─ Conversion rate: 20% (108 new users)
└─ Growth: 1.08x weekly

Week 2: 208 total users (100 + 108)
├─ 108 new shares (65 actual)
├─ 19,500 impressions
├─ 585 clicks
├─ 117 conversions

Week 3: 325 total users
Week 4: 450 total users

Final: 450 early adopters
Revenue: $7,195
Viral coefficient: 0.8 (sustainable but not exponential)
```

#### **Moderate Scenario (Viral Coefficient 1.2):** ⭐
```
Week 1: 100 seed users
├─ 70% create shareable moment (70 shares)
├─ Better content quality (screenshots + stories)
├─ 21,000 impressions
├─ 3.5% CTR (735 clicks)
├─ 25% conversion (184 new users)
└─ Growth: 1.84x weekly

Week 2: 284 total users
├─ 184 new shares (129 actual)
├─ 38,700 impressions
├─ 1,355 clicks
├─ 339 conversions

Week 3: 623 total users
Week 4: 1,147 total users

Final: 1,147 early adopters
Revenue: $18,341
Viral coefficient: 1.2 (exponential growth)
```

#### **Optimistic Scenario (Viral Coefficient 1.5):**
```
Week 1: 100 seed users
├─ 80% create shareable moment (80 shares)
├─ High-quality content goes semi-viral
├─ 24,000 base impressions
├─ Some posts get 1,000+ impressions (viral)
├─ Effective reach: 40,000 impressions
├─ 4% CTR (1,600 clicks)
├─ 30% conversion (480 new users)
└─ Growth: 4.8x weekly

Week 2: 580 total users
Week 3: 2,784 total users
Week 4: 13,363 total users (cap at realistic 2,000)

Final: 2,000+ early adopters (viral explosion)
Revenue: $31,980+
Viral coefficient: 1.5+ (exponential)
```

---

### **8. USER-GENERATED CONTENT LIBRARY**

#### **Expected Content Generated (4 weeks):**
```
Visual Content:
├─ 500+ card screenshots (high-quality, shareable)
├─ 200+ couple photos using app
├─ 100+ achievement graphics
├─ 50+ video clips (TikTok, Reels)
└─ 300+ Instagram stories

Written Content:
├─ 200+ testimonial posts
├─ 100+ breakthrough moment stories
├─ 500+ social media mentions
└─ 50+ long-form reviews/posts

Community Content:
├─ 300+ question submissions
├─ 1,000+ votes cast
├─ 500+ community interactions
└─ 100+ leaderboard achievements

Total Estimated Value:
├─ If hired creators: $20,000+
├─ Authentic user content: Priceless
└─ Marketing asset library: Evergreen
```

---

### **9. IMPLEMENTATION PRIORITY**

#### **Week 1: Viral Foundation (4 hours)**
```
MUST BUILD:
├─ [2h] Unique referral code generation
├─ [1h] Referral tracking database
├─ [1h] One-click social share buttons
└─ [0h] Pre-written copy templates

Result: Basic viral loop functional
```

#### **Week 2: Amplification (8 hours)**
```
SHOULD BUILD:
├─ [3h] Public referral leaderboard
├─ [3h] Automated reward application
├─ [2h] Share graphics generator (basic)
└─ [0h] Share tracking analytics

Result: Viral mechanics optimized
```

#### **Week 3: Advanced (12 hours)**
```
NICE TO HAVE:
├─ [4h] Question card screenshot generator
├─ [4h] Achievement share graphics
├─ [2h] Waitlist position gamification
└─ [2h] Social media preview optimization

Result: Maximum viral potential
```

---

### **10. SUCCESS METRICS**

#### **Track These KPIs:**
```
Viral Growth:
├─ Viral coefficient (target: >1.0)
├─ Referral conversion rate (target: >20%)
├─ Average shares per user (target: >1.5)
├─ Social media reach (impressions)
└─ Organic traffic growth

Engagement:
├─ % users who share (target: >60%)
├─ % users who refer (target: >40%)
├─ Share-to-conversion rate
├─ Content quality (engagement on shares)
└─ Viral post identification

Content Generated:
├─ Total pieces of UGC created
├─ High-performing content
├─ Share platforms breakdown
└─ Content types distribution
```

---

## 🗄️ COMPLETE DATABASE ARCHITECTURE

### **Isolation Strategy**
- **Sandbox tables** (prefix: `sandbox_*`) = Early adopter experience (pre-launch)
- **Production tables** (no prefix) = Actual product being built (launches Feb 1)
- **Zero overlap** = Complete isolation, clean migration

---

### **SANDBOX DATABASE SCHEMA**

#### **1. Sandbox Questions Table**
```sql
-- Questions that early adopters use in sandbox playground
-- YOU manage these (50-200 curated questions)

CREATE TABLE sandbox_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_text TEXT NOT NULL,
  foundation TEXT NOT NULL, -- Trust, Communication, etc.
  vibe TEXT NOT NULL, -- chill, bold, wild
  character_count INT GENERATED ALWAYS AS (length(question_text)) STORED,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id), -- Admin who added it
  
  -- Engagement tracking
  times_shown INT DEFAULT 0,
  times_flipped INT DEFAULT 0,
  engagement_rate DECIMAL,
  
  -- Constraints
  CONSTRAINT valid_foundation CHECK (foundation IN (
    'Trust', 'Communication', 'Intimacy', 'Safety', 'Boundaries',
    'Respect', 'Playfulness', 'Vision', 'Honesty', 'Humor',
    'Emotional Intelligence', 'Integrity'
  )),
  CONSTRAINT valid_vibe CHECK (vibe IN ('chill', 'bold', 'wild')),
  CONSTRAINT character_limit CHECK (length(question_text) <= 150)
);

-- Indexes
CREATE INDEX idx_sandbox_questions_foundation ON sandbox_questions(foundation);
CREATE INDEX idx_sandbox_questions_vibe ON sandbox_questions(vibe);
CREATE INDEX idx_sandbox_questions_active ON sandbox_questions(is_active);
```

#### **2. Sandbox Sessions Table**
```sql
-- Tracks early adopter usage in sandbox playground

CREATE TABLE sandbox_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) NOT NULL,
  started_at TIMESTAMP DEFAULT NOW(),
  ended_at TIMESTAMP,
  total_questions_shown INT DEFAULT 0,
  questions_flipped INT DEFAULT 0,
  session_duration_seconds INT,
  
  -- Question tracking
  questions_shown UUID[], -- Array of sandbox_question IDs
  
  -- Session metadata
  device_type TEXT, -- mobile, desktop
  
  CONSTRAINT valid_user FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE
);

-- Indexes
CREATE INDEX idx_sandbox_sessions_user ON sandbox_sessions(user_id);
CREATE INDEX idx_sandbox_sessions_started ON sandbox_sessions(started_at);
```

#### **3. Community Question Submissions Table**
```sql
-- Early adopters submit their own question ideas

CREATE TABLE sandbox_question_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) NOT NULL,
  question_text TEXT NOT NULL,
  foundation TEXT NOT NULL,
  vibe TEXT NOT NULL,
  
  -- Moderation workflow
  status TEXT DEFAULT 'pending', -- pending, approved, rejected
  reviewed_by UUID REFERENCES profiles(id), -- Admin who reviewed
  reviewed_at TIMESTAMP,
  rejection_reason TEXT,
  
  -- Voting stats
  votes INT DEFAULT 0,
  upvotes INT DEFAULT 0,
  downvotes INT DEFAULT 0,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  
  -- Constraints
  CONSTRAINT valid_foundation CHECK (foundation IN (
    'Trust', 'Communication', 'Intimacy', 'Safety', 'Boundaries',
    'Respect', 'Playfulness', 'Vision', 'Honesty', 'Humor',
    'Emotional Intelligence', 'Integrity'
  )),
  CONSTRAINT valid_vibe CHECK (vibe IN ('chill', 'bold', 'wild')),
  CONSTRAINT valid_status CHECK (status IN ('pending', 'approved', 'rejected')),
  CONSTRAINT character_limit CHECK (length(question_text) <= 150)
);

-- Indexes
CREATE INDEX idx_sandbox_submissions_status ON sandbox_question_submissions(status);
CREATE INDEX idx_sandbox_submissions_votes ON sandbox_question_submissions(votes DESC);
CREATE INDEX idx_sandbox_submissions_user ON sandbox_question_submissions(user_id);
```

#### **4. Sandbox Votes Table**
```sql
-- Early adopters vote on community submissions

CREATE TABLE sandbox_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) NOT NULL,
  submission_id UUID REFERENCES sandbox_question_submissions(id) NOT NULL,
  vote_type TEXT NOT NULL, -- upvote, downvote
  created_at TIMESTAMP DEFAULT NOW(),
  
  -- One vote per user per submission
  UNIQUE(user_id, submission_id),
  
  CONSTRAINT valid_vote_type CHECK (vote_type IN ('upvote', 'downvote'))
);

-- Indexes
CREATE INDEX idx_sandbox_votes_submission ON sandbox_votes(submission_id);
CREATE INDEX idx_sandbox_votes_user ON sandbox_votes(user_id);
```

#### **5. Sandbox User Stats Table**
```sql
-- Engagement tracking & leaderboard

CREATE TABLE sandbox_user_stats (
  user_id UUID PRIMARY KEY REFERENCES profiles(id),
  
  -- Session stats
  total_sessions INT DEFAULT 0,
  total_questions_seen INT DEFAULT 0,
  total_questions_flipped INT DEFAULT 0,
  total_session_minutes INT DEFAULT 0,
  
  -- Community stats
  questions_submitted INT DEFAULT 0,
  questions_approved INT DEFAULT 0,
  votes_cast INT DEFAULT 0,
  votes_received INT DEFAULT 0,
  
  -- Leaderboard score (calculated)
  engagement_score INT DEFAULT 0,
  
  -- Metadata
  first_sandbox_access TIMESTAMP DEFAULT NOW(),
  last_activity TIMESTAMP DEFAULT NOW(),
  
  CONSTRAINT valid_user FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE
);

-- Indexes
CREATE INDEX idx_sandbox_stats_score ON sandbox_user_stats(engagement_score DESC);
```

---

### **PRODUCTION DATABASE (Untouched by Sandbox)**

```
Current production tables (remain isolated):
├─ profiles
├─ questions (1,500+ real questions)
├─ user_sessions (real FlipSession data)
├─ flip_packs (12 foundation packs)
├─ session_responses
├─ flip_pack_questions
└─ All other production tables

Early adopters CANNOT access these until Feb 1 launch
You (admin) build production in parallel without interference
```

---

## 🔐 ACCESS CONTROL & ROUTING

### **Route Namespace Structure**

```typescript
// PUBLIC ROUTES (No authentication required)
/waitlist              // Landing page with Early Adopter offer
/sign-in               // Clerk sign-in
/sign-up               // Clerk sign-up
/pricing               // Public pricing page
/about                 // About RelationFlips

// AUTHENTICATED ROUTES (Login required, free access)
/launch-updates        // Blog-style build updates
                       // Upgrade CTAs to Early Adopter

// EARLY ADOPTER ROUTES ($15.99 payment required)
/sandbox/playground    // Isolated app with curated questions
/sandbox/submit        // Submit question ideas
/sandbox/vote          // Vote on community submissions
/sandbox/leaderboard   // Engagement stats
/sandbox/profile       // Early adopter profile

// PRODUCTION ROUTES (Hidden until launch)
/dashboard             // Main user dashboard
/dashboard/*           // All dashboard pages
  ├─ Blocked for early adopters (pre-launch)
  ├─ Only accessible to admins (you)
  └─ Opens to all on Feb 1 launch

// ADMIN ROUTES (You only)
/admin/sandbox-questions    // Manage sandbox questions
/admin/submissions          // Moderate community submissions
/admin/analytics            // Early adopter engagement data
```

---

### **Access Control Matrix**

| Route | Free Waitlist | Early Adopter ($15.99) | Admin |
|-------|---------------|------------------------|-------|
| `/waitlist` | ✅ Public | ✅ Public | ✅ Public |
| `/launch-updates` | ✅ | ✅ | ✅ |
| `/sandbox/*` | ❌ → Upgrade CTA | ✅ | ✅ |
| `/dashboard/*` (pre-launch) | ❌ → /launch-updates | ❌ → /sandbox | ✅ |
| `/dashboard/*` (post-launch) | ✅ | ✅ | ✅ |
| `/admin/*` | ❌ | ❌ | ✅ |

---

### **Middleware Implementation**

```typescript
// File: middleware.ts or app-level route protection

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function checkUserAccess(pathname: string) {
  const { userId } = await auth();
  
  // Public routes - allow everyone
  const publicRoutes = ['/', '/waitlist', '/sign-in', '/sign-up', '/pricing'];
  if (publicRoutes.some(route => pathname.startsWith(route))) {
    return; // Allow
  }

  // Require authentication for all other routes
  if (!userId) {
    redirect('/sign-in');
  }

  // Get user profile & permissions
  const supabase = await createServerSupabaseClient();
  const { data: profile } = await supabase
    .from('profiles')
    .select('is_early_adopter, role')
    .eq('id', userId)
    .single();

  const isAdmin = profile?.role === 'admin';
  const isEarlyAdopter = profile?.is_early_adopter === true;
  const siteStatus = process.env.NEXT_PUBLIC_SITE_STATUS; // 'pre-launch' | 'live'

  // SANDBOX ROUTES (/sandbox/*)
  if (pathname.startsWith('/sandbox')) {
    // Only early adopters or admins
    if (!isEarlyAdopter && !isAdmin) {
      redirect('/launch-updates?upgrade=true'); // Show upgrade CTA
    }
    return;
  }

  // DASHBOARD ROUTES (/dashboard/*)
  if (pathname.startsWith('/dashboard')) {
    if (siteStatus === 'pre-launch') {
      // Pre-launch: Only admins can access
      if (!isAdmin) {
        // Early adopters → sandbox
        if (isEarlyAdopter) {
          redirect('/sandbox/playground');
        }
        // Free waitlist → updates
        redirect('/launch-updates');
      }
    }
    // Post-launch (siteStatus === 'live'): Everyone can access
    return;
  }

  // ADMIN ROUTES (/admin/*)
  if (pathname.startsWith('/admin')) {
    if (!isAdmin) {
      redirect('/dashboard');
    }
    return;
  }

  // LAUNCH UPDATES (/launch-updates)
  if (pathname.startsWith('/launch-updates')) {
    // All authenticated users allowed
    return;
  }
}
```

---

### **Environment Variable Control**

```bash
# .env.local

# Site launch status (controls dashboard access)
NEXT_PUBLIC_SITE_STATUS=pre-launch  # Options: 'pre-launch' | 'live'

# When 'pre-launch':
# - /dashboard blocked for non-admins
# - Early adopters → /sandbox
# - Free waitlist → /launch-updates

# When 'live' (Feb 1):
# - /dashboard open to all authenticated users
# - /sandbox routes redirect to /dashboard
# - Early adopters get full access + Community Deck
```

**Launch Day Action:**
```bash
# Change in Vercel dashboard or .env.local
NEXT_PUBLIC_SITE_STATUS=live

# Redeploy or environment auto-updates
# All authenticated users can now access /dashboard
```

---

## 💎 EARLY ADOPTER PACKAGE BREAKDOWN

### **What Early Adopters Get for $15.99**

#### **Immediate Value (Available TODAY)**
```
🎮 Sandbox Playground Access
├─ Working version of RelationFlips
├─ Curated question collection (50-200 questions)
├─ Real FlipSession experience
├─ Use with partner immediately
└─ No waiting for Feb 1 launch

💡 Community Co-Creation
├─ Submit your own question ideas
├─ Vote on other early adopters' submissions
├─ Help shape the Community Deck
├─ See your questions go live
└─ Influence product development

📊 Engagement Tracking
├─ Personal stats dashboard
├─ Leaderboard placement
├─ Contribution recognition
└─ Activity history
```

#### **Early Access (January 15 - 2 weeks early)**
```
🚀 Full Dashboard Access
├─ All 1,500+ expert questions
├─ All 12 relationship foundations
├─ Complete feature set
├─ 2 weeks before public launch
└─ Plus tier 30-day trial begins
```

#### **At Launch (February 1)**
```
💎 Standard Tier - LIFETIME
├─ Regular price: $24.99
├─ Your price: $15.99 (paid)
├─ Savings: $9 (36% off)
└─ Lifetime access forever

⚡ Plus Premium - 30 DAYS FREE
├─ AI relationship insights
├─ Voice transcription
├─ Advanced analytics
├─ Weekly reports
├─ Value: $20
└─ Then $19.99/month or cancel

🎁 Community Deck - EXCLUSIVE
├─ Questions YOU helped create
├─ Questions YOU voted for
├─ Only for early adopters
├─ Never sold separately
└─ Yours forever
```

#### **Lifetime Perks (Forever)**
```
👑 Early Adopter Status
├─ Lifetime badge on profile
├─ Visual recognition in app
├─ Community recognition
└─ "I was here first" status

🎯 Priority Support
├─ Dedicated support channel
├─ Faster response times
├─ Direct feedback to Rob
└─ VIP treatment forever

🗳️ Product Influence
├─ Vote on future features
├─ Early access to new features
├─ Beta testing opportunities
└─ Shape product roadmap

💬 Exclusive Community
├─ Early Adopter Discord
├─ Connect with other founders
├─ Share experiences
└─ Relationship growth together
```

---

### **Total Value Breakdown**

```
Sandbox Access (use TODAY):          Priceless
Standard Tier (regular $24.99):      $24.99
Plus Trial (30 days × $0.67/day):    $20.00
Community Deck (exclusive):          $15.00+
Early Access (2 weeks early):        $10.00
Priority Support (lifetime):         $50.00+
Product Influence:                   Priceless
─────────────────────────────────────────────
TOTAL VALUE:                         $120.00+
EARLY ADOPTER PRICE:                 $15.99
YOU SAVE:                            $104.00+ (87% OFF)
```

---

## 🎨 WAITLIST PAGE ARCHITECTURE

### **Page Structure**

```
┌──────────────────────────────────────┐
│  1. EARLY ADOPTER BANNER (TOP)       │
│     - Purple → Pink → Coral gradient │
│     - "Start Using TODAY - $15.99"   │
│     - Scrolls to offer section       │
│     - Dismissible (X button)         │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│  2. HERO SECTION (UNCHANGED)         │
│     - Keep current card demo         │
│     - VibeCheck™ selector            │
│     - Auto-playing animation         │
│     - "Join Waitlist" CTA            │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│  3. EARLY ADOPTER PACKAGE            │
│     (Banner scrolls here)            │
│     - Complete value breakdown       │
│     - $15.99 pricing                 │
│     - Stripe checkout button         │
│     - "Join 1,247 Early Adopters"    │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│  4. SANDBOX HIGHLIGHT                │
│     - "Use TODAY" emphasis           │
│     - Sandbox preview/screenshot     │
│     - Immediate value messaging      │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│  5. COMMUNITY DECK SECTION           │
│     - Co-creation explanation        │
│     - Submit → Vote → Curate → Own   │
│     - Exclusive value prop           │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│  6. TIMELINE SECTION                 │
│     - TODAY: Sandbox access          │
│     - Jan 15: Early access           │
│     - Feb 1: Community Deck          │
│     - FOREVER: Early Adopter status  │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│  7. PROBLEM/SOLUTION                 │
│     (Current component)              │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│  8. COMPARISON SECTION               │
│     - Physical cards vs Digital      │
│     - $20-30 per deck vs $15.99      │
│     - Limited vs 1,500+ questions    │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│  9. FOUNDATIONS GRID                 │
│     (Current component)              │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│  10. FEATURES SECTION                │
│     (Current component)              │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│  11. FINAL CTA                       │
│     - Stripe $15.99 checkout         │
│     - Social proof                   │
│     - Urgency (Feb 1 deadline)       │
└──────────────────────────────────────┘
```

---

### **Early Adopter Banner Component Spec**

```typescript
// File: components/landing/EarlyAdopterBanner.tsx

Features:
├─ Sleek Tailwind UI style
├─ Purple → Pink → Coral gradient
├─ Dismissible with X button (saves to localStorage)
├─ Smooth scroll to #early-adopter-offer
├─ Mobile responsive messaging
└─ Dynamic early adopter count

Desktop Message:
"Start Using TODAY - $15.99 • Sandbox access • Community co-creation • 30 days Plus FREE →"

Mobile Message:
"Early Adopter - $15.99 • Use sandbox TODAY →"

Props:
├─ earlyAdopterCount: number (default: 1247)
├─ dismissible: boolean (default: true)
└─ className: string (optional)
```

---

## 🚀 IMPLEMENTATION ROADMAP

### **UPDATED TIMELINE: Sandbox + Social Sharing Combined**

**Total Development Time:** ~80 hours over 4 weeks
**Key Change:** Sandbox is now Priority 1 (viral content engine), not optional

---

### **Week 1: Viral Foundation (25 hours)**

**Goal:** Launch viral-ready waitlist page with basic sharing mechanics

**Build:**
```
1. Updated /waitlist Page (13 hours)
   ├─ EarlyAdopterBanner.tsx (2h)
   ├─ EarlyAdopterPackage.tsx (3h)
   ├─ SandboxHighlight.tsx (2h)
   ├─ CommunityDeckSection.tsx (2h)
   ├─ TimelineSection.tsx (2h)
   └─ Update FinalCTA.tsx with Stripe (2h)

2. Basic Referral System (4 hours)
   ├─ Generate unique referral codes (1h)
   ├─ Referral tracking database (1h)
   ├─ Apply referral discounts ($2 off) (1h)
   └─ Track conversions (1h)

3. One-Click Social Share (4 hours)
   ├─ Share button components (2h)
   ├─ Pre-populated copy templates (1h)
   ├─ Platform integration (Twitter, FB, LinkedIn) (1h)
   └─ Track shares in analytics (optional)

4. Stripe Integration (4 hours)
   ├─ $15.99 checkout flow (2h)
   ├─ Webhook handler (mark is_early_adopter) (1h)
   └─ Post-purchase redirect to /sandbox/welcome (1h)
```

**Deliverables:**
- ✅ Viral-ready waitlist page live
- ✅ Stripe payment flow working
- ✅ Basic referral mechanics functional
- ✅ Social share buttons active

**Result:** Can start acquiring early adopters with viral mechanics

---

### **Week 2: Sandbox Content Engine (40 hours)**

**Goal:** Launch sandbox playground that creates shareable experiences

**Build:**
```
1. Database Setup (4 hours)
   ├─ Execute sandbox schema SQL (1h)
   ├─ Create indexes (1h)
   ├─ Set up RPC functions (1h)
   └─ Test database operations (1h)

2. Seed Sandbox Questions (6 hours)
   ├─ Write/curate 100-150 questions (4h)
   ├─ Balance across 12 foundations (1h)
   └─ Mix chill/bold/wild vibes (1h)

3. /sandbox/playground Page (10 hours)
   ├─ Load questions from sandbox_questions (2h)
   ├─ UniversalFlipCard integration (3h)
   ├─ Session tracking (sandbox_sessions) (2h)
   ├─ Navigation & progress (2h)
   └─ Welcome modal for first-time (1h)

4. /sandbox/submit Page (6 hours)
   ├─ Question submission form (3h)
   ├─ Foundation & vibe selectors (1h)
   ├─ Validation & character counter (1h)
   └─ Success confirmation (1h)

5. /sandbox/vote Page (8 hours)
   ├─ Display approved submissions (3h)
   ├─ Upvote button with tracking (2h)
   ├─ "Already voted" state (1h)
   ├─ Sort by votes (1h)
   └─ Filter by foundation/vibe (1h)

6. /sandbox/leaderboard Page (4 hours)
   ├─ Top contributors display (2h)
   ├─ Personal stats (1h)
   └─ Engagement scoring (1h)

7. /sandbox/profile Page (2 hours)
   ├─ Personal dashboard (1h)
   └─ Stats & history (1h)
```

**Deliverables:**
- ✅ Full sandbox environment live
- ✅ Early adopters using sandbox TODAY
- ✅ Question submission/voting active
- ✅ Shareable content being created

**Result:** Viral content engine operational

---

### **Week 3: Social Amplification (15 hours)**

**Goal:** Maximize viral spread with advanced sharing features

**Build:**
```
1. Referral Leaderboard (3 hours)
   ├─ Public leaderboard on /waitlist (2h)
   └─ Real-time updates (1h)

2. Automated Reward System (3 hours)
   ├─ Apply Plus bonus days (1h)
   ├─ Email notifications of rewards (1h)
   └─ Reward milestone tracking (1h)

3. Share Graphics Generator (4 hours)
   ├─ "I'm a Founding Member" badge (2h)
   ├─ Auto-generate with user name (1h)
   └─ QR code with referral link (1h)

4. Question Card Sharing (3 hours)
   ├─ "Share this question" button (1h)
   ├─ Beautiful card graphic generation (2h)
   └─ Social media integration (optional)

5. Achievement Sharing (2 hours)
   ├─ Milestone detection (1h)
   └─ Share prompts (1h)
```

**Deliverables:**
- ✅ Referral rewards automated
- ✅ Public leaderboard driving competition
- ✅ Share graphics being generated
- ✅ Viral loops optimized

**Result:** Maximum viral coefficient achieved

---

### **Week 4: Launch Prep & Admin Tools (20 hours)**

**Goal:** Prepare for Feb 1 launch, build admin moderation

**Build:**
```
1. Admin Tools (12 hours)
   ├─ /admin/sandbox-questions (4h)
   ├─ /admin/submissions moderation (4h)
   └─ /admin/analytics dashboard (4h)

2. Launch Migration Scripts (3 hours)
   ├─ Community Deck migration SQL (2h)
   └─ Test in staging (1h)

3. Launch Communications (3 hours)
   ├─ Email sequences in Loops.so (2h)
   └─ Social media assets (1h)

4. Final QA & Polish (2 hours)
   ├─ Test complete user journey (1h)
   └─ Bug fixes (1h)
```

**Deliverables:**
- ✅ Admin can moderate submissions
- ✅ Launch scripts ready
- ✅ Communication sequences set up
- ✅ Platform stable and tested

**Result:** Ready for Feb 1 launch

---

### **DEVELOPMENT PHASE SUMMARY**

```
Week 1 (25h): Viral waitlist + basic referrals
Week 2 (40h): Sandbox content engine
Week 3 (15h): Social amplification features
Week 4 (20h): Admin tools + launch prep

Total: 100 hours (2.5 weeks full-time equivalent)

Critical Path:
├─ Week 1: MUST complete (enables revenue)
├─ Week 2: MUST complete (enables viral growth)
├─ Week 3: SHOULD complete (optimizes virality)
└─ Week 4: CAN defer some admin tools post-launch
```

---

## 📋 COMPLETE IMPLEMENTATION CHECKLIST

### **Pre-Launch (Now - Jan 31) - UPDATED WITH VIRAL PRIORITIES**

**Week 1: Viral Foundation ⭐⭐⭐⭐⭐ CRITICAL**
- [ ] Create EarlyAdopterBanner.tsx component (2h)
- [ ] Create EarlyAdopterPackage.tsx component (3h)
- [ ] Create SandboxHighlight.tsx component (2h)
- [ ] Create CommunityDeckSection.tsx component (2h)
- [ ] Create TimelineSection.tsx component (2h)
- [ ] Update FinalCTA.tsx with Stripe integration (2h)
- [ ] Update /waitlist/page.tsx with new structure (included above)
- [ ] **NEW:** Build referral code generation system (1h)
- [ ] **NEW:** Create referrals database table (1h)
- [ ] **NEW:** Apply referral discounts ($2 off) (1h)
- [ ] **NEW:** Track referral conversions (1h)
- [ ] **NEW:** Add one-click social share buttons (2h)
- [ ] **NEW:** Create share copy templates (1h)
- [ ] **NEW:** Platform integration (Twitter/FB/LinkedIn) (1h)
- [ ] Test Stripe checkout flow ($15.99) (included)
- [ ] Test post-purchase redirect to /sandbox/welcome (included)
- [ ] Mobile responsiveness testing (included)
- [ ] **Deploy to production** ✅

**Expected Result:** Viral-ready waitlist live, early adopters can purchase and share

---

**Week 2: Sandbox Content Engine ⭐⭐⭐⭐⭐ CRITICAL**
- [ ] Execute sandbox database schema SQL (1h)
- [ ] Create database indexes (1h)
- [ ] Set up RPC functions for stats (1h)
- [ ] Test database operations (1h)
- [ ] Write/curate 100-150 sandbox questions (4h)
- [ ] Balance questions across 12 foundations (1h)
- [ ] Mix chill/bold/wild vibes appropriately (1h)
- [ ] Build /sandbox/playground page (10h total):
  - [ ] Load questions from sandbox_questions table (2h)
  - [ ] Integrate UniversalFlipCard component (3h)
  - [ ] Session tracking (sandbox_sessions) (2h)
  - [ ] Navigation & progress tracking (2h)
  - [ ] Welcome modal for first-time users (1h)
- [ ] Build /sandbox/submit page (6h total):
  - [ ] Question submission form (3h)
  - [ ] Foundation & vibe selectors (1h)
  - [ ] Validation & character counter (1h)
  - [ ] Success confirmation (1h)
- [ ] Build /sandbox/vote page (8h total):
  - [ ] Display approved submissions (3h)
  - [ ] Upvote button with tracking (2h)
  - [ ] "Already voted" state management (1h)
  - [ ] Sort by votes functionality (1h)
  - [ ] Filter by foundation/vibe (1h)
- [ ] Build /sandbox/leaderboard page (4h total):
  - [ ] Top contributors display (2h)
  - [ ] Personal stats integration (1h)
  - [ ] Engagement scoring (1h)
- [ ] Build /sandbox/profile page (2h total):
  - [ ] Personal dashboard (1h)
  - [ ] Stats & history display (1h)
- [ ] Implement Stripe webhook handler (3h total):
  - [ ] Process payment confirmation (1h)
  - [ ] Mark user as is_early_adopter (1h)
  - [ ] Send welcome email via Loops.so (1h)
- [ ] Test complete early adopter journey (included)
- [ ] **Deploy sandbox to production** ✅

**Expected Result:** Sandbox live, users creating shareable content

---

**Week 3: Social Amplification ⭐⭐⭐⭐ HIGH PRIORITY**
- [ ] Build public referral leaderboard (3h total):
  - [ ] Display on /waitlist page (2h)
  - [ ] Real-time updates (1h)
- [ ] Build automated reward system (3h total):
  - [ ] Apply Plus bonus days automatically (1h)
  - [ ] Email notifications for rewards (1h)
  - [ ] Milestone tracking (1h)
- [ ] Build share graphics generator (4h total):
  - [ ] "I'm a Founding Member" badge (2h)
  - [ ] Auto-generate with user name (1h)
  - [ ] QR code with referral link (1h)
- [ ] Build question card sharing (3h total):
  - [ ] "Share this question" button (1h)
  - [ ] Beautiful card graphic generation (2h)
- [ ] Build achievement sharing (2h total):
  - [ ] Milestone detection (1h)
  - [ ] Share prompts (1h)
- [ ] **Monitor viral growth metrics**
- [ ] **Optimize based on early data**
- [ ] **Deploy social features** ✅

**Expected Result:** Viral loops optimized, growth accelerating

---

**Week 4: Admin Tools & Launch Prep ⭐⭐⭐ IMPORTANT**
- [ ] Build /admin/sandbox-questions page (4h total):
  - [ ] Add/edit/delete questions interface (2h)
  - [ ] Engagement stats display (1h)
  - [ ] Toggle active/inactive (1h)
- [ ] Build /admin/submissions moderation page (4h total):
  - [ ] Review pending submissions (2h)
  - [ ] Approve/reject with reason (1h)
  - [ ] Filter by status/foundation (1h)
- [ ] Build /admin/analytics dashboard (4h total):
  - [ ] Early adopter engagement metrics (2h)
  - [ ] Sandbox usage stats (1h)
  - [ ] Community deck preview (1h)
- [ ] Write migration SQL scripts (2h)
- [ ] Test migration in staging environment (1h)
- [ ] Prepare launch email sequence in Loops.so (2h)
- [ ] Create Community Deck announcement (1h)
- [ ] Document launch day procedures (included - this playbook)
- [ ] Final QA testing (2h)
- [ ] Backup all databases (included in launch day)
- [ ] **Review & approve first community submissions**
- [ ] **Monitor early adopter engagement daily**
- [ ] **Collect testimonials from early users**
- [ ] **Prepare launch day marketing materials**

**Expected Result:** Ready for seamless Feb 1 launch

---

### **Launch Day (February 1) - UPDATED PROCEDURES**

**Pre-Launch Review (7am MST):**
- [ ] Review viral growth metrics (current early adopter count)
- [ ] Review top community submissions for Community Deck
- [ ] Check sandbox engagement stats
- [ ] Verify all systems operational
- [ ] Backup production database

**Morning Deployment (8am MST):**
- [ ] Change `NEXT_PUBLIC_SITE_STATUS=live` in Vercel
- [ ] Deploy to Vercel
- [ ] Test /dashboard access for all users
- [ ] Verify /sandbox redirects to /dashboard
- [ ] Check early adopter badge display
- [ ] Verify Community Deck access (early adopters only)

**Midday Migration (12pm MST):**
- [ ] Execute Community Deck migration scripts:
  - [ ] Migrate approved submissions to questions table
  - [ ] Create Community Deck FlipPack
  - [ ] Link questions to Community Deck
- [ ] Send "We're LIVE!" email via Loops.so (to all early adopters)
- [ ] Post social media launch announcements
- [ ] **Share user-generated content from sandbox**
- [ ] Monitor Vercel logs for errors
- [ ] Monitor viral spread of launch announcements

**Afternoon Monitoring (3pm MST):**
- [ ] Check early adopter feedback
- [ ] Verify Community Deck access working
- [ ] Monitor Plus tier trial activations
- [ ] Respond to support tickets
- [ ] **Track social media engagement**
- [ ] **Monitor referral activity**

**Evening Review (6pm MST):**
- [ ] Review analytics (users, sessions, errors)
- [ ] Send follow-up email to non-active users
- [ ] Archive sandbox tables (optional - keep for analytics)
- [ ] **Count total early adopters acquired**
- [ ] **Calculate actual viral coefficient**
- [ ] **Celebrate launch!** 🎉

---

### **Post-Launch (Feb 2+) - VIRAL GROWTH MONITORING**

**Week 1:**
- [ ] Monitor Plus tier conversion rates
- [ ] Track viral growth continuation (referrals)
- [ ] Collect post-launch testimonials
- [ ] Send "How's it going?" survey
- [ ] Review Community Deck engagement
- [ ] **Identify top sharers (acknowledge publicly)**
- [ ] **Share user success stories**
- [ ] Plan first product update

**Week 2:**
- [ ] Analyze early adopter retention
- [ ] Review Plus tier churn
- [ ] Optimize onboarding flow based on data
- [ ] **Calculate final viral coefficient**
- [ ] **Document viral growth learnings**
- [ ] Plan next feature releases

**Month 1:**
- [ ] Calculate ROI from early adopter program
- [ ] Calculate ROI from viral growth vs paid ads
- [ ] Document lessons learned
- [ ] Plan future growth initiatives
- [ ] **Build referral program for post-launch users**
- [ ] **Create case studies from early adopters**

---

## 🎯 KEY METRICS TO TRACK

### **Pre-Launch Metrics - VIRAL GROWTH FOCUS**

**Early Adopter Acquisition (Updated):**
```
Primary Metrics:
├─ Total early adopters (target: 650-1,000)
├─ Daily signup rate
├─ Conversion rate (/waitlist visitors → purchases: target 20-25%)
├─ Upgrade rate (free waitlist → early adopter)
├─ Revenue generated

VIRAL GROWTH METRICS: ⭐ NEW
├─ Viral coefficient (target: >1.0)
├─ Organic traffic % (from referrals/social)
├─ Paid traffic % (from ads)
├─ Cost per acquisition (CPA)
├─ Referral conversion rate (target: >20%)
└─ Average shares per user (target: >1.5)

Current Status Example:
├─ Early adopters: 247 (38% of conservative target)
├─ Revenue: $3,945 ($15.99 × 247)
├─ Viral coefficient: 1.2 (EXPONENTIAL GROWTH ✅)
├─ Organic: 68% (viral working!)
├─ Paid: 32%
└─ Days remaining: 4
```

**Sandbox Engagement:**
```
Usage Metrics:
├─ Daily active users (DAU) - target: 60%+ of early adopters
├─ Average session duration - target: 10+ minutes
├─ Questions per session - target: 5+
├─ Return usage rate - target: 60%+ come back daily
└─ Session completion rate

Community Participation:
├─ Questions submitted - target: 20%+ submit
├─ Votes cast - target: 40%+ vote
├─ Repeat participation rate
├─ Top contributor engagement
└─ Submission quality score

Healthy Benchmarks:
├─ 60%+ return daily (habit forming)
├─ 10+ minutes avg session (real engagement)
├─ 5+ questions per session (meaningful use)
├─ 20%+ submit questions (invested)
└─ 40%+ vote on submissions (community building)
```

**Viral Content Creation: ⭐ NEW**
```
User-Generated Content Tracking:
├─ Card screenshots shared (target: 60%+ users)
├─ Social media posts (count by platform)
├─ Breakthrough moment stories (qualitative)
├─ Couple photos/videos using app
└─ Achievement shares (leaderboard, milestones)

Social Media Metrics:
├─ Total impressions (reach)
├─ Engagement rate (likes, comments, shares)
├─ Click-through rate to referral links (target: 3%+)
├─ Conversion rate from social clicks (target: 20-25%)
└─ Viral posts (>1,000 impressions)

Content Quality Indicators:
├─ Average engagement per share
├─ Reshare/retweet rate
├─ Comment sentiment (positive/negative)
├─ Save/bookmark rate
└─ Platform performance (which platforms convert best)
```

**Referral System Performance: ⭐ NEW**
```
Referral Metrics:
├─ Total referral links created
├─ Referral clicks (traffic from links)
├─ Referral conversion rate (target: >20%)
├─ Average referrals per user (target: 1.5+)
├─ Top referrers (leaderboard)
└─ Referral reward redemptions

Leaderboard Activity:
├─ Top 10 referrers (public recognition)
├─ Competition engagement (users trying to rank)
├─ Reward milestone hits (1, 3, 5, 10 friends)
└─ Lifetime Plus unlocks (10+ referrals)

Waitlist Gamification (Pre-Purchase):
├─ Position improvements from sharing
├─ Discount unlocks (top 100/50/10)
├─ Conversion rate: waitlist → early adopter
└─ Share-to-convert rate
```

**Community Deck Pipeline:**
```
Track:
├─ Total submissions
├─ Submissions approved (%) - target: 30-40%
├─ Average votes per submission
├─ Top voted questions (Community Deck candidates)
├─ Submission quality trends
└─ Voting participation rate

Target for Community Deck (Feb 1):
├─ 50-100 approved questions
├─ Minimum 10 votes each
├─ Balanced across 12 foundations
├─ Mix of all three vibes (chill/bold/wild)
└─ Quality threshold maintained
```

---

### **Launch Day Metrics - UPDATED**

```
Technical Launch:
├─ Dashboard access success rate (target: 100%)
├─ Community Deck unlock success (early adopters)
├─ Early adopter badge display (verification)
├─ Plus trial activation (target: 95%+)
├─ Error rate (target: <1%)
├─ Server performance (response times)
└─ Support ticket volume (<10/hour target)

Viral Launch Momentum: ⭐ NEW
├─ Launch day social shares (early adopters sharing)
├─ Launch day impressions (organic reach)
├─ Launch day traffic (from viral vs paid)
├─ Launch day conversions (new users from viral)
├─ Media mentions/coverage (if any)
└─ Launch day viral coefficient

Success Criteria:
├─ <1% error rate ✅
├─ 100% Community Deck access for early adopters ✅
├─ 95%+ Plus trial activation ✅
├─ <10 support tickets/hour ✅
├─ Viral coefficient maintained or improved ⭐ NEW
└─ User-generated launch content created ⭐ NEW
```

---

### **Post-Launch Metrics (Month 1) - VIRAL TRACKING**

```
Revenue & Conversions:
├─ Plus tier conversion rate (target: 50-60%)
├─ MRR from Plus conversions
├─ Standard tier sales (non-early adopters)
├─ Total revenue
├─ Customer acquisition cost (CAC)
└─ Lifetime value (LTV) estimates

Engagement & Retention:
├─ Daily active users (DAU)
├─ Weekly active users (WAU)
├─ Monthly active users (MAU)
├─ DAU/MAU ratio (stickiness - target: >25%)
├─ Average sessions per user
├─ Average questions per session
├─ Community Deck usage rate
└─ Feature adoption rates

Viral Growth (Post-Launch): ⭐ NEW
├─ Ongoing viral coefficient (should stay >0.8)
├─ Organic growth rate (new users from existing)
├─ Referral program participation (post-launch users)
├─ Social sharing continuation
├─ User-generated content production
└─ Word-of-mouth attribution

Retention Analysis:
├─ Day 1, 7, 30 retention
├─ Plus tier churn rate (target: <10% monthly)
├─ Early adopter retention vs general users
├─ Community Deck impact on retention
├─ Referrer retention (users who refer stay longer)
└─ Cohort analysis

Content Performance: ⭐ NEW
├─ Total UGC created (ongoing)
├─ High-performing content identification
├─ Reuse of UGC in marketing
├─ Testimonial quality & quantity
└─ Brand mention sentiment
```

---

### **CRITICAL SUCCESS INDICATORS**

**Week 1 Post-Launch:**
```
Must Achieve:
├─ Viral coefficient >0.8 (sustainable growth)
├─ 40%+ early adopters using Community Deck
├─ 30%+ Plus trial users engaging with AI features
├─ <5% early adopter churn
└─ Positive user sentiment (NPS >40)

Warning Signs:
├─ Viral coefficient <0.5 (decay)
├─ <20% Community Deck usage (value not seen)
├─ >15% Plus trial cancellations week 1
├─ High support volume (confused users)
└─ Negative social sentiment
```

**Month 1 Goals:**
```
Revenue:
├─ $10K+ pre-launch revenue (early adopters)
├─ $7K+ MRR from Plus conversions
├─ $5K+ from post-launch Standard sales
└─ Total Month 1: $22K+

Growth:
├─ 650-1,000 early adopters (viral growth)
├─ 300-500 post-launch users (organic + paid)
├─ Total users: 950-1,500
└─ Viral coefficient maintained >0.8

Engagement:
├─ 50%+ DAU/WAU ratio
├─ 40%+ using Community Deck
├─ 60%+ Plus conversion
└─ <10% churn
```

---

## 💡 CRITICAL SUCCESS FACTORS

### **What Makes This Work**

1. **Immediate Value**
   - Sandbox access TODAY (not "join waitlist and wait")
   - Early adopters use product immediately
   - Creates instant gratification

2. **Community Investment**
   - Submit questions = ownership
   - Vote on submissions = influence
   - Community Deck = exclusive reward
   - Builds sunk cost and commitment

3. **Complete Isolation**
   - Sandbox tables separate from production
   - Early adopters never see /dashboard being built
   - Clean architecture for launch transition
   - No interference with production development

4. **Premium Positioning**
   - $15.99 = serious purchase, not impulse
   - 87% savings = massive perceived value
   - Early Adopter status = exclusive identity
   - Community Deck = competitive moat

5. **Clean Launch Transition**
   - One environment variable flip
   - Automated migration scripts
   - Seamless user experience
   - Early adopters rewarded, not disrupted

---

### **What Could Go Wrong (Risk Mitigation)**

**Risk 1: Low Early Adopter Conversion**
```
Mitigation:
├─ Strong value messaging ($120+ for $15.99)
├─ Immediate value (sandbox TODAY)
├─ Social proof (show counter)
├─ Urgency (Feb 1 deadline)
└─ Testimonials from early users
```

**Risk 2: Poor Sandbox Engagement**
```
Mitigation:
├─ High-quality curated questions
├─ Gamification (leaderboard)
├─ Community features (submit, vote)
├─ Regular communication via email
└─ In-app encouragement/nudges
```

**Risk 3: Launch Day Technical Issues**
```
Mitigation:
├─ Test migration in staging first
├─ Backup all databases before launch
├─ Monitor Vercel logs in real-time
├─ Have rollback plan ready
└─ Pre-write support responses
```

**Risk 4: Low Plus Tier Conversion**
```
Mitigation:
├─ 30-day trial (habit formation)
├─ Regular AI insights during trial
├─ Show value throughout trial
├─ Email sequence highlighting Plus features
└─ Discount offer at trial end (optional)
```

**Risk 5: Community Deck Quality Issues**
```
Mitigation:
├─ Manual moderation (approve before voting)
├─ Clear submission guidelines
├─ Vote threshold requirement (min 10 votes)
├─ Your final review before migration
└─ Can exclude poor quality questions
```

---

## 📞 COMMUNICATION STRATEGY

### **Email Sequences (via Loops.so)**

**Sequence 1: Early Adopter Welcome**
```
Email 1 (Immediate):
Subject: "Welcome to the Early Adopter Circle! 🎉"
├─ Thank you for joining
├─ Here's your sandbox access
├─ How to get started
└─ Community guidelines

Email 2 (Day 2):
Subject: "Have you tried the sandbox yet?"
├─ Quick start guide
├─ Submit your first question
├─ Vote on community submissions
└─ Leaderboard challenge

Email 3 (Day 7):
Subject: "You're in the top 10% of early adopters!"
├─ Personal stats
├─ Community highlights
├─ Sneak peek at Community Deck
└─ Early access coming soon (Jan 15)

Email 4 (Jan 14):
Subject: "Tomorrow: Full access unlocks 🚀"
├─ Early access starts tomorrow
├─ What's new in full version
├─ Plus trial begins
└─ How to maximize your trial
```

**Sequence 2: Launch Announcement**
```
Email 1 (Feb 1 - 8am):
Subject: "We're LIVE! 🎉"
├─ Launch announcement
├─ Community Deck now available
├─ Thank you to early adopters
└─ What's next

Email 2 (Feb 2):
Subject: "Introducing the Community Deck"
├─ Here are the questions YOU created
├─ Top contributors recognition
├─ How to access Community Deck
└─ Keep the conversation going
```

**Sequence 3: Plus Trial**
```
Email 1 (Day 7 of trial):
Subject: "Your AI insights are amazing!"
├─ Highlight insights they've received
├─ Show value of Plus tier
├─ 23 days left in trial
└─ Try voice features

Email 2 (Day 21 of trial):
Subject: "9 days left in your Plus trial"
├─ Usage summary
├─ What you'll lose if you cancel
├─ Special early adopter discount (optional)
└─ Easy upgrade link

Email 3 (Day 28 of trial):
Subject: "Last chance to keep Plus features"
├─ Trial ends in 2 days
├─ One-click upgrade
├─ No pressure to continue
└─ Can always rejoin later
```

---

### **In-App Messaging**

**Sandbox Playground:**
```
First visit:
"Welcome to the sandbox! This is your preview of RelationFlips. 
Try these curated questions with your partner, then submit 
your own ideas and vote on the community's submissions!"

After 5 questions:
"Loving it? Submit your own question that deepened YOUR relationship!"

After first submission:
"Great question! Now vote on others' submissions to help build 
the Community Deck."
```

**Launch Updates Page:**
```
Free waitlist users:
"Upgrade to Early Adopter for $15.99 and start using the 
sandbox TODAY. Join 1,247 early adopters building this with us!"

Early adopters:
"Thanks for being an early adopter! Access your sandbox playground 
and start building the Community Deck."
```

---

## 🎓 OPEN QUESTIONS & DECISIONS NEEDED

### **Immediate Decisions (Before Build)**

1. **Sandbox Question Count**
   - How many questions to seed? (50? 100? 200?)
   - Recommendation: 100 questions (8-10 per foundation, mixed vibes)

2. **Community Deck Threshold**
   - Minimum votes for inclusion? (5? 10? 20?)
   - Recommendation: 10 votes minimum

3. **Submission Moderation**
   - Auto-approve or manual review before voting?
   - Recommendation: Manual review (quality control)

4. **Early Adopter Counter**
   - Show live count on /waitlist? (if yes, current count?)
   - Recommendation: Show if >500, otherwise use time-based urgency

5. **Early Access Date**
   - Jan 15 confirmed? (2 weeks before launch)
   - Recommendation: Yes, stick with Jan 15

---

### **Strategic Decisions (This Week)**

6. **Plus Trial Length**
   - 30 days confirmed? (or 60/90?)
   - Recommendation: 30 days (optimal for habit formation + conversion)

7. **Community Deck Size**
   - Target number of questions? (50? 100? 200?)
   - Recommendation: 50-100 questions (quality over quantity)

8. **Sandbox Features**
   - Which features enabled? (voice? insights? basic only?)
   - Recommendation: Basic FlipSession only (save Plus features for trial)

9. **Admin Time Commitment**
   - Can you moderate submissions daily?
   - Recommendation: 15-30 min/day to review & approve

10. **Marketing Budget**
    - Any paid ads for early adopter acquisition?
    - Recommendation: Organic first, paid ads post-launch

---

## 📚 APPENDIX

### **A. Database RPC Functions**

```sql
-- Increment sandbox user stats
CREATE OR REPLACE FUNCTION increment_sandbox_stat(
  p_user_id UUID,
  p_stat TEXT
) RETURNS VOID AS $$
BEGIN
  IF p_stat = 'questions_submitted' THEN
    UPDATE sandbox_user_stats
    SET questions_submitted = questions_submitted + 1,
        last_activity = NOW()
    WHERE user_id = p_user_id;
  ELSIF p_stat = 'votes_cast' THEN
    UPDATE sandbox_user_stats
    SET votes_cast = votes_cast + 1,
        last_activity = NOW()
    WHERE user_id = p_user_id;
  ELSIF p_stat = 'sessions_completed' THEN
    UPDATE sandbox_user_stats
    SET total_sessions = total_sessions + 1,
        last_activity = NOW()
    WHERE user_id = p_user_id;
  END IF;
  
  -- Recalculate engagement score
  UPDATE sandbox_user_stats
  SET engagement_score = (
    total_sessions * 10 +
    questions_submitted * 50 +
    questions_approved * 100 +
    votes_cast * 5 +
    votes_received * 10
  )
  WHERE user_id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- Increment submission votes
CREATE OR REPLACE FUNCTION increment_sandbox_vote(
  p_submission_id UUID
) RETURNS VOID AS $$
BEGIN
  UPDATE sandbox_question_submissions
  SET votes = votes + 1,
      upvotes = upvotes + 1
  WHERE id = p_submission_id;
  
  -- Update submission author's stats
  UPDATE sandbox_user_stats
  SET votes_received = votes_received + 1
  WHERE user_id = (
    SELECT user_id 
    FROM sandbox_question_submissions 
    WHERE id = p_submission_id
  );
END;
$$ LANGUAGE plpgsql;
```

---

### **B. Launch Day Migration Script**

```sql
-- ============================================
-- LAUNCH DAY MIGRATION SCRIPT
-- Execute on February 1, 2026
-- ============================================

BEGIN;

-- 1. Create Community Deck FlipPack
INSERT INTO flip_packs (
  id,
  name,
  description,
  is_premium,
  is_community,
  display_order,
  created_at
)
VALUES (
  gen_random_uuid(),
  'Community Deck',
  'Questions created and voted on by early adopters - exclusive forever',
  false,
  true,
  99, -- Display last
  NOW()
)
RETURNING id INTO @community_pack_id;

-- 2. Migrate approved community questions
INSERT INTO questions (
  question_text,
  foundation,
  vibe,
  character_count,
  source,
  created_at
)
SELECT 
  question_text,
  foundation,
  vibe,
  length(question_text),
  'community_deck',
  created_at
FROM sandbox_question_submissions
WHERE status = 'approved'
  AND votes >= 10; -- Minimum threshold

-- 3. Link questions to Community Deck pack
INSERT INTO flip_pack_questions (flip_pack_id, question_id)
SELECT 
  @community_pack_id,
  q.id
FROM questions q
WHERE q.source = 'community_deck';

-- 4. Mark early adopters with access
UPDATE profiles
SET has_community_deck_access = true
WHERE is_early_adopter = true;

-- 5. Archive sandbox sessions (optional - keep for analytics)
-- No action needed - keep sandbox_* tables for historical data

COMMIT;

-- Verify migration
SELECT 
  'Community Deck Questions' AS metric,
  COUNT(*) AS count
FROM flip_pack_questions
WHERE flip_pack_id = @community_pack_id
UNION ALL
SELECT 
  'Early Adopters with Access',
  COUNT(*)
FROM profiles
WHERE has_community_deck_access = true;
```

---

### **C. Stripe Webhook Handler Pseudocode**

```typescript
// app/api/webhooks/stripe/route.ts

import { stripe } from '@/lib/stripe';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { sendWelcomeEmail } from '@/lib/loops';

export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature');
  const body = await req.text();
  
  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return new Response('Webhook Error', { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    
    // Get user ID from metadata
    const userId = session.metadata.user_id;
    
    // Mark as early adopter in Supabase
    const supabase = await createServerSupabaseClient();
    await supabase
      .from('profiles')
      .update({
        is_early_adopter: true,
        early_adopter_joined_at: new Date().toISOString(),
        purchased_products: ['standard']
      })
      .eq('id', userId);
    
    // Create sandbox user stats entry
    await supabase
      .from('sandbox_user_stats')
      .insert({
        user_id: userId,
        first_sandbox_access: new Date().toISOString()
      });
    
    // Send welcome email via Loops.so
    await sendWelcomeEmail(userId);
  }

  return new Response(JSON.stringify({ received: true }), {
    status: 200,
  });
}
```

---

### **D. Key File Locations**

```
/app
├── /waitlist
│   └── page.tsx (v3.1.0 - with Early Adopter banner)
├── /launch-updates
│   └── page.tsx (blog-style updates + upgrade CTAs)
├── /sandbox
│   ├── /playground
│   │   └── page.tsx (FlipSession with sandbox_questions)
│   ├── /submit
│   │   └── page.tsx (question submission form)
│   ├── /vote
│   │   └── page.tsx (community voting interface)
│   ├── /leaderboard
│   │   └── page.tsx (engagement stats & rankings)
│   └── /profile
│       └── page.tsx (personal stats dashboard)
├── /dashboard
│   └── page.tsx (production - blocked until launch)
└── /admin
    ├── /sandbox-questions
    │   └── page.tsx (manage sandbox questions)
    ├── /submissions
    │   └── page.tsx (moderate community submissions)
    └── /analytics
        └── page.tsx (early adopter engagement data)

/components
├── /landing
│   ├── EarlyAdopterBanner.tsx (NEW - top banner)
│   ├── EarlyAdopterPackage.tsx (NEW - main offer)
│   ├── SandboxHighlight.tsx (NEW - immediate value)
│   ├── CommunityDeckSection.tsx (NEW - co-creation)
│   ├── TimelineSection.tsx (NEW - journey visualization)
│   ├── HeroSection.tsx (KEEP - card demo)
│   ├── ProblemSolution.tsx (KEEP)
│   ├── ComparisonSection.tsx (UPDATE - card deck comparison)
│   ├── FoundationsGrid.tsx (KEEP)
│   ├── FeaturesSection.tsx (KEEP)
│   └── FinalCTA.tsx (UPDATE - Stripe integration)
└── /universal-flip-card
    └── (existing card components - reuse in sandbox)

/lib
├── /supabase
│   ├── server.ts (server-side client)
│   └── client.ts (browser-side client)
├── /stripe
│   └── index.ts (Stripe configuration)
└── /loops
    └── index.ts (email automation)

/docs
├── PRE-LAUNCH-PLAYBOOK.md (this document)
├── EARLY_ADOPTER_STRATEGY.md (strategic summary)
├── DATABASE_SCHEMA.md (complete schema docs)
└── LAUNCH_DAY_PROCEDURES.md (step-by-step launch)
```

---

## 🎉 CONCLUSION

This playbook represents a complete, executable viral growth strategy for launching RelationFlips with maximum impact and exponential user acquisition.

### **The Viral Growth Engine:**

**Sandbox + Social Sharing = Exponential Growth**
- **Sandbox** creates immediate value and shareable experiences
- **Social Sharing** amplifies those experiences through viral loops
- **Community Co-creation** drives ownership and ongoing engagement
- **Viral Coefficient >1.0** = Self-sustaining, exponential growth

### **Why This Strategy Wins:**

**1. Immediate Value (Not "Coming Soon")**
- Users test-drive product TODAY
- Real conversations with partners
- Shareable breakthrough moments
- Visual proof (card screenshots)

**2. Viral Content Engine**
- 500+ pieces of user-generated content
- Authentic testimonials worth $20K+
- Organic social reach: 100,000+ impressions
- Saves $9K+ in paid acquisition

**3. Exponential Growth Math**
- 100 seed users (paid acquisition)
- Viral coefficient 1.2-1.5
- 4 weeks compounding
- Result: 650-1,000 early adopters

**4. Superior Economics**
- Traditional: $3-5 CPA via ads
- Viral: $0 incremental cost after seed users
- Every user brings 1+ more users
- Self-sustaining growth engine

**5. Launch Day Advantage**
- "650+ couples already using it" (social proof)
- Library of real testimonials and UGC
- Engaged community ready to share
- Media-worthy story (co-created product)

---

### **Success Metrics - UPDATED:**

**Pre-Launch Achievement:**
- ✅ 650-1,000 early adopters (viral coefficient 1.2-1.5)
- ✅ $10,393-$15,990 pre-launch revenue
- ✅ Projected $103K-$160K Year 1 from early adopters
- ✅ 500+ pieces of shareable content created
- ✅ 100,000+ organic social impressions
- ✅ $9,000+ saved in ad spend vs traditional acquisition
- ✅ Viral growth engine validated and operational

**Technical Excellence:**
- ✅ Complete sandbox environment (40 hours)
- ✅ Full social sharing mechanics (24 hours)
- ✅ Database isolation (sandbox separate from production)
- ✅ Clean launch transition (one environment variable)
- ✅ Admin moderation tools
- ✅ Launch migration scripts ready

**Strategic Moat:**
- ✅ Community Deck (exclusive to early adopters forever)
- ✅ Network effects (more users = better Community Deck)
- ✅ First-mover advantage (no competitor does sandbox test-drive)
- ✅ Brand evangelists (early adopters are invested)

---

### **What Makes This Different:**

**Traditional SaaS Launch:**
```
Build product → Launch → Run ads → Acquire users → Hope they stay
├─ High CAC ($3-10 per user)
├─ Slow growth (linear)
├─ Ad-dependent
└─ Low engagement pre-launch
```

**RelationFlips Viral Launch:**
```
Build sandbox → Let users test-drive → They share experiences → Viral growth
├─ Low CAC (viral reduces to near-zero)
├─ Fast growth (exponential if VC >1.0)
├─ Self-sustaining
└─ High engagement pre-launch
```

---

### **The "Tesla Test Drive" Principle:**

> "Nothing is more motivating than a test drive. People have things they can show in their social media. If users can test drive a lite version in the sandbox and then share it could go viral." - Rob

**This is exactly right.**

- Tesla doesn't show specs → They let you DRIVE it
- Apple doesn't list features → They let you TRY it
- RelationFlips doesn't promise conversations → We let you HAVE them

**And when people have real experiences, they share them.**

---

### **Next Actions:**

**This Week (Week 1):**
1. Build viral waitlist page (13 hours)
2. Add referral system (4 hours)
3. Add social sharing (4 hours)
4. Launch and start acquiring seed users

**Next Week (Week 2):**
1. Build complete sandbox (40 hours)
2. Watch viral loops activate
3. Monitor user-generated content
4. Optimize based on early data

**Week 3-4:**
1. Add social amplification features (15 hours)
2. Build admin moderation (12 hours)
3. Prepare for Feb 1 launch
4. Execute migration and celebrate success

---

### **Expected Outcomes:**

**Conservative Scenario (VC 1.2):**
- 650 early adopters
- $103,921 Year 1 revenue
- Self-sustaining growth
- Strong launch momentum

**Optimistic Scenario (VC 1.5):**
- 1,000+ early adopters
- $159,918 Year 1 revenue
- Viral explosion
- Media-worthy launch story

**Either Way:**
- Complete viral growth engine
- Engaged community of evangelists
- Library of user-generated content
- Competitive moat through Community Deck
- Foundation for continued growth

---

**This playbook is your blueprint for viral growth.** 

**The sandbox isn't a feature - it's your marketing department.**

**Build it. Launch it. Watch it grow.** 🚀

---

*Last Updated: January 28, 2026*  
*Version: 1.1.0*  
*Status: Ready to Execute*  
*Strategy: VIRAL GROWTH ENGINE*
