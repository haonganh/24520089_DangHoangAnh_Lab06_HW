import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { request } from 'node:http';
import { describe, expect, it } from 'vitest';
import { scanSecrets } from '../mcp-dev-agent/tools/scanEnvSecrets.js';
import { parseA11ySnapshot } from '../mcp-dev-agent/tools/auditWcag.js';
import { createUnifiedDiff, registerA11yPatchTool } from '../mcp-dev-agent/tools/proposeA11yPatch.js';
import { startHttpServer } from '../mcp-dev-agent/http.js';
import type { A11ySnapshotNode } from '../mcp-dev-agent/src/types.js';

describe('scan_env_secrets', () => {
  it('flags fake API keys and .env files without mutating them', async () => {
    const root = await mkdtemp(join(tmpdir(), 'mcp-secret-test-'));
    const envPath = join(root, '.env');
    await writeFile(envPath, 'API_KEY=sk_live_abcdefghijklmnop\n', 'utf8');
    const findings = await scanSecrets(root, ['.env']);
    expect(findings).toHaveLength(1);
    expect(findings[0]?.type).toBe('uncommitted-env');
    expect(await readFile(envPath, 'utf8')).toContain('sk_live_');
  });
});

describe('audit_wcag_route parser', () => {
  it('flags unlabeled buttons, missing labels, and skipped heading levels', () => {
    const snapshot: A11ySnapshotNode = { role: 'main', children: [
      { role: 'heading', name: 'Page', level: 1 },
      { role: 'heading', name: 'Skipped', level: 3 },
      { role: 'button' },
      { role: 'textbox' },
    ] };
    const violations = parseA11ySnapshot(snapshot);
    expect(violations.map((violation) => violation.type)).toEqual(['heading-hierarchy', 'unlabeled-button', 'missing-label']);
  });
});

describe('propose_a11y_patch', () => {
  it('returns a unified diff and does not mutate the provided source', () => {
    const source = '<button>Save</button>\n';
    const patch = createUnifiedDiff('src/App.tsx', source, [{ type: 'unlabeled-button', message: 'Missing name', selector: 'role=button' }]);
    expect(patch).toContain('--- a/src/App.tsx');
    expect(patch).toContain('aria-label');
    expect(source).toBe('<button>Save</button>\n');
  });

  it('exposes a mutating registration with explicit approval semantics', () => {
    const registrations: Array<{ name: string; annotations?: { readOnlyHint?: boolean } }> = [];
    const fakeServer = { registerTool: (name: string, config: { annotations?: { readOnlyHint?: boolean } }) => { registrations.push({ name, annotations: config.annotations }); return {} as never; } };
    registerA11yPatchTool(fakeServer as never);
    expect(registrations).toEqual([{ name: 'propose_a11y_patch', annotations: { readOnlyHint: false } }]);
  });
});

describe('Streamable HTTP Origin guard', () => {
  it('returns HTTP 403 for an invalid Origin', async () => {
    const server = startHttpServer(0);
    await once(server, 'listening');
    const address = server.address();
    if (!address || typeof address === 'string') throw new Error('Test server did not expose a port.');
    const statusCode = await new Promise<number>((resolve, reject) => {
      const client = request({ hostname: '127.0.0.1', port: address.port, method: 'POST', path: '/', headers: { Origin: 'https://attacker.example' } }, (response) => {
        response.resume();
        response.on('end', () => resolve(response.statusCode ?? 0));
      });
      client.on('error', reject);
      client.end();
    });
    server.close();
    expect(statusCode).toBe(403);
  });
});
