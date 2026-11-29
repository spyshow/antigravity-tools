import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { fileURLToPath } from 'url';

export interface InstallPluginOptions {
  /** Package source directory (defaults to the antigravity-tools package root). */
  sourceDir?: string;
  /** Antigravity config root (defaults to ~/.gemini/config). */
  configRoot?: string;
  /** Preview target paths without writing files. */
  dryRun?: boolean;
}

export interface InstallPluginResult {
  sourceDir: string;
  pluginTargetDir: string;
  configPath: string;
  copiedEntries: string[];
  configUpdated: boolean;
  dryRun: boolean;
}

const PLUGIN_ENTRIES = [
  'dist',
  'src',
  'skills',
  'rules',
  'sidecars',
  'assets',
  'bin',
  'plugin.json',
  'mcp_config.json',
  'package.json',
  'README.md'
];

export function resolvePackageRoot(): string {
  const currentFile = fileURLToPath(import.meta.url);
  return path.resolve(path.dirname(currentFile), '..');
}

export function getDefaultGeminiConfigRoot(): string {
  const home = process.env.USERPROFILE || process.env.HOME || os.homedir();
  return path.join(home, '.gemini', 'config');
}

/**
 * Installs Antigravity Tools into ~/.gemini/config/plugins/antigravity-tools
 * and registers the plugin & sidecar in ~/.gemini/config/config.json.
 */
export function installAntigravityPlugin(options: InstallPluginOptions = {}): InstallPluginResult {
  const sourceDir = path.resolve(options.sourceDir || resolvePackageRoot());
  const configRoot = path.resolve(options.configRoot || getDefaultGeminiConfigRoot());
  const pluginTargetDir = path.join(configRoot, 'plugins', 'antigravity-tools');
  const configPath = path.join(configRoot, 'config.json');
  const dryRun = options.dryRun === true;

  const distEntry = path.join(sourceDir, 'dist', 'cli.js');
  if (!fs.existsSync(distEntry)) {
    throw new Error(
      `Compiled build not found at ${distEntry}. Run "npm run build" before installing the plugin.`
    );
  }

  const availableEntries = PLUGIN_ENTRIES.filter(entry =>
    fs.existsSync(path.join(sourceDir, entry))
  );

  if (!dryRun) {
    fs.mkdirSync(pluginTargetDir, { recursive: true });
    for (const entry of availableEntries) {
      const srcPath = path.join(sourceDir, entry);
      const destPath = path.join(pluginTargetDir, entry);
      fs.cpSync(srcPath, destPath, { recursive: true, force: true });
    }
  }

  let existingConfig: Record<string, any> = {};
  if (fs.existsSync(configPath)) {
    const raw = fs.readFileSync(configPath, 'utf-8').trim();
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          existingConfig = parsed;
        }
      } catch (err: any) {
        throw new Error(
          `Existing Antigravity config at ${configPath} contains invalid JSON (${err.message}). Fix it before running install-plugin.`
        );
      }
    }
  }

  const nextPlugins =
    existingConfig.plugins && typeof existingConfig.plugins === 'object' && !Array.isArray(existingConfig.plugins)
      ? { ...existingConfig.plugins }
      : {};
  nextPlugins['antigravity-tools'] = {
    ...(nextPlugins['antigravity-tools'] || {}),
    enabled: true
  };

  const nextSidecars =
    existingConfig.sidecars && typeof existingConfig.sidecars === 'object' && !Array.isArray(existingConfig.sidecars)
      ? { ...existingConfig.sidecars }
      : {};
  if (!nextSidecars['antigravity-tools/prompt_library']) {
    nextSidecars['antigravity-tools/prompt_library'] = {
      projectId: 'default',
      resolvedPermissions: null,
      schemaVersion: 1
    };
  }

  const updatedConfig = {
    ...existingConfig,
    plugins: nextPlugins,
    sidecars: nextSidecars
  };

  if (!dryRun) {
    fs.mkdirSync(configRoot, { recursive: true });
    const tempPath = `${configPath}.${Date.now()}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(updatedConfig, null, 2) + '\n', 'utf-8');
    fs.renameSync(tempPath, configPath);
  }

  return {
    sourceDir,
    pluginTargetDir,
    configPath,
    copiedEntries: availableEntries,
    configUpdated: true,
    dryRun
  };
}
