# AI Failure Audit — Homework 1

This audit records defects that actually occurred while implementing this session. The remediation was included in the pushed implementation commit `c869ad4`.

## 1. Vite entrypoint missing during the first bootstrap build

**Mô tả lỗi (Bug / Failure):** After creating `index.html` with `<script type="module" src="/src/main.tsx"></script>`, `src/main.tsx` had not yet been created. The first `npm run build` failed with `Failed to resolve /src/main.tsx`.

**Cách phát hiện (Detection Method):** `npm.cmd run build` inside `Homework_1/`, Vite `vite:build-html` error.

**Nguyên nhân gốc (Root Cause):** The AI split the bootstrap and entrypoint work into separate edits and ran the build between them, leaving the declared HTML module unresolved.

**Prompt gây ra lỗi & Cách khắc phục (Triggering Prompt & Remediation):** The triggering instruction was the requested Phase 2 structure, especially `Homework_1/src/main.tsx: React 19 createRoot wrapped in StrictMode`, while the first edit focused only on package/Vite files. The fix added `src/main.tsx` using `createRoot` and `<StrictMode>`, then the production build passed. Remediation commit: `c869ad4`.

## 2. Strict Zod error narrowing failure in the upload form

**Mô tả lỗi (Bug / Failure):** `src/components/EvidenceUploadForm.tsx` initially used `input.error.issues[0]?.message` inside a combined ternary after `if (!metadata.success || !input.success)`. TypeScript reported `TS18048: 'input.error' is possibly 'undefined'`.

**Cách phát hiện (Detection Method):** `npm.cmd run build` during the `tsc -b` phase.

**Nguyên nhân gốc (Root Cause):** The AI relied on control-flow narrowing across a compound boolean condition and ternary expression. TypeScript could not retain the failed `safeParse` branch through that expression.

**Prompt gây ra lỗi & Cách khắc phục (Triggering Prompt & Remediation):** The triggering instruction was to add Zod validation and a native upload form. The fix split metadata and post validation into two explicit `if` branches, so `input.error` is only read when `input.success` is known false. Remediation commit: `c869ad4`.

## 3. NodeNext server imports omitted runtime file extensions

**Mô tả lỗi (Bug / Failure):** The first server typecheck used extensionless imports such as `import postsRouter from './routes/posts';` in `server/index.ts` and `import { Post } from '../models/Post';` in `server/routes/posts.ts`.

**Cách phát hiện (Detection Method):** `npm.cmd run server:check` reported `TS2835: Relative import paths need explicit file extensions in ECMAScript imports when '--moduleResolution' is 'node16' or 'nodenext'` for every affected server import.

**Nguyên nhân gốc (Root Cause):** The AI generated browser-style TypeScript imports while the server compiler was configured for NodeNext ESM resolution, which models the runtime requirement for explicit `.js` specifiers.

**Prompt gây ra lỗi & Cách khắc phục (Triggering Prompt & Remediation):** The triggering instruction was to build an Express 5 TypeScript backend under the exact `server/` contract. The fix changed all relative server imports to `.js` specifiers and reran the server check successfully. Remediation commit: `c869ad4`.

## Final verification

- `npm.cmd run lint` — passed.
- `npm.cmd run build` — passed; Vite emitted the production bundle.
- `npm.cmd run server:check` — passed.
- Repository scan — no GridFS packages, dead `*.herokuapp.com` endpoints, `console.log`, `ReactDOM.render`, or frontend Node `form-data` usage found outside the guardrail documentation.
- Static contract review — Post timestamps/index, Firebase verification guards, Cloudinary signatures, Pusher cleanup, stable React keys, lazy images, and `aria-pressed` controls are present.

