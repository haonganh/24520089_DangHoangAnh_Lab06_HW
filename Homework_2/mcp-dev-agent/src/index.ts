import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createServer } from './server.js';

serveStdio(createServer, { onerror: (error) => console.error('[mcp-dev-agent:stdio]', error) });
