import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/server';
import { ViolationSchema, errorResult, type ToolTextResult, type Violation } from '../src/types.js';

const PatchInputSchema = z.object({
  filePath: z.string().min(1),
  source: z.string(),
  violations: z.array(ViolationSchema),
  apply: z.boolean().default(false),
});

const patchForViolation = (violation: Violation): string => {
  if (violation.type === 'unlabeled-button') return '+ <button aria-label="Describe this action">';
  if (violation.type === 'missing-label') return '+ <label htmlFor="control-id">Control label</label>';
  return '+ <!-- Use a sequential heading level here. -->';
};

export const createUnifiedDiff = (filePath: string, source: string, violations: Violation[]): string => {
  const additions = violations.map(patchForViolation).join('\n');
  return `--- a/${filePath}\n+++ b/${filePath}\n@@\n${source.split(/\r?\n/).slice(0, 3).map((line) => ` ${line}`).join('\n')}\n${additions}`;
};

export function registerA11yPatchTool(server: McpServer): void {
  server.registerTool('propose_a11y_patch', { description: 'Analyzes WCAG findings and returns a unified diff proposal. It never writes files autonomously.', inputSchema: { filePath: z.string().min(1), source: z.string(), violations: z.array(ViolationSchema), apply: z.boolean().default(false) }, annotations: { readOnlyHint: false } }, async ({ filePath, source, violations, apply }): Promise<ToolTextResult> => {
    if (apply) return errorResult('Approval required: review the unified diff and apply it through an explicit developer action. This tool never writes to disk.');
    try {
      const patch = createUnifiedDiff(filePath, source, violations);
      console.error(`[propose_a11y_patch] generated proposal for ${filePath}; no files changed`);
      return { content: [{ type: 'text', text: patch }], structuredContent: { filePath, patch, requiresApproval: true, mutated: false } };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Patch proposal failed.';
      console.error(`[propose_a11y_patch] ${message}`);
      return errorResult(message);
    }
  });
}
