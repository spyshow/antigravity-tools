# Contributing to Antigravity Tools

Thanks for considering a contribution. Antigravity Tools is a free, local-first, Apache-2.0 project maintained in spare time — expect responses on issues and PRs within **24–72 hours on weekdays**.

Every contribution matters, whether it's a 3-line prompt pack, a bug report with reproduction steps, a static-analysis rule, or a new `PluginModule`.

---

## Ways to Contribute

### 1. Share a Community Prompt Pack (Fastest First PR)
No TypeScript required. Add a curated `.json` prompt pack under [`community-prompts/`](./community-prompts/) following the schema documented in [`community-prompts/README.md`](./community-prompts/README.md). Every accepted pack is directly importable via the Prompt Library UI and credited in release notes.

### 2. Report Bugs & Friction
Open a [Bug Report](https://github.com/spyshow/antigravity-tools/issues/new?template=bug_report.yml) with:
- Your OS and Node.js version (`node -v`)
- Which surface you used (Antigravity Sidecar, MCP Client, Standalone Web UI, or CLI)
- Steps to reproduce and any error output

> For general setup questions, MCP configs, or sharing workflows, please start a thread in [GitHub Discussions](https://github.com/spyshow/antigravity-tools/discussions) so answers stay searchable for everyone.

### 3. Propose Features or New Modules
Open a [Feature / Module Proposal](https://github.com/spyshow/antigravity-tools/issues/new?template=feature_request.yml) before writing a large PR so we can align on scope and keep the core lean.

### 4. Submit Code or Documentation PRs
Great places to jump in:
- **Static Analyzer Rules** (`src/modules/ideation/code-scanner.ts` and `src/modules/ai/code-comprehension.ts`)
- **Language / Manifest Parsers** (`src/modules/roadmap/project-analyzer.ts`)
- **New `PluginModule` Extensions** (`src/modules/<your-module>/index.ts`, registered in `src/modules/registry.ts`)
- **Cross-platform DX & Tests** (`src/tests/*.test.ts`)

---

## Core Engineering Guardrails

Please keep these design principles intact when submitting code:

1. **Zero third-party runtime dependencies.** Antigravity Tools runs strictly on Node.js (`>=18`) built-ins and TypeScript (`devDependencies` only). Avoid adding runtime packages to `dependencies`.
2. **Read-only scanning by default.** Analyzing a repository must never create or modify files inside that repo unless the user explicitly invokes an export or integration action.
3. **Offline-first.** New analysis features should work cleanly without requiring an API key, with optional AI enhancement as an upgrade path.
4. **Keep Sidecar & Web UI in sync.** `src/web/public/` is the canonical frontend source. If you edit `ui.html`, `index.html`, `app.js`, or `styles.css`, mirror those updates to `sidecars/prompt_library/`.

---

## Local Development Setup

```bash
git clone https://github.com/spyshow/antigravity-tools.git
cd antigravity-tools
npm install
npm test
```

Useful scripts:
- `npm run build` — Compile TypeScript to `dist/` and sync web assets to `dist/web/public/`
- `npm run build:watch` — Watch mode while editing TypeScript
- `npm test` — Build and run the full `node:test` suite
- `npm run ui` — Launch the standalone web dashboard at `http://localhost:4321`

---

## Pull Request Checklist

- [ ] `npm test` passes with zero errors
- [ ] New behavior includes unit tests in `src/tests/`
- [ ] No new runtime `dependencies` introduced in `package.json`
- [ ] Frontend changes in `src/web/public/` are mirrored to `sidecars/prompt_library/` (if applicable)
- [ ] Documentation / README updated if CLI flags, MCP tools, or config options changed

---

## Community Norms

All participation is governed by our [Code of Conduct](./CODE_OF_CONDUCT.md). Be direct, assume good intent, and help keep this a useful space for every developer who shows up.
