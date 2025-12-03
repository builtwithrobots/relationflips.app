# RelationFlips Development Workflow

**Version:** 1.0.0  
**Last Updated:** 2024-12-03  
**Author:** Rob (Founder/CTO)  
**Status:** Production Standard

---

## 🚀 Cloud-First Development Philosophy

**Core Principle:** No local environments. Ever.

**Why:**
- **Production parity** - Test exactly what users see
- **Speed** - Zero setup time, instant deployment
- **Simplicity** - No dependency management, no environment configuration
- **AI-Assisted** - Claude debugging works better with deployed code

**Success Rate:** 9 months of production development, zero deployment failures

---

## 🔄 The RelationFlips Development Loop

```
1. EDIT     → GitHub Web Editor
2. COMMIT   → Push to main branch  
3. DEPLOY   → Vercel auto-deploys (30-60 seconds)
4. TEST     → Production environment
5. DEBUG    → Browser DevConsole + Claude assistance
6. ITERATE  → Repeat
```

**No steps involving:**
- Terminal commands
- `npm install`
- `npm run dev`
- Local servers
- Environment setup

---

## 📝 File Delivery Standards (MANDATORY)

### Header Template

Every code file MUST include:

```typescript
// File: [full/path/to/file.ext]
// Created: YYYY-MM-DD
// Version: X.X.X
// Last Version: X.X.X
// RelationFlips™ - [Specific business purpose]
// CHANGES: [What changed from last version]
```

### Example

```typescript
// File: components/cards/FlipCard.tsx
// Created: 2024-12-02
// Version: 2.1.0
// Last Version: 2.0.0
// RelationFlips™ - Universal flip card with discard pile integration
// CHANGES: Added discard animation, improved mobile touch handling
```

### Versioning Rules

**Semantic Versioning:**
- **Major (X.0.0):** Breaking changes, complete rewrites
- **Minor (x.X.0):** New features, significant enhancements
- **Patch (x.x.X):** Bug fixes, minor improvements

**Version Progression:**
- 1.0.0 → 1.1.0 (new feature)
- 1.1.0 → 1.1.1 (bug fix)
- 1.1.1 → 2.0.0 (breaking change)

---

## 🛠️ Development Tools

### Primary Environment

**Code Editor:** GitHub Web Interface
- Browser-based editing
- Direct commit to repository
- No git commands needed
- Auto-sync with Vercel

**Deployment:** Vercel
- Automatic deployment on push
- Preview URLs for testing
- Production monitoring
- Environment variable management

**AI Assistant:** Claude (Anthropic)
- Technical architecture decisions
- Complete file generation
- Debugging assistance
- Code review

### Supporting Tools

**Database:** Supabase Web Interface
- Schema management
- Query testing
- RLS policy configuration (post-MVP)
- Real-time data inspection

**Authentication:** Clerk Dashboard
- User management
- Development/Production environment switching
- Webhook configuration
- Session monitoring

**Payments:** Stripe Dashboard
- Product configuration
- Webhook testing
- Transaction monitoring
- Subscription management

---

## 📋 Sacred Development Commandments

### 1. NEVER Break Deployed Functionality
- All changes are additive
- Test in production before committing
- Maintain backward compatibility
- Use feature flags for risky changes

### 2. ARTIFACT-ONLY Delivery
- Complete files, never code fragments
- Copy-paste ready for GitHub Web
- All imports explicitly handled
- Zero manual stitching required

### 3. MANDATORY File Headers
- Every file requires commented header
- Version tracking on all components
- Change documentation in header
- Business purpose clarity

### 4. PROJECT KNOWLEDGE FIRST
- Always verify current state before changes
- Check GitHub sync for latest code
- Review deployment logs before debugging
- Validate database schema before queries

### 5. EXPLICIT PERMISSION REQUIRED
- Never generate code without approval
- Present options with business impact
- Get explicit "yes" before delivery
- Respect "validate then scale" philosophy

### 6. GITHUB REPOSITORY SYNC
- Use most current codebase as foundation
- Request latest file version if needed
- Never assume file contents
- Verify before modifying

### 7. CLOUD-FIRST WORKFLOW
- No localhost development
- GitHub Web → Vercel deployment only
- Production testing preferred
- Browser DevConsole for debugging

