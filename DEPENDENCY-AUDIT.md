# Dependency Audit Report

**Generated:** January 12, 2026
**Project:** relationflips.app

---

## Executive Summary

This audit identified **8 moderate security vulnerabilities**, **10+ significantly outdated packages**, and **1 completely unused dependency** causing unnecessary bloat. Immediate action is recommended for security fixes.

---

## 1. Security Vulnerabilities (8 Moderate)

### Critical Priority - Remove Unused Vulnerable Package

| Package | Issue | Severity | Recommendation |
|---------|-------|----------|----------------|
| **`ai`** | XSS via HtmlFormatter, filetype whitelist bypass | Moderate | **REMOVE** - Not used anywhere in codebase |

The `ai` package (Vercel AI SDK) has **two vulnerabilities** and is **not imported anywhere** in the codebase. This is the highest priority fix.

### Development Dependencies

| Package | Issue | Severity | Fix |
|---------|-------|----------|-----|
| `esbuild` (via vitest) | Development server requests vulnerability | Moderate | Update vitest to v4.x |
| `vite` (via vitest) | Depends on vulnerable esbuild | Moderate | Update vitest to v4.x |
| `jsondiffpatch` (via ai) | XSS vulnerability | Moderate | Remove ai package |

**Note:** The vitest/vite/esbuild vulnerabilities only affect the development environment, not production.

---

## 2. Outdated Packages

### Major Version Updates Available (Breaking Changes Expected)

| Package | Current | Latest | Priority | Notes |
|---------|---------|--------|----------|-------|
| `@anthropic-ai/sdk` | 0.32.1 | 0.71.2 | Medium | API may have changed; test AI features |
| `stripe` | 14.25.0 | 20.1.2 | High | Payment processing; review changelog carefully |
| `posthog-node` | 4.0.0 | 5.20.0 | Medium | Server-side analytics |
| `framer-motion` | 11.18.2 | 12.25.0 | Low | Animation library; may affect UI |
| `zod` | 3.25.76 | 4.3.5 | Medium | Schema validation; test forms |
| `tailwind-merge` | 2.6.0 | 3.4.0 | Low | Utility; likely minor impact |
| `@hookform/resolvers` | 3.9.1 | 5.2.2 | Medium | Form validation; test with zod |

### Minor/Patch Updates Available (Safe to Update)

| Package | Current | Wanted | Latest |
|---------|---------|--------|--------|
| `@supabase/ssr` | 0.5.2 | 0.5.2 | 0.8.0 |
| `lucide-react` | 0.462.0 | 0.462.0 | 0.562.0 |
| `posthog-js` | 1.316.1 | 1.318.1 | 1.318.1 |
| `react-hook-form` | 7.70.0 | 7.71.0 | 7.71.0 |
| `react-syntax-highlighter` | 16.0.0 | 16.1.0 | 16.1.0 |

---

## 3. Unused Dependencies (Bloat)

### Production Dependencies

| Package | Status | Recommendation |
|---------|--------|----------------|
| **`ai`** | NOT USED | **Remove immediately** - has security vulnerabilities |

### Development Dependencies (Lower Priority)

| Package | Status | Notes |
|---------|--------|-------|
| `@vitest/ui` | Unused | Keep if you want `npm run test:ui` |
| `jsdom` | Unused | Required by vitest for DOM testing; keep |
| `@types/react-dom` | Unused | Keep for TypeScript support |

---

## 4. Recommendations

### Immediate Actions (Do Now)

```bash
# 1. Remove unused vulnerable package
npm uninstall ai

# 2. Apply safe minor/patch updates
npm update posthog-js react-hook-form react-syntax-highlighter
```

### Short-Term Actions (This Sprint)

```bash
# 1. Update development dependencies (fixes esbuild/vite vulnerabilities)
npm install vitest@^4.0.16 @vitest/ui@^4.0.16 --save-dev

# 2. Update Supabase SSR
npm install @supabase/ssr@^0.8.0

# 3. Update lucide-react (test icon rendering)
npm install lucide-react@^0.562.0
```

### Planned Updates (With Testing)

Each of these requires careful testing due to breaking changes:

1. **Stripe (14 → 20)**: Review [Stripe changelog](https://github.com/stripe/stripe-node/releases). Test checkout flows.

2. **Zod (3 → 4)**: Test all form validations and schema definitions.

3. **@anthropic-ai/sdk (0.32 → 0.71)**: Test AI-powered features in admin.

4. **framer-motion (11 → 12)**: Visual testing of animations.

5. **posthog-node (4 → 5)**: Test server-side analytics.

---

## 5. Dependency Usage Summary

| Status | Count | Packages |
|--------|-------|----------|
| Heavily Used (50+ files) | 4 | react, lucide-react, @clerk/nextjs, next |
| Moderately Used (10-49 files) | 3 | @supabase/supabase-js, framer-motion |
| Lightly Used (1-9 files) | 17 | All other active dependencies |
| Unused | 1 | ai |

---

## 6. package.json Changes

### Recommended Immediate Changes

```diff
  "dependencies": {
-   "ai": "^4.3.19",
    "@anthropic-ai/sdk": "^0.32.1",
    // ... rest unchanged for now
  }
```

### After Testing Major Updates

```diff
  "dependencies": {
    "@anthropic-ai/sdk": "^0.71.2",
    "@supabase/ssr": "^0.8.0",
    "lucide-react": "^0.562.0",
    "posthog-js": "^1.318.1",
    "posthog-node": "^5.20.0",
    "react-hook-form": "^7.71.0",
    "react-syntax-highlighter": "^16.1.0",
    "stripe": "^20.1.2",
    "tailwind-merge": "^3.4.0",
    "zod": "^4.3.5"
  },
  "devDependencies": {
    "vitest": "^4.0.16",
    "@vitest/ui": "^4.0.16"
  }
```

---

## 7. Risk Assessment

| Action | Risk | Impact |
|--------|------|--------|
| Remove `ai` package | None | Removes 2 vulnerabilities |
| Update vitest to v4 | Low | Test suite may need minor fixes |
| Update Stripe | Medium | Payment flows must be tested |
| Update Zod v4 | Medium | Schema syntax may differ |
| Update framer-motion v12 | Low | Visual regression testing |

---

## Appendix: Full Vulnerability Report

```
npm audit report

ai  <=5.0.51 (Moderate)
  - Vercel's AI SDK's filetype whitelists can be bypassed
  - Depends on vulnerable jsondiffpatch

esbuild  <=0.24.2 (Moderate)
  - Development server request vulnerability

jsondiffpatch  <0.7.2 (Moderate)
  - XSS via HtmlFormatter::nodeBegin

8 moderate severity vulnerabilities
```
