import { McpServer } from '@modelcontextprotocol/server';
import { registerWcagTool } from '../tools/auditWcag.js';
import { registerA11yPatchTool } from '../tools/proposeA11yPatch.js';
import { registerScanSecretsTool } from '../tools/scanEnvSecrets.js';

export const createServer = (): McpServer => {
  const server = new McpServer({ name: 'mcp-dev-agent', version: '2.0.0' });
  registerScanSecretsTool(server);
  registerWcagTool(server);
  registerA11yPatchTool(server);
  return server;
};
