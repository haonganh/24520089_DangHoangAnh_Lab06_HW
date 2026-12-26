# AI Rules - Homework 3

1. **Scope isolation:** All Homework 3 files belong under `Homework_3/`. Only `.github/workflows/ci.yml` may be created outside it.
2. **React 19 and strict TypeScript:** Use `createRoot` inside `<StrictMode>`, keep `strict: true`, and use zero `any`. Match results, standings, streak metrics, and stories must have explicit types.
3. **Observability and secrets:** Read Sentry DSN only from `import.meta.env.VITE_SENTRY_DSN`. Never hardcode a DSN or secret. Verify Sentry API types and document discrepancies honestly. CLS is unitless.
4. **Pure streak logic:** Consecutive losing streak and 2nd-from-bottom relegation deltas must be pure functions covered by Vitest edge-case tests: empty history, wins, draws, ties, and one match.
5. **WCAG 2.2 AA:** Use semantic landmarks, heading hierarchy, table caption/scope, accessible labels, visible focus, keyboard navigation, strong contrast, and zero console warnings. Target Lighthouse >=95.
6. **CI discipline:** GitHub Actions must run typecheck, ESLint, Vitest, Playwright browser installation, and Playwright E2E on every push and pull request, from `Homework_3/`.
7. **Truthful auditing:** Record every real AI-generated defect found by compiler, linter, test, Playwright, Sentry API review, CI path check, or accessibility review in `AI_FAILURE_AUDIT.md`. Never fabricate failures.
8. **Git discipline:** Complete one atomic task commit with a Conventional Commit message (`docs:`, `chore:`, `feat:`, `test:`, `ci:`, `fix:`) before moving to the next task, and push it to GitHub.

