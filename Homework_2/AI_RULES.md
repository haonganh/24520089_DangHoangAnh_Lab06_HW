# AI Rules - Homework 2

1. **Scope isolation:** Every Homework 2 file belongs under `Homework_2/`. The sole exception is the repository-root `AGENTS.md` governance file.
2. **MCP v2 only:** Use `@modelcontextprotocol/server` and Zod v4. Never import legacy `@modelcontextprotocol/sdk` and never call deprecated `server.tool()`.
3. **Permission hints:** `scan_env_secrets` and `audit_wcag_route` must use `annotations: { readOnlyHint: true }`. `propose_a11y_patch` must use `annotations: { readOnlyHint: false }` and may not write files autonomously.
4. **Bounded agent:** `ToolLoopAgent` must always use `stopWhen: isStepCount(15)` and `toolApproval: { propose_a11y_patch: 'user-approval' }`.
5. **Transport discipline:** stdio diagnostics go only to `console.error()` so stdout remains valid JSON-RPC. Streamable HTTP binds only to `127.0.0.1` and rejects invalid/missing Origin with HTTP 403.
6. **Strict TypeScript:** `strict: true`, zero `any`, safe narrowing with `unknown`, and structured recoverable errors shaped as `{ isError: true, content: [{ type: 'text', text }] }`.
7. **Accessibility:** WCAG 2.2 AA checks must report unlabeled buttons, missing labels, and broken heading hierarchy with actionable structured results.
8. **Truthful audit:** Record every real AI-generated defect found by compiler, test, API compatibility, security, or code review in `AI_FAILURE_AUDIT.md`; never invent failures.
9. **Git discipline:** One atomic Conventional Commit per completed task (`docs:`, `chore:`, `feat:`, `test:`, `fix:`).

