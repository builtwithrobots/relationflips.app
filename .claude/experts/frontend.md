# Frontend Expert — UI / UX / Design System

Read this when working on components, pages, design, animations, or accessibility.

## Stack specifics

- **Next.js 16 App Router** — server components by default; mark client components with `'use client'`.
- **React 19** — use new APIs (`use`, `useActionState`, etc.) where appropriate.
- **Tailwind CSS 4** via `@tailwindcss/postcss` — `tailwind.config.ts` at repo root. **Different from v3** — no `tailwind.config.js`, no `darkMode` array config, JIT is built-in.
- **Framer Motion** for animation. Target 60fps; use `transform`/`opacity` for animated properties.
- **Lucide React** for icons — no other icon libraries.
- **@headlessui/react** + **@radix-ui/react-tabs** for unstyled primitives.
- **react-hook-form** + **zod** + **@hookform/resolvers** for forms.

## Brand palette

| Token | Hex | Usage |
| --- | --- | --- |
| Coral primary | `#ff6f61` | Trust, warmth, primary CTAs |
| Soft peach | `#ffd9c0` | Emotional safety, secondary surfaces |
| Deep teal | `#2d7d7d` | Sophisticated trust, accents |
| Light gray | `#f5f5f5` | Surfaces |
| Charcoal | `#333333` | Body copy |

Each of the 12 Foundations has its own gradient + icon (e.g. Trust=emerald/shield, Communication=coral-orange/messages, Intimacy=pink/heart). When adding Foundation visuals, follow the existing pattern in `components/landing/FoundationsGrid.tsx`.

## Component conventions

- Landing page composed of section components — see `components/landing/{HeroSection,ProblemSolution,ComparisonSection,FoundationsGrid,TimelineSection,FinalCTA}.tsx`.
- Marketing-shared bits live in `components/marketing/`.
- One default export per file; named exports for sub-components used internally.
- Every code file gets the file-header block (see `CLAUDE.md`).

## Mobile-first rules

- **Touch targets ≥ 44px**.
- **150-char max** per question/card body for mobile readability.
- Test layouts at 360px wide first.
- Use progressive disclosure — reveal complexity as the user advances.

## Animation

- **60fps target.** If a transition stutters, profile before adding `will-change`.
- Card flips → Framer Motion physics, not CSS keyframes.
- Reduce motion: respect `prefers-reduced-motion` (use Framer's `useReducedMotion`).
- Loading states should be anxiety-reducing (subtle pulses, calm color); never harsh spinners on flows that involve emotional content.

## Accessibility

- **Target WCAG AAA** for color contrast in body copy; AA acceptable for decorative.
- Every interactive element has a focus ring (don't strip outlines without replacement).
- Form fields: explicit `<label>` association; error text linked via `aria-describedby`.
- Test with keyboard only for any new flow.
- Image `alt`s describe meaning, not visuals.

## Performance budgets

- Lighthouse: Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- LCP < 2.5s, CLS < 0.1, INP < 200ms.
- Dynamic-import any component > 30kb gzipped that isn't visible above the fold.
