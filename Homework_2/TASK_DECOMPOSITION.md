# Homework 2 - Task Decomposition

All implementation files for this assignment live under `Homework_2/`. The only repository-level exception is `AGENTS.md`, which contains shared governance rules.

## Ordered tasks

| ID | Task and exact paths | Depends on | Verification and WCAG 2.2 AA acceptance criteria |
| --- | --- | --- | --- |
| T01 | Create `Homework_2/TASK_DECOMPOSITION.md`, `Homework_2/AI_RULES.md`, and update root `AGENTS.md` | - | Governance names the MCP v2 SDK, 3-tool permission matrix, bounded agent, transport security, strict types, and test commands. |
| T02 | Bootstrap `Homework_2/package.json`, `tsconfig.json`, `.env.example`, `vitest.config.ts` | T01 | `strict: true`; MCP v2 package only; no real secrets; test runner starts. |
| T03 | Add `mcp-dev-agent/src/server.ts` and shared `src/types.ts` | T02 | `new McpServer({ name: 'mcp-dev-agent', version: '2.0.0' })`; shared structured result types have no `any`. |
| T04 | Implement `mcp-dev-agent/tools/scanEnvSecrets.ts` | T03 | `scan_env_secrets` is read-only, scans `.env`/config/source paths, flags fake keys/tokens, never mutates, and logs only through `console.error()`. |
| T05 | Implement `mcp-dev-agent/tools/auditWcag.ts` | T03 | `audit_wcag_route` is read-only, uses headless Playwright, closes browser in `finally`, and detects unlabeled buttons, missing labels, and skipped heading levels. Every detected control has an accessible name or a structured violation. |
| T06 | Implement `mcp-dev-agent/tools/proposeA11yPatch.ts` | T03 | Mutating hint is `readOnlyHint: false`; returns a unified diff only and refuses disk writes unless explicit approval is present. No autonomous file mutation. |
| T07 | Register all tools in `mcp-dev-agent/src/index.ts` and add stdio transport | T04, T05, T06 | `server.registerTool()` is used exactly for all 3 tools; stdout is reserved for JSON-RPC, diagnostics use stderr, and no `console.log()` exists. |
| T08 | Add `mcp-dev-agent/http.ts` | T07 | Streamable HTTP binds to `127.0.0.1` only and returns HTTP 403 for a missing or mismatched `Origin`. |
| T09 | Add `agent/qaAgent.ts` | T07 | `ToolLoopAgent` has `stopWhen: isStepCount(15)` and `toolApproval: { propose_a11y_patch: 'user-approval' }`; read-only tools may run autonomously. |
| T10 | Add unit tests under `Homework_2/tests/` | T04, T05, T06, T08, T09 | Tests cover fake secret detection, accessibility snapshot violations, non-mutating patch proposal, approval gating, and HTTP 403 Origin rejection. WCAG assertions include labels, button names, and heading hierarchy. |
| T11 | Run static scans, typecheck, and test suite; update task statuses | T10 | `npx tsc --noEmit`, `npm test`, zero legacy SDK imports, zero `console.log`, and no unapproved writes. |
| T12 | Create `Homework_2/AI_FAILURE_AUDIT.md` | T11 | Vietnamese audit documents at least 3 real defects, each with exact path/snippet, detection, root cause, prompt trigger, remediation, and commit hash. |

## Verification checklist

- [ ] MCP v2 only: `@modelcontextprotocol/server`, Zod v4, explicit `server.registerTool()` calls.
- [ ] `scan_env_secrets`: `readOnlyHint: true`, autonomous/read-only, regex/AST-oriented scan, structured results.
- [ ] `audit_wcag_route`: `readOnlyHint: true`, Playwright headless inspection, browser cleanup, WCAG 2.2 AA checks.
- [ ] `propose_a11y_patch`: `readOnlyHint: false`, unified diff output, no autonomous disk writes, explicit approval required.
- [ ] `ToolLoopAgent`: `stopWhen: isStepCount(15)` and `toolApproval: { propose_a11y_patch: 'user-approval' }`.
- [ ] stdio diagnostics use `console.error()` only; stdout carries JSON-RPC frames only.
- [ ] Streamable HTTP binds to `127.0.0.1` and returns 403 for invalid Origin.
- [ ] Strict TypeScript, zero `any`, structured recoverable errors, and no legacy SDK imports.
- [ ] Tests cover secrets, WCAG snapshot parsing, mutation approval, and Origin rejection.
- [ ] `AI_FAILURE_AUDIT.md` records verified defects only.

## Commit sequence

1. `docs(homework-2): add WCAG 2.2 AA TASK_DECOMPOSITION.md`
2. `docs(homework-2): add AI_RULES.md and update root AGENTS.md`

## Current status

- [x] T01 - Phase 1 governance committed and pushed.
- [x] T02 - Strict TypeScript/MCP v2 bootstrap and test runner added.
- [x] T03 - Typed MCP server factory and shared result types added.
- [x] T04 - Read-only secret scanner added.
- [x] T05 - Read-only Playwright WCAG audit and snapshot parser added.
- [x] T06 - Approval-gated unified diff proposal tool added.
- [x] T07 - MCP v2 stdio registration and stderr-only diagnostics added.
- [x] T08 - Loopback-only Streamable HTTP with Origin 403 guard added.
- [x] T09 - Bounded `ToolLoopAgent` controller added.
- [x] T10 - Unit tests for tools, approval safety, and Origin rejection added.
- [x] T11 - Typecheck, tests, and static scans passed.
- [x] T12 - AI failure audit completed with four verified issues/discrepancies.