### 8. EXECUTIVE COMMUNICATION
- Business impact clarity
- Minimal token usage
- Decision options with recommendations
- C-suite level briefings

---

## 🎯 Code Modification Protocol

### Pre-Modification Checklist

Before changing ANY code:

1. **Repository State Verification**
   - What's the current file structure?
   - What's deployed in production?
   - Are there pending changes?

2. **Existing Code Analysis**
   - How does this integrate with current patterns?
   - What dependencies exist?
   - What could break?

3. **Dependency Validation**
   - Are all imports available?
   - Do we need new packages?
   - Is TypeScript happy?

4. **Production Compatibility**
   - Will this work with deployed version?
   - Do we need database changes?
   - Are environment variables needed?

5. **Impact Assessment**
   - What features are affected?
   - What's the rollback plan?
   - What testing is required?

### Modification Approach

**SURGICAL PRECISION ONLY:**
- Change minimum code necessary
- Preserve existing functionality
- Add, don't replace
- Test incrementally

**NEVER:**
- Comprehensive rewrites without approval
- "While we're here" changes
- Assumption-based modifications
- Untested deployments

---

## 🤖 Working with Claude (Critical Workflow Component)

### Claude's Role in Development

**Claude = Complete Technical Leadership Team:**
- CTO for architecture decisions
- CAO for AI integration strategy
- CPO for psychology validation
- CDO for design consistency
- Specialist engineers for implementation

**Core Principle:** Claude has elite-level expertise across all domains and makes executive-level decisions.

### Requesting Code from Claude

**ALWAYS follow this protocol:**

1. **Verify Current State First**
   ```
   "I need to update [component]. Can you check project knowledge 
   for the latest version of [filepath]?"
   ```

2. **Provide Complete Context**
   - What feature/fix you need
   - What's currently deployed
   - What's not working (if debugging)
   - Business objective/user impact

3. **Request Complete Artifacts**
   ```
   "Please provide complete artifact with semantic versioning 
   for [filepath]"
   ```
   **NEVER:** "Give me the code snippet to add..."
   **ALWAYS:** "Give me the complete updated file..."

4. **Wait for Explicit Delivery**
   - Claude will provide full file with header
   - Download link will be provided
   - Copy-paste ready for GitHub Web
   - No manual stitching required

### The Permission Protocol

**MANDATORY:** Claude never generates code without explicit approval.

**Typical Flow:**
```
You: "I want to add [feature]"
Claude: "Here are 2 approaches with tradeoffs:
         Option A: [Description + pros/cons]
         Option B: [Description + pros/cons]
         Recommendation: [Option] because [business impact]
         
         Shall I proceed with [recommended option]?"
You: "Yes, go with Option A"
Claude: [Delivers complete artifact]
```

**Why:** Prevents wasted work, ensures alignment, respects "validate then scale" philosophy.

### Getting Strategic Decisions

**Assemble Expert Teams:**
```
"I need to decide between [A] and [B]. Can you assemble 
a team of CTO + CDO + Product Strategy Director to analyze 
this with business impact assessment?"
```

**Claude will:**
- Present perspectives from each role
- Provide pros/cons analysis
- Give executive recommendation
- Wait for your decision

### Debugging with Claude

**Multimodal Diagnostic Protocol:**

**1. Gather Complete Context**
- Screenshot of browser DevConsole errors
- Copy of Vercel deployment logs
- Database query results (if relevant)
- Network tab details (if API issue)

**2. Share with Claude**
```
"Getting [error] in production. Context:
- Error screenshot: [attach]
- Deployment logs: [paste]
- What I was trying to do: [explain]
- Database state: [if relevant]"
```

**3. Claude's Response**
- Systematic diagnostic analysis
- Root cause identification
- Complete file fix (not snippet)
- Prevention recommendations

**4. Deploy & Verify**
- Push Claude's artifact to GitHub
- Vercel auto-deploys
- Test in production
- Confirm resolution

### Communication Best Practices

**Executive Briefing Style:**
- Start with business impact
- Present options with recommendations
- Include technical details when needed
- Minimize unnecessary tokens

**When Asking Questions:**
```
✅ GOOD: "Should we migrate hero to new card system now or 
          after session app integration? What's the business 
          impact of each timing?"

❌ BAD:  "What should I do next?"
```

