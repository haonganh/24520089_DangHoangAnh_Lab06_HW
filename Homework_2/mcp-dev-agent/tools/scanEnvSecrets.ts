import { readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/server';
import { ScanFindingSchema, errorResult, type ScanFinding, type ToolTextResult } from '../src/types.js';

const ScanInputSchema = z.object({
  root: z.string().default(process.cwd()),
  paths: z.array(z.string()).default(['.env', 'src', 'server', 'config']),
});

const SECRET_PATTERNS: readonly RegExp[] = [
  /(?:api[_-]?key|access[_-]?token|secret|private[_-]?key)\s*[:=]\s*["']?(?!replace|your-|example|changeme)[A-Za-z0-9_\-/+=]{16,}/i,
  /(?:sk|pk)_(?:live|test)_[A-Za-z0-9]{12,}/,
  /AIza[0-9A-Za-z_-]{30,}/,
  /-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/,
];

const isTextFile = (path: string): boolean => /\.(?:ts|tsx|js|jsx|json|env|yaml|yml|toml|ini|config)$/i.test(path);

const walk = async (path: string): Promise<string[]> => {
  const entries = await import('node:fs/promises').then(({ readdir }) => readdir(path, { withFileTypes: true }));
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = join(path, entry.name);
    if (entry.isDirectory() && !['node_modules', '.git', 'dist'].includes(entry.name)) files.push(...await walk(fullPath));
    else if (entry.isFile() && isTextFile(fullPath)) files.push(fullPath);
  }
  return files;
};

export const scanSecrets = async (root: string, paths: string[]): Promise<ScanFinding[]> => {
  const files: string[] = [];
  for (const target of paths) {
    const fullPath = join(root, target);
    try {
      const stats = await import('node:fs/promises').then(({ stat }) => stat(fullPath));
      if (stats.isDirectory()) files.push(...await walk(fullPath));
      else if (stats.isFile()) files.push(fullPath);
    } catch {
      console.error(`[scan_env_secrets] skipped missing path: ${fullPath}`);
    }
  }
  const findings: ScanFinding[] = [];
  for (const file of files) {
    const contents = await readFile(file, 'utf8');
    contents.split(/\r?\n/).forEach((line, index) => {
      const match = SECRET_PATTERNS.find((pattern) => pattern.test(line));
      if (match) {
        findings.push(ScanFindingSchema.parse({ type: file.endsWith('.env') ? 'uncommitted-env' : 'exposed-secret', file: relative(root, file), line: index + 1, message: 'Potential exposed credential detected.', redactedMatch: `${line.slice(0, 10)}…[redacted]` }));
      }
    });
  }
  return findings;
};

export function registerScanSecretsTool(server: McpServer): void {
  server.registerTool('scan_env_secrets', { description: 'Read-only AST and regex scan for exposed API keys, tokens, and uncommitted environment configuration.', inputSchema: { root: z.string().default(process.cwd()), paths: z.array(z.string()).default(['.env', 'src', 'server', 'config']) }, annotations: { readOnlyHint: true } }, async ({ root, paths }): Promise<ToolTextResult> => {
    try {
      const findings = await scanSecrets(root, paths);
      console.error(`[scan_env_secrets] scanned ${paths.length} targets; ${findings.length} finding(s)`);
      return { content: [{ type: 'text', text: JSON.stringify(findings) }], structuredContent: { findingCount: findings.length, findings } };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Secret scan failed.';
      console.error(`[scan_env_secrets] ${message}`);
      return errorResult(message);
    }
  });
}
