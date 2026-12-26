import { chromium } from 'playwright';
import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/server';
import { ViolationSchema, errorResult, type A11ySnapshotNode, type ToolTextResult, type Violation } from '../src/types.js';

const AuditInputSchema = z.object({ url: z.string().url() });

const walkSnapshot = (node: A11ySnapshotNode, violations: Violation[], headingLevels: number[]): void => {
  const role = node.role?.toLowerCase();
  if (role === 'button' && !node.name?.trim()) violations.push({ type: 'unlabeled-button', message: 'Button has no accessible name.', selector: 'role=button' });
  if (['textbox', 'combobox', 'checkbox', 'radio'].includes(role ?? '') && !node.name?.trim()) violations.push({ type: 'missing-label', message: `${role} has no accessible label.`, selector: `role=${role}` });
  if (role === 'heading' && node.level) {
    const previous = headingLevels.at(-1);
    if (previous !== undefined && node.level > previous + 1) violations.push({ type: 'heading-hierarchy', message: `Heading level skipped from ${previous} to ${node.level}.`, selector: 'role=heading', level: node.level });
    headingLevels.push(node.level);
  }
  node.children?.forEach((child) => walkSnapshot(child, violations, headingLevels));
};

const parseAriaSnapshotText = (snapshot: string): Violation[] => {
  const violations: Violation[] = [];
  const levels: number[] = [];
  for (const line of snapshot.split(/\r?\n/)) {
    const roleMatch = line.match(/\b(button|textbox|combobox|checkbox|radio|heading)\b(?:\s+"([^"]*)")?(?:\s+\[level=(\d+)\])?/i);
    if (!roleMatch) continue;
    const role = roleMatch[1]?.toLowerCase();
    const name = roleMatch[2]?.trim();
    if (role === 'button' && !name) violations.push({ type: 'unlabeled-button', message: 'Button has no accessible name.', selector: 'role=button' });
    if (['textbox', 'combobox', 'checkbox', 'radio'].includes(role ?? '') && !name) violations.push({ type: 'missing-label', message: `${role} has no accessible label.`, selector: `role=${role}` });
    if (role === 'heading' && roleMatch[3]) {
      const level = Number(roleMatch[3]);
      const previous = levels.at(-1);
      if (previous !== undefined && level > previous + 1) violations.push({ type: 'heading-hierarchy', message: `Heading level skipped from ${previous} to ${level}.`, selector: 'role=heading', level });
      levels.push(level);
    }
  }
  return violations;
};

export const parseA11ySnapshot = (snapshot: A11ySnapshotNode | string | null): Violation[] => {
  if (!snapshot) return [];
  const violations = typeof snapshot === 'string' ? parseAriaSnapshotText(snapshot) : (() => { const result: Violation[] = []; walkSnapshot(snapshot, result, []); return result; })();
  return violations.map((violation) => ViolationSchema.parse(violation));
};

export function registerWcagTool(server: McpServer): void {
  server.registerTool('audit_wcag_route', { description: 'Inspects a route accessibility snapshot for unlabeled buttons, missing labels, and broken headings.', inputSchema: { url: z.string().url() }, annotations: { readOnlyHint: true } }, async ({ url }): Promise<ToolTextResult> => {
    const browser = await chromium.launch({ headless: true });
    try {
      const page = await browser.newPage();
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      const snapshot = await page.locator('body').ariaSnapshot();
      const violations = parseA11ySnapshot(snapshot);
      return { content: [{ type: 'text', text: JSON.stringify(violations) }], structuredContent: { violationCount: violations.length, violations } };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'WCAG audit failed.';
      console.error(`[audit_wcag_route] ${message}`);
      return errorResult(message);
    } finally {
      await browser.close();
    }
  });
}
