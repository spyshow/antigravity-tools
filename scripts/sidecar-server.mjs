#!/usr/bin/env node
import * as fs from 'node:fs';
import * as http from 'node:http';
import * as path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(scriptDir, '..', 'dist');
const serverModulePath = path.join(distDir, 'web', 'server.js');
const registryModulePath = path.join(distDir, 'modules', 'registry.js');
const configModulePath = path.join(distDir, 'config.js');

if (!fs.existsSync(serverModulePath) || !fs.existsSync(registryModulePath) || !fs.existsSync(configModulePath)) {
  const fallbackPort = Number(process.env.ANTIGRAVITY_SIDECAR_WEB_PORT || process.env.AGY_TOOLKIT_PORT || 4321);
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Code Compass Setup</title>
  <style>
    :root { color-scheme: light dark; font-family: system-ui, sans-serif; }
    body { margin: 0; padding: 24px; line-height: 1.5; }
    h1 { font-size: 18px; margin: 0 0 12px; }
    pre { padding: 10px 12px; border-radius: 6px; background: rgba(127, 127, 127, 0.15); overflow-x: auto; }
  </style>
</head>
<body>
  <h1>Build required for Code Compass</h1>
  <p>Compiled assets were not found in <code>dist/</code>. Build the plugin and restart the sidecar:</p>
  <pre>npm install
npm run build</pre>
</body>
</html>`;
  const fallbackServer = http.createServer((_req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(html);
  });
  fallbackServer.listen(fallbackPort, '127.0.0.1', () => {
    console.error(`[Code Compass Sidecar] Waiting for build on port ${fallbackPort}`);
  });
} else {
  const [{ WebDashboardServer }, { ModuleRegistry }, { getDefaultPort }] = await Promise.all([
    import(pathToFileURL(serverModulePath).href),
    import(pathToFileURL(registryModulePath).href),
    import(pathToFileURL(configModulePath).href)
  ]);

  const port = getDefaultPort();
  const registry = new ModuleRegistry();
  const server = new WebDashboardServer(registry, port);

  try {
    const actualPort = await server.start(port);
    console.log(`[Code Compass Sidecar] Server running on port ${actualPort}`);
  } catch (err) {
    console.error('[Code Compass Sidecar] Startup error:', err);
    process.exit(1);
  }
}