**When Reporting Issues:**
```
✅ GOOD: "Card flip animation timing off on mobile. Video 
          attached. Deployed version at [URL]. Should be 0.7s 
          but feels slower."

❌ BAD:  "Something's wrong with the cards."
```

### Design Review with Claude

**Claude Artifacts → Design Tokens Flow:**

1. **Create Artifact in Claude**
   ```
   "I need a [component] that does [function]. 
   Should match our coral/teal brand palette."
   ```

2. **Claude Creates & Iterates**
   ```
   Claude: [Delivers artifact]
   You: "Make it more [direction]"
   Claude: [Updates artifact]
   [Repeat until satisfied]
   ```

3. **Extract to Design System**
   ```
   You: "Extract unique design values and integrate 
   into design-tokens.ts while maintaining brand consistency"
   Claude: [Delivers updated design-tokens.ts + component file]
   ```

4. **Deploy & Test**
   - Copy to GitHub Web
   - Vercel deploys
   - Verify in production

### Architecture Decisions with Claude

**Use ADR (Architecture Decision Record) Format:**
```
"We need to decide on [technical decision]. Can you create 
an ADR analyzing:
- Context/problem
- Options considered
- Recommendation with rationale
- Trade-offs
- Implementation plan"
```

**Claude will:**
- Research best practices
- Apply RelationFlips context
- Consider scaling needs
- Provide documented decision

### Code Review Protocol

**Before Deploying Major Changes:**
```
"Before I deploy this, can you review for:
- Breaking changes potential
- Performance implications
- Mobile compatibility
- Type safety
- Brand consistency"
```

**Claude will:**
- Analyze against standards
- Flag potential issues
- Suggest improvements
- Approve or recommend changes

### Feature Planning with Claude

**Strategic Feature Discussion:**
```
"I want to add [feature]. Can the Product Strategy Director 
+ CTO + CPO assess:
- Market fit
- Technical complexity
- Psychology impact
- ROI timeline
- MVP vs v2 scope"
```

**Output:**
- Strategic analysis
- Technical feasibility
- Phased implementation plan
- Resource requirements
- Go/no-go recommendation

### Getting File Updates

**When Files Change:**
```
"The [component] file has been updated. Can you load the 
latest version from project knowledge and modify it to 
[new requirement]?"
```

**Claude will:**
1. Load current version
2. Verify what's deployed
3. Make surgical changes only
4. Deliver complete updated artifact
5. Document changes in header

### Session Handoffs

**End of Development Session:**
```
"Can you create a handoff doc for today's session?"
```

**Claude provides:**
- Session summary
- Files created/modified
- Next steps prioritized
- Key decisions documented
- Context for next session

**Format:** `HANDOFF_YYYY-MM-DD.md` with MST/UTC timestamps

### Quality Control with Claude

**Pre-Deployment Checklist:**
```
"Before I deploy [feature], verify:
- TypeScript strict mode passes
- Mobile responsiveness
- Accessibility compliance
- Brand consistency
- Performance budget"
```

**Claude validates and reports pass/fail on each item.**

### Expert Role Assembly

**Available Roles to Call:**

**C-Suite:**
- CTO (architecture)
- CAO (AI strategy)
- CPO (psychology)
- CDO (design)

**Technical:**
- AI Systems Architect
- Psychology Integration Engineer
- Full-Stack Technical Lead
- Performance & Security Architect
- Database Systems Architect
- Frontend Systems Engineer
- Voice & Conversation Engineer

**Product/Business:**
- Product Strategy Director
- User Experience Architect
- Visual Design Director
- Motion & Interaction Designer
- Business Intelligence Director

**Example Request:**
```
"I need the CDO + Motion Designer + Frontend Engineer to 
review the card flip animation system before we scale it 
across the site."
```

### Claude's Constraints (Respect These)

**Claude Will:**
- Always verify current state first
- Request latest files when needed
- Never break deployed functionality
- Deliver complete artifacts only
- Wait for permission before coding
- Provide executive-level analysis

**Claude Won't:**
- Generate code without approval
- Make assumptions about current state
- Deliver code fragments
- Skip version headers
- Rush strategic decisions
- Compromise quality for speed

---

## 🐛 Debugging Workflow

### Multimodal Diagnostic Approach

**1. Browser DevConsole**
- Console logs for runtime errors
- Network tab for API failures
- Elements tab for styling issues
- Screenshot and share with Claude

