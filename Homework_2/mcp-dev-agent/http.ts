import { createServer as createHttpServer } from 'node:http';
import { NodeStreamableHTTPServerTransport } from '@modelcontextprotocol/node';
import { createServer } from './src/server.js';

export const allowedOrigin = process.env.MCP_ALLOWED_ORIGIN ?? 'http://127.0.0.1:8787';

export const isAllowedOrigin = (origin: string | undefined): boolean => origin === allowedOrigin;

export const startHttpServer = (port = Number(process.env.MCP_HTTP_PORT ?? 8787)) => {
  const httpServer = createHttpServer(async (req, res) => {
    if (!isAllowedOrigin(req.headers.origin)) {
      res.writeHead(403, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ error: 'Forbidden: invalid Origin' }));
      return;
    }
    try {
      const server = createServer();
      const transport = new NodeStreamableHTTPServerTransport({ sessionIdGenerator: undefined });
      await server.connect(transport);
      await transport.handleRequest(req, res);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'MCP HTTP request failed.';
      console.error(`[mcp-dev-agent:http] ${message}`);
      if (!res.headersSent) {
        res.writeHead(500, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ error: message }));
      }
    }
  });
  httpServer.listen(port, '127.0.0.1');
  return httpServer;
};

if (process.argv[1]?.endsWith('http.ts')) startHttpServer();
