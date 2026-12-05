#!/usr/bin/env node
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const cliPath = path.resolve(scriptDir, '..', 'dist', 'cli.js');

if (!fs.existsSync(cliPath)) {
  process.stderr.write(
    `[code-compass] Compiled CLI not found at ${cliPath}. Run "npm install && npm run build" first.\n`
  );
  process.exit(1);
}

await import(pathToFileURL(cliPath).href);