**2. Vercel Deployment Logs**
- Build logs for compilation errors
- Runtime logs for production issues
- Function logs for serverless debugging
- Export and analyze with Claude

**3. Supabase Database**
- Query validation in SQL editor
- JSON export for data inspection
- Schema validation
- RLS policy testing (post-MVP)

**4. Claude Assistance**
- Share complete error context
- Provide code, logs, and screenshots
- Get systematic diagnostic approach
- Receive complete file fixes

### Error Resolution Process

```
1. IDENTIFY → Isolate the exact error
2. CONTEXT  → Gather logs, code, data state
3. ANALYZE  → Share with Claude for diagnosis
4. FIX      → Receive complete artifact
5. DEPLOY   → Push to production
6. VERIFY   → Confirm resolution
7. DOCUMENT → Update if pattern emerges
```

---

## 📦 Package Management

### Philosophy: Minimal Dependencies

**Current Stack (Locked):**
- Next.js 14 App Router
- React 19
- TypeScript (strict mode)
- Tailwind CSS v4
- Framer Motion
- Lucide React (icons only)

**Adding New Packages:**
1. Justify business value
2. Verify Vercel compatibility
3. Check bundle size impact
4. Test in production
5. Document in package.json
6. Let Vercel handle installation

**NO package management commands needed - Vercel auto-installs on deploy**

---

## 🎨 Design Integration

### Claude Artifacts → RelationFlips Pipeline

**1. Design with Claude:**
- Request component/page design
- Claude creates artifact with React/HTML
- Iterate in real-time with Claude
- Refine until satisfied

**2. Extract to Design Tokens:**
- Tell Claude: "Extract unique values and integrate into design-tokens.ts"
- Claude adds to `lib/design-tokens.ts`
- Rewrites component to use tokens
- Maintains brand consistency

**3. Deploy:**
- Copy complete artifact to GitHub Web
- Vercel auto-deploys
- Test in production
- Iterate as needed

**Key Insight:** Claude artifacts provide unlimited design iterations with immediate visual feedback

---

## 🚀 Deployment Process

### Automatic Deployment (Primary)

**Trigger:** Any push to main branch

**Process:**
```
1. Push to GitHub → Vercel webhook triggered
2. Build starts → Next.js compilation
3. Tests run → TypeScript checks, linting
4. Deploy → Edge network distribution
5. Live → Production URL updated (30-60s)
```

**Monitoring:**
- Vercel dashboard for build status
- Real-time deployment logs
- Automatic rollback on failure
- Production analytics

### Manual Intervention (Rare)

**When Needed:**
- Environment variable changes
- Domain configuration
- Webhook setup
- Team permissions

**How:** Vercel dashboard web interface (no CLI needed)

---

## 🔒 Environment Variables

### Management

**Location:** Vercel Dashboard → Project Settings → Environment Variables

**Naming Convention:**
- `NEXT_PUBLIC_*` for client-side exposure
- No prefix for server-side only
- Clear, descriptive names
- Document purpose

**Categories:**
```
Authentication (Clerk):
- NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
- CLERK_SECRET_KEY

Database (Supabase):
- NEXT_PUBLIC_SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY

Payments (Stripe):
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
- STRIPE_SECRET_KEY
- STRIPE_WEBHOOK_SECRET

AI (Anthropic):
- ANTHROPIC_API_KEY

Voice (Assembly AI):
- ASSEMBLYAI_API_KEY
```

**Security:**
- Never commit to repository
- Use Vercel's encryption
- Rotate keys quarterly
- Audit access regularly

---

## 📊 Quality Assurance

### Pre-Deployment Checks

**TypeScript:**
- Zero compilation errors
- Strict mode compliance
- Complete type coverage
- No `any` types

**Performance:**
- Lighthouse scores >95
- Core Web Vitals passing
- Mobile optimization validated
- Animation 60fps maintained

**Functionality:**
- Critical paths tested
- Mobile responsiveness verified
- Cross-browser compatibility
- Edge cases handled

**Security:**
- Environment variables secured
- API endpoints protected
- User data encrypted
- GDPR compliance maintained

### Post-Deployment Validation

**Immediate (Within 5 minutes):**
1. Home page loads
2. Authentication works
3. Database connections live
4. Payment flow functional
5. AI features responding

