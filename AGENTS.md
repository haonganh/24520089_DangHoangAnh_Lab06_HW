# Repository Agent Governance

## Homework 2 MCP Dev Agent

- Homework 2 implementation files must stay under `Homework_2/`; this root file is the only exception.
- Approved stack: `@modelcontextprotocol/server` v2 APIs, Zod v4, Playwright, strict TypeScript, and the agent SDK used by `ToolLoopAgent`.
- Register exactly three typed tools with `server.registerTool()`:
  - `scan_env_secrets`: `readOnlyHint: true`, autonomous read-only execution.
  - `audit_wcag_route`: `readOnlyHint: true`, autonomous read-only execution.
  - `propose_a11y_patch`: `readOnlyHint: false`, mutating capability blocked behind `user-approval`.
- Every `ToolLoopAgent` must set `stopWhen: isStepCount(15)` and `toolApproval: { propose_a11y_patch: 'user-approval' }`.
- stdio logs must use `console.error()` only. stdout is reserved for JSON-RPC frames.
- Streamable HTTP must listen on `127.0.0.1` only and return HTTP 403 for missing or invalid Origin headers.
- Use `strict: true`, zero `any`, structured recoverable errors, and browser cleanup in `finally` blocks.
- Banned: legacy `@modelcontextprotocol/sdk`, deprecated `server.tool()`, `console.log()` in MCP server code, autonomous patch writes, wildcard network binding, and hardcoded secrets.

## Verification commands

```powershell
cd Homework_2
npx tsc --noEmit
npm test
rg "@modelcontextprotocol/sdk|server\.tool\(|console\.log\(" mcp-dev-agent agent tests
```

