# AI Failure Audit - Homework 1

This audit records defects that actually occurred during this implementation session. The code fixes were included in implementation commit `c869ad4`.

## 1. Missing Vite entrypoint during the first bootstrap build

**Bug / Failure:** After `index.html` referenced `<script type="module" src="/src/main.tsx"></script>`, `src/main.tsx` had not yet been created. The first `npm.cmd run build` failed with `Failed to resolve /src/main.tsx`.

**Detection Method:** `npm.cmd run build` inside `Homework_1/`; Vite reported a `vite:build-html` resolution error.

**Root Cause:** The AI split the bootstrap and entrypoint work into separate edits and ran the build between them, leaving the declared HTML module unresolved.

**Triggering Prompt and Remediation:** The triggering instruction required `Homework_1/src/main.tsx` to use React 19 `createRoot` wrapped in `StrictMode`, while the first edit only created the package and Vite files. The fix added `src/main.tsx` with `createRoot` and `<StrictMode>`, and the production build then passed. Remediation commit: `c869ad4`.

## 2. Strict Zod error narrowing failure in the upload form

**Bug / Failure:** `src/components/EvidenceUploadForm.tsx` initially read `input.error.issues[0]?.message` inside a combined ternary after `if (!metadata.success || !input.success)`. TypeScript reported `TS18048: 'input.error' is possibly 'undefined'`.

**Detection Method:** `npm.cmd run build` during the `tsc -b` phase.

**Root Cause:** The AI relied on control-flow narrowing across a compound boolean condition and ternary expression. TypeScript could not retain the failed `safeParse` branch through that expression.

**Triggering Prompt and Remediation:** The triggering instruction required Zod validation in a native upload form. The fix split metadata and post validation into two explicit `if` branches, so `input.error` is only read when `input.success` is known to be false. Remediation commit: `c869ad4`.

## 3. NodeNext server imports omitted runtime file extensions

**Bug / Failure:** The first server typecheck used extensionless imports such as `import postsRouter from './routes/posts';` in `server/index.ts` and `import { Post } from '../models/Post';` in `server/routes/posts.ts`.

**Detection Method:** `npm.cmd run server:check` reported `TS2835: Relative import paths need explicit file extensions in ECMAScript imports when '--moduleResolution' is 'node16' or 'nodenext'` for every affected server import.

**Root Cause:** The AI generated browser-style TypeScript imports while the server compiler was configured for NodeNext ESM resolution, which requires explicit runtime file extensions.

**Triggering Prompt and Remediation:** The triggering instruction required an Express 5 TypeScript backend under the exact `server/` contract. The fix changed all relative server imports to `.js` specifiers and reran the server check successfully. Remediation commit: `c869ad4`.

## Final verification

- `npm.cmd run lint` - passed.
- `npm.cmd run build` - passed; Vite emitted the production bundle.
- `npm.cmd run server:check` - passed.
- Repository scan - no GridFS packages, dead `*.herokuapp.com` endpoints, `console.log`, `ReactDOM.render`, or frontend Node `form-data` usage were found outside the guardrail documentation.
- Static contract review - Post timestamps/index, Firebase verification guards, Cloudinary signatures, Pusher cleanup, stable React keys, lazy images, and `aria-pressed` controls are present.

