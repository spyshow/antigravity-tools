import { test } from 'node:test';
import * as assert from 'node:assert';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { installAntigravityPlugin } from '../installer.js';
import { PromptService } from '../modules/prompts/service.js';
import { PromptStorage } from '../modules/prompts/storage.js';

test('installAntigravityPlugin copies plugin files and registers plugin/sidecar in config.json', () => {
  const tmpConfigRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-test-install-'));

  try {
    // Seed an existing user config to verify we preserve unrelated plugins and sidecars
    const existingConfigPath = path.join(tmpConfigRoot, 'config.json');
    fs.writeFileSync(
      existingConfigPath,
      JSON.stringify(
        {
          theme: 'dark',
          plugins: { 'other-plugin': { enabled: true } },
          sidecars: { 'other-plugin/pane': { schemaVersion: 1 } }
        },
        null,
        2
      ),
      'utf-8'
    );

    const res = installAntigravityPlugin({ configRoot: tmpConfigRoot });

    assert.strictEqual(res.dryRun, false);
    assert.ok(fs.existsSync(path.join(res.pluginTargetDir, 'plugin.json')));
    assert.ok(fs.existsSync(path.join(res.pluginTargetDir, 'dist', 'cli.js')));
    assert.ok(fs.existsSync(path.join(res.pluginTargetDir, 'sidecars', 'prompt_library', 'sidecar.json')));

    const updated = JSON.parse(fs.readFileSync(res.configPath, 'utf-8'));
    assert.strictEqual(updated.theme, 'dark');
    assert.strictEqual(updated.plugins['other-plugin'].enabled, true);
    assert.strictEqual(updated.plugins['antigravity-tools'].enabled, true);
    assert.strictEqual(updated.sidecars['other-plugin/pane'].schemaVersion, 1);
    assert.strictEqual(updated.sidecars['antigravity-tools/prompt_library'].projectId, 'default');
    assert.strictEqual(updated.sidecars['antigravity-tools/prompt_library'].schemaVersion, 1);
  } finally {
    fs.rmSync(tmpConfigRoot, { recursive: true, force: true });
  }
});

test('installAntigravityPlugin dry-run previews paths without modifying disk', () => {
  const tmpConfigRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-test-install-dry-'));

  try {
    const res = installAntigravityPlugin({ configRoot: tmpConfigRoot, dryRun: true });
    assert.strictEqual(res.dryRun, true);
    assert.ok(res.copiedEntries.includes('dist'));
    assert.ok(res.copiedEntries.includes('plugin.json'));
    assert.strictEqual(fs.existsSync(res.pluginTargetDir), false);
    assert.strictEqual(fs.existsSync(res.configPath), false);
  } finally {
    fs.rmSync(tmpConfigRoot, { recursive: true, force: true });
  }
});

test('installAntigravityPlugin rejects malformed existing config.json instead of overwriting it', () => {
  const tmpConfigRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-test-install-bad-'));

  try {
    fs.writeFileSync(path.join(tmpConfigRoot, 'config.json'), '{ invalid json', 'utf-8');
    assert.throws(
      () => installAntigravityPlugin({ configRoot: tmpConfigRoot }),
      /invalid JSON/i
    );
  } finally {
    fs.rmSync(tmpConfigRoot, { recursive: true, force: true });
  }
});

test('community prompt packs are valid JSON and import cleanly via PromptService', async () => {
  const packsDir = path.resolve(process.cwd(), 'community-prompts');
  const packFiles = fs.readdirSync(packsDir).filter(f => f.endsWith('.json'));
  assert.ok(packFiles.length >= 2, 'Expected at least 2 starter community prompt packs');

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-test-packs-'));
  try {
    const storage = new PromptStorage(path.join(tmpDir, 'prompts.json'));
    const service = new PromptService(storage);

    for (const file of packFiles) {
      const raw = fs.readFileSync(path.join(packsDir, file), 'utf-8');
      const res = await service.importJson(raw, 'merge');
      assert.ok(res.imported >= 1, `Pack ${file} should import at least one prompt`);
    }

    const all = await service.listPrompts();
    assert.ok(all.some(p => p.id === 'owasp-api-security-review'));
    assert.ok(all.some(p => p.id === 'oss-release-changelog'));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
