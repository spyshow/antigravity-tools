# Community Prompt Packs

Curated, reusable prompt packs ready to import into **Antigravity Tools** in two clicks. Every pack uses standard `{{variable}}` and `{{variable:defaultValue}}` syntax so it works out of the box in the Prompt Library modal, CLI, and MCP tools.

## Available Packs

| Pack | File | Prompts | Best For |
| :--- | :--- | :---: | :--- |
| **Security & Hardening Audit** | [`security-audit-pack.json`](./security-audit-pack.json) | 3 | OWASP API review, auth/IDOR checks, dependency & secret hygiene |
| **Open-Source Maintainer** | [`open-source-maintainer-pack.json`](./open-source-maintainer-pack.json) | 3 | Release changelogs, constructive PR reviews, issue triage |

## How to Import a Pack

1. Open **Antigravity Tools** (Sidecar Pane or Standalone Web UI via `npx antigravity-tools ui`).
2. Go to the **📚 Prompts** tab and click **Import**.
3. Paste the contents of any `.json` pack above (or upload the file) and choose **Merge** to keep your existing prompts.

## Contribute Your Own Pack

Have a battle-tested set of prompts for Rust, Python, Go, SQL, DevOps, or QA?

1. Export your prompts from the UI (**Prompts → Export**), or copy one of the JSON files here as a template.
2. Open a Pull Request adding `community-prompts/<your-pack-name>.json` and listing it in the table above — or submit it via the [Community Prompt Pack Issue Form](https://github.com/spyshow/antigravity-tools/issues/new?template=prompt_pack.yml).
3. Accepted packs are credited to their author in release notes.