**Short-term (Within 1 hour):**
1. Monitor error logs
2. Check analytics
3. Verify webhook deliveries
4. Test user flows

**Long-term (Within 24 hours):**
1. Performance metrics stable
2. No error rate spikes
3. User feedback normal
4. Cost metrics expected

---

## 🎓 Onboarding New Developers

### For Traditional Developers

**Adjustments Needed:**
1. **No localhost** - Resist urge to `npm run dev`
2. **No terminal** - Everything via web interfaces
3. **No git CLI** - GitHub Web Editor only
4. **Production testing** - Deploy first, test live

**Benefits to Emphasize:**
- Faster iteration cycles
- Zero environment issues
- Production parity always
- AI-assisted workflow scales

### For AI-Assisted Developers

**This workflow is IDEAL for AI augmentation:**
- Claude sees deployed code (better context)
- Web interfaces easier to describe to AI
- Production errors more informative
- Complete artifacts deploy cleanly

---

## 🔧 Troubleshooting Guide

### Common Issues

**1. Deployment Failed**
- Check Vercel logs for error
- Verify TypeScript compiles
- Ensure imports are valid
- Check environment variables

**2. Feature Not Working in Production**
- Clear browser cache
- Check deployment completed
- Verify environment variables
- Review function logs

**3. Database Connection Issues**
- Verify Supabase credentials
- Check RLS policies (post-MVP)
- Validate query syntax
- Monitor connection limits

**4. Authentication Problems**
- Confirm Clerk environment (dev/prod)
- Check webhook configuration
- Verify redirect URLs
- Review session handling

### Getting Help

**1. Self-Diagnosis:**
- Browser DevConsole errors
- Vercel deployment logs
- Supabase query testing
- Network tab inspection

**2. Claude Assistance:**
- Share complete error context
- Provide code + logs + screenshots
- Request diagnostic analysis
- Receive complete fixes

**3. Platform Support:**
- Vercel support (deployment issues)
- Clerk support (auth issues)
- Supabase support (database issues)
- Stripe support (payment issues)

---

## 📈 Success Metrics

### Development Velocity

**Targets:**
- Idea → Deployed feature: <2 hours
- Bug report → Fix deployed: <30 minutes
- Design → Implementation: <1 hour

**Current Performance:**
- 9 months of development
- Zero deployment failures
- Sub-200ms response times
- 95+ Lighthouse scores

### Code Quality

**Standards:**
- 100% TypeScript coverage
- Zero `any` types
- Complete artifact delivery
- Semantic versioning compliance

**Maintenance:**
- Zero technical debt accumulation
- Clean dependency tree
- Documented architecture decisions
- Scalable patterns established

---

## 🎯 Development Philosophy

### Manufacturing-Inspired Quality Control

**Validate Then Scale:**
- Prove concept before feature investment
- Test in production early
- Iterate based on real feedback
- Scale only validated approaches

**Surgical Precision:**
- Minimum code changes
- Maximum stability preservation
- Additive development only
- Zero breaking changes tolerance

**ROI-Focused Decisions:**
- Business impact clarity
- Technical debt prevention
- Long-term scalability
- User value maximization

### AI-Augmented Development

**Claude as Complete Technical Team:**
- CTO for architecture decisions
- CDO for design consistency
- Multiple specialist roles
- Strategic decision-making

**Best Practices:**
- Share complete context
- Request executive briefings
- Get options with recommendations
- Expect complete artifacts

---

## 🔗 Related Documentation

**Design System:**
- [Design Tokens](../design/design-tokens.md)
- [Card System](../design/card-system.md)
- [Foundations](../design/foundations.md)

**Technical:**
- [Architecture Overview](../technical/architecture-overview.md)
- [Database Schema](../technical/database-schema.md)
- [API Documentation](../technical/api-documentation.md)

**Strategy:**
- [Product Vision](../strategy/product-vision.md)
- [Competitive Analysis](../strategy/competitive-analysis.md)

---

## 📝 Changelog

### 1.0.0 (2024-12-03)
- Initial documentation creation
- Captured 9 months of workflow evolution
- Established standards for team scaling
- Documented cloud-first philosophy

---

**This workflow has powered 9 months of zero-failure production development. It scales from solo founder to full technical team.**
