#!/usr/bin/env node
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const entryPath = path.resolve(scriptDir, '..', 'dist', 'mcp-server.js');

if (!fs.existsSync(entryPath)) {
  process.stderr.write(
    `[code-compass] Compiled MCP server not found at ${entryPath}. Run "npm install && npm run build" in the plugin directory.\n`
  );
  process.exit(1);
}

const { MCPServer } = await import(pathToFileURL(entryPath).href);
const server = new MCPServer();
server.start();
