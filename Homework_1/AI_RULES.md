# AI Rules — Homework 1

These are non-negotiable engineering guardrails for the `Homework_1/` scope.

1. **Scope isolation.** Every file created or modified for this homework lives under `Homework_1/`.
2. **React 19 and strict types.** Use only `createRoot` from `react-dom/client`, wrapped in `<StrictMode>`. Keep `strict: true`, use zero `any`, and validate all user inputs and external payloads with Zod.
3. **Auth and zero trust.** Use Firebase v10+ modular APIs. Protect every mutation and signing route with `verifyFirebaseToken`; missing or invalid credentials must return HTTP `401 Unauthorized`. Keep Cloudinary/R2/S3 secrets in `process.env.*` on the server only; never ship secrets in the Vite bundle.
4. **Zero legacy debt.** Do not use `gridfs-stream`, `multer-gridfs-storage`, `ReactDOM.render`, Node `'form-data'` in frontend code, or dead `*.herokuapp.com` endpoints.
5. **Realtime discipline.** Pusher delta events must deduplicate on `_id`. Every effect must clean up with `unbind_all()`, `unsubscribe()`, and `disconnect()`.
6. **WCAG 2.2 AA and semantic HTML.** Use semantic `<article>`, `<header>`, `<time dateTime={...}>`, and `<img alt={...} loading="lazy" />`. Interactive controls are native `<button>` elements with correct `aria-pressed` state. Avoid clickable `<div>`s, missing keys, keyboard traps, and console debugging artifacts. Preserve visible keyboard focus and respect reduced motion.
7. **Truthful failure auditing.** Record every real AI-generated mistake found during development—type errors, missing guards, accessibility issues, mismatched contracts, or hallucinated imports—in `AI_FAILURE_AUDIT.md`. Never fabricate failures or commits.
8. **Git discipline.** Complete one atomic commit per task using Conventional Commits (`docs:`, `chore:`, `feat:`, `fix:`, `refactor:`). Stage only the files for the task.

