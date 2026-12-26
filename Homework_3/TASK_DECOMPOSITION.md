# Homework 3 - Task Decomposition

All Homework 3 source and documentation stays under `Homework_3/`. The only repository-level exception is `.github/workflows/ci.yml` so GitHub Actions can discover it.

## Ordered tasks

| ID | Task and exact paths | Depends on | Verification and WCAG 2.2 AA acceptance criteria |
| --- | --- | --- | --- |
| T01 | Create `Homework_3/TASK_DECOMPOSITION.md` and `Homework_3/AI_RULES.md` | - | Scope, strict typing, streak logic, observability, CI, Lighthouse >=95, and truthful audit rules are explicit. |
| T02 | Bootstrap `Homework_3/package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `.env.example`, `eslint.config.js` | T01 | React 19/Vite scripts exist; `strict: true`; Sentry DSN is placeholder-only; typecheck/lint/test commands are runnable. |
| T03 | Add `src/types/match.ts` and `src/lib/streak.ts` | T02 | Match results, standings, streak metrics, and stories are explicit types; pure calculations cover empty history, wins, draws, ties, and one match. |
| T04 | Add `src/lib/observability.ts` | T02 | `@sentry/react` uses `VITE_SENTRY_DSN`, `browserTracingIntegration()`, and Core Web Vitals measurements; CLS unit handling is verified against installed types. |
| T05 | Add `src/components/StreakCounter.tsx` and `src/components/StandingsTable.tsx` | T03 | Semantic live banner and `<table>` with `<caption>`, scoped headers, accessible delta text, keyboard-safe controls, and visible focus. |
| T06 | Add `src/components/FanReactionStories.tsx`, `src/App.tsx`, `src/main.tsx`, `src/styles.css` | T03, T04, T05 | `<StrictMode>` + `createRoot`; semantic landmarks/headings; post-match stories; responsive high-contrast UI; no console warnings; Lighthouse target >=95. |
| T07 | Add `tests/streak.test.ts` | T03 | Vitest regression tests cover empty list, ongoing streak, win reset, draw reset, 2nd-from-bottom gaps, tied points/goal difference, and single match. |
| T08 | Add `tests/e2e/tracker.spec.ts` | T06 | Playwright asserts rendered streak, relegation delta, stories, landmarks, table roles, and accessible names. |
| T09 | Add root `.github/workflows/ci.yml` | T02, T07, T08 | Runs on push and pull request; uses Node 20, `npm ci`, typecheck, lint, Vitest, Playwright browser install, and E2E tests from `Homework_3/`. |
| T10 | Add `Homework_3/README.md` | T06, T09 | Architecture, local run commands, CI/Sentry setup, live URL placeholder, and deployment guide are clear for a hiring portfolio. |
| T11 | Run all quality gates and update status | T07, T08, T09 | `npm run typecheck`, `npm run lint`, `npm run test`, and `npx playwright test`; report browser limitations honestly. Scan for hardcoded DSNs/secrets. |
| T12 | Add `Homework_3/AI_FAILURE_AUDIT.md` | T11 | Vietnamese audit contains at least 3 real defects, each with exact path/snippet, detection, root cause, prompt trigger, remediation, and commit hash. |

## Verification checklist

- [ ] Man Dan FC real-time consecutive losing-streak counter and 2nd-from-bottom standings delta.
- [ ] Post-match fan reaction stories with accessible cards and controls.
- [ ] React 19 `createRoot` wrapped in `<StrictMode>` and strict TypeScript with zero `any`.
- [ ] Sentry `browserTracingIntegration()`, `VITE_SENTRY_DSN`, and LCP/INP/CLS tracking (`CLS` unitless).
- [ ] Pure streak logic and Vitest edge-case regression suite.
- [ ] GitHub Actions CI runs typecheck, ESLint, Vitest, Playwright install, and Playwright E2E on push/PR.
- [ ] WCAG 2.2 AA semantics, keyboard navigation, contrast, and Lighthouse >=95 target.
- [ ] README, `.env.example`, and final AI failure audit.

## Required Phase 1 commits

1. `docs(homework-3): add WCAG 2.2 AA TASK_DECOMPOSITION.md`
2. `docs(homework-3): add AI_RULES.md engineering guardrails`

## Current status

- [x] T01 - Phase 1 docs committed and pushed.
- [x] T02 - React/Vite/Sentry/CI tooling bootstrap verified.
- [x] T03 - Explicit match, standings, streak, delta, and story types added.
- [x] T04 - Sentry tracing and real Core Web Vitals callbacks added.
- [x] T05 - Accessible streak banner and semantic standings table added.
- [x] T06 - Responsive dashboard and fan reaction stories added.
- [x] T07 - Seven Vitest streak-edge regression tests pass.
- [x] T08 - Two Playwright E2E tests pass.
- [x] T09 - Root GitHub Actions quality workflow added.
- [x] T10 - Portfolio README and deployment placeholder added.
- [x] T11 - Typecheck, lint, test, build, E2E, and secret scans passed.
- [x] T12 - AI failure audit completed with five verified defects/discrepancies.

