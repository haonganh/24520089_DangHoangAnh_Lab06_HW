# Man Dan FC Crisis Tracker

An observability-ready React 19 dashboard for following Man Dan FC's consecutive losing streak, second-from-bottom relegation pressure, and post-match fan reactions.

## Architecture

- `src/lib/streak.ts` contains pure, deterministic streak and standings calculations.
- `src/components/` contains semantic, responsive dashboard sections.
- `src/lib/observability.ts` initializes Sentry browser tracing from `VITE_SENTRY_DSN` and reports Core Web Vitals. CLS is sent with the unitless `none` unit; LCP and INP use milliseconds.
- `tests/streak.test.ts` covers logic edge cases; `tests/e2e/tracker.spec.ts` verifies rendered UI, landmarks, roles, and keyboard behavior.

## Run locally

```powershell
cd Homework_3
npm.cmd install
Copy-Item .env.example .env.local
npm.cmd run dev
```

Open `http://localhost:5174`.

## Quality gates

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run test
npx.cmd playwright install
npm.cmd run test:e2e
```

## Sentry and deployment

Set `VITE_SENTRY_DSN` in the deployment environment. Never commit a real DSN or secret. Build with `npm run build` and publish the generated `dist/` directory to the host of choice.

Live URL: `TBD - add the deployed HTTPS URL here after publishing dist/`.

The root GitHub Actions workflow runs all quality gates on every push and pull request.

