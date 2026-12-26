# Homework 1 — Task Decomposition

This plan keeps every homework artifact under `Homework_1/` and is executed in order. Each task is intentionally small enough to verify and commit independently.

## Ordered tasks

| ID | Task and target paths | Depends on | Verification and WCAG 2.2 AA acceptance criteria |
| --- | --- | --- | --- |
| T01 | Create `TASK_DECOMPOSITION.md` and `AI_RULES.md` | — | Scope, strict typing, security, realtime, accessibility, and audit rules are explicit. |
| T02 | Bootstrap `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/vite-env.d.ts` | T01 | React 19 uses `createRoot`; TypeScript `strict: true`; production build succeeds. |
| T03 | Add `src/types/post.ts` with Zod schemas and `src/lib/api.ts` | T02 | Post, Story, auth, upload, and external payloads are parsed with Zod; no `any`. |
| T04 | Add `src/main.tsx`, `src/App.tsx`, `src/styles.css` shell | T03 | `<StrictMode>` wraps `createRoot`; semantic landmarks, visible focus, reduced motion, and responsive layout pass manual WCAG review. |
| T05 | Add `src/components/StoriesCarousel.tsx` | T04 | Incident Stories use semantic buttons, accessible names, keyboard operation, `aria-current`, and no clickable `<div>`. |
| T06 | Add `src/components/EvidencePostCard.tsx` and feed rendering | T04 | Cards are `<article>`/`<header>`/`<time dateTime>`; media has meaningful `alt` and `loading="lazy"`; verify button uses dynamic `aria-pressed`; list uses stable `key={post._id}`; no console warnings. |
| T07 | Add `src/hooks/useSocialFeed.ts` | T03 | Initial payload is Zod parsed; Pusher delta events deduplicate by `_id`; effect cleanup calls `unbind_all()`, `unsubscribe()`, and `disconnect()`. |
| T08 | Add `src/components/EvidenceUploadForm.tsx` | T03, T06 | Native browser `FormData`, progress bar with accessible label/value, client-side Zod validation, optimistic post insertion, and clear error/success status. |
| T09 | Add server dependencies/config: `server/index.ts`, `.env.example` | T02 | Express 5 server has no secrets in source/client; environment placeholders only; no dead `*.herokuapp.com` endpoint. |
| T10 | Add `server/models/Post.ts` | T09 | Mongoose 8 schema has `timestamps: true` and `PostSchema.index({ createdAt: -1 })`; media/caption fields are typed. |
| T11 | Add `server/middleware/auth.ts` | T09 | Firebase v10+ modular Admin verification is isolated; missing/invalid Bearer tokens return HTTP 401. |
| T12 | Add `server/routes/posts.ts` | T10, T11 | `GET /api/v2/posts` is public; `POST /api/v2/posts` is guarded, validates body with Zod, and is an Express 5 native async route. |
| T13 | Add `server/routes/media.ts` and `server/routes/cloudinarySign.ts` | T11 | `POST /api/v2/media/sign` validates MIME (`image/jpeg`, `image/png`, `image/webp`) and size `<= 5MB`, is guarded, and returns short-lived signed parameters/URL; `/sign-cloudinary` matches the Part 2 contract and returns `ttl: 3600`. |
| T14 | Wire frontend to backend and realtime environment configuration | T07, T08, T12, T13 | Mutations/signing require auth; optimistic state reconciles with API; no hardcoded secret or GridFS dependency. |
| T15 | Verification and failure audit: `AI_FAILURE_AUDIT.md` | T14 | Run `npx tsc --noEmit`, `npm run build`, lint/a11y/security checks, and repository scans. Record at least three real AI-generated defects with exact file/snippet, detection, root cause, prompt trigger, fix, and commit hash. |

## Verification checklist

- [ ] React 19 `createRoot` + `<StrictMode>` and TypeScript strict mode.
- [ ] Zod validation covers user inputs, upload metadata, auth-adjacent payloads, API responses, and realtime events.
- [ ] Incident Stories carousel is keyboard accessible and has a useful live/current state.
- [ ] Post cards use semantic structure, `aria-pressed`, stable `_id` keys, lazy images, and zero console warnings.
- [ ] Native `FormData` upload reports real-time progress and updates the feed optimistically.
- [ ] Pusher delta-sync deduplicates `_id` values and performs complete cleanup on unmount.
- [ ] Express 5 + Mongoose 8 `Post` schema uses `{ timestamps: true }` and `{ createdAt: -1 }` index.
- [ ] Every mutation and signing route has Firebase Bearer verification and returns HTTP 401 when missing/invalid.
- [ ] `/api/v2/media/sign` supports validated Cloudinary/R2-style signing; `/sign-cloudinary` returns the exact Part 2 contract including `ttl: 3600`.
- [ ] No GridFS libraries, no `*.herokuapp.com` endpoints, no hardcoded secrets, and no `console.log` debugging artifacts.
- [ ] `AI_FAILURE_AUDIT.md` documents verified failures from this session, not hypothetical examples.

## Commit sequence

Each completed task is verified, marked complete in this file, and committed with one Conventional Commit. Phase 1 commits are required before source code:

1. `docs(homework-1): add WCAG 2.2 AA TASK_DECOMPOSITION.md`
2. `docs(homework-1): add AI_RULES.md engineering guardrails`

## Current status

- [x] T01 — Phase 1 documentation and guardrails committed and pushed.
- [x] T02 — React/Vite/TypeScript strict bootstrap verified with production build.
- [x] T03 — Zod schemas and typed API client added.
- [x] T04 — StrictMode app shell and responsive evidence-board design added.
- [x] T05 — Keyboard-accessible Incident Stories carousel added.
- [x] T06 — Semantic evidence post cards with lazy media and `aria-pressed` added.
- [x] T07 — Pusher delta-sync hook with duplicate prevention and teardown added.
- [x] T08 — Native `FormData` upload with progress, validation, and optimistic insertion added.
- [x] T09 — Express server bootstrap and environment template added.
- [x] T10 — Mongoose Post model with timestamps and descending index added.
- [x] T11 — Firebase Bearer verification middleware added.
- [x] T12 — Public GET and protected POST post routes added.
- [x] T13 — Protected `/api/v2/media/sign` and `/sign-cloudinary` routes added.
- [x] T14 — Final integration/security verification completed.
- [x] T15 — AI failure audit completed with three verified defects.

