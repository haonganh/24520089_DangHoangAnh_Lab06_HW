# AI Failure Audit - Homework 2

This audit records real implementation defects and API discrepancies found during this session. It does not describe hypothetical failures.

## 1. MCP v2 `registerTool` rejected the slide-style `ZodObject`

**Bug / Failure:** The first implementation followed the slide contract literally and passed `inputSchema: ScanInputSchema` where `ScanInputSchema` was a `z.object(...)`. With `@modelcontextprotocol/server@2.6.0`, `tsc` selected the raw-shape overload and reported `TS2769: ZodObject ... is not assignable to type ZodRawShape` in `mcp-dev-agent/tools/scanEnvSecrets.ts` (the same issue appeared in the WCAG and patch tools).

**Detection Method:** `npm.cmd run build` / `tsc --noEmit` inside `Homework_2`.

**Root Cause:** The prompt supplied a slide example that was compatible with a different SDK declaration shape. The installed v2.6.0 declarations accept the equivalent Zod v4 raw shape in this overload, so the literal `ZodObject` form did not typecheck.

**Triggering Prompt and Remediation:** The triggering instruction said to follow the exact Part 2 contract with `inputSchema: z.object({ url: z.string().url() })`. The fix kept Zod v4 validators but passed raw Zod shapes to `registerTool`, matching the installed v2 overload. Remediation commit: `be910c7`.

## 2. Custom structured result type was too narrow for the MCP callback

**Bug / Failure:** The first `ToolTextResult` in `mcp-dev-agent/src/types.ts` was an interface without an index signature. The MCP callback type rejected `Promise<ToolTextResult>` with `TS2769` because the result needed to be assignable to the SDK's structured result object type.

**Detection Method:** The same `npm.cmd run build` / `tsc --noEmit` run, after the input schema mismatch was corrected.

**Root Cause:** The AI modeled the result as a closed local interface, overlooking that the MCP v2 callback result permits additional protocol metadata fields.

**Triggering Prompt and Remediation:** The triggering instruction required structured `{ content, structuredContent, isError }` results for recoverable errors. The fix added `[key: string]: unknown` to `ToolTextResult` while retaining the typed content fields. Remediation commit: `be910c7`.

## 3. Dead schema declarations remained after the MCP overload fix

**Bug / Failure:** Once the raw-shape workaround was applied, `ScanInputSchema`, `AuditInputSchema`, and `PatchInputSchema` remained declared but unused in `mcp-dev-agent/tools/scanEnvSecrets.ts`, `auditWcag.ts`, and `proposeA11yPatch.ts`.

**Detection Method:** `npx.cmd tsc --noEmit --noUnusedLocals --noUnusedParameters` reported `TS6133: ... is declared but its value is never read` for all three declarations.

**Root Cause:** The AI changed the registration shape but did not remove the earlier schema constants, leaving dead code that the default `tsconfig.json` did not report.

**Triggering Prompt and Remediation:** The triggering prompt required strict TypeScript and atomic verification, while the first verification used only the default compiler flags. The fix removed the unused declarations and reran the normal build, strict unused-local check, and tests successfully. Remediation commit: `125b7d2`.

## 4. Playwright accessibility API discrepancy discovered before shipping

**Bug / Failure:** The slide contract used `page.accessibility.snapshot()`, but the installed Playwright declarations exposed `page.ariaSnapshot()` / `locator.ariaSnapshot()` and did not expose the legacy `page.accessibility` API. Blindly copying the slide would have produced a compiler/API mismatch.

**Detection Method:** Inspection of the installed `playwright-core` type declarations with `rg` showed `ariaSnapshot` declarations and no `page.accessibility` declaration. The implementation then used `page.locator('body').ariaSnapshot()`.

**Root Cause:** The prompt referenced a historical Playwright API while the installed package had moved to the ARIA snapshot API.

**Triggering Prompt and Remediation:** The triggering prompt explicitly warned to verify this API and adapt if removed. The fix uses `locator.ariaSnapshot()` and keeps `parseA11ySnapshot()` independently testable for both string and structured snapshots. This discrepancy was resolved before the first code commit, so no separate remediation commit was needed; it is included in `be910c7`.

## Final verification

- `npm.cmd run build` - passed.
- `npm.cmd test` - passed: 1 test file, 5 tests.
- `npx.cmd tsc --noEmit --noUnusedLocals --noUnusedParameters` - passed.
- Static scan - no legacy `@modelcontextprotocol/sdk`, deprecated `server.tool()`, or `console.log()` in MCP/agent/tests.
- HTTP test - invalid Origin returns HTTP 403.
- Mutation safety test - patch proposal returns a unified diff and reports `mutated: false`; `apply: true` returns a structured error and never writes files.
