# Configuration

Source: [CLI README — Configuration](https://github.com/krerapus/agent-harness-blueprint/blob/master/README.md) and [install depths](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/install-depths.md). Not a generated dump of the YAML schema. Checked against CLI GitHub Release `v1.7.1` on 2026-12-21.

## Consumer files

| File | Role |
|---|---|
| `.agent-blueprint.yaml` | Installed blueprint, runtime, depth, components (schema_version 2), optional remote `source` |
| `.agent-blueprint.local.yaml` | Local overrides. Gitignored stub |
| `HARNESS.md` | Managed harness entry. `update` refreshes it to match the current depth |
| `AGENTS.md` or `agents.md` | Agent contract plus a managed harness reference |
| `CLAUDE.md` | Thin pointer at `AGENTS.md` for Claude Code |

`.agent-blueprint/session.json` stores an interrupted install or sync so an interactive re-run can resume.

## What install writes

Harness depth writes `HARNESS.md`, the agent reference, memory files when they are absent, commands, rules, skills, and templates. Research profile at harness depth also projects the vault seed.

Standards depth writes commands and rules. It does not install skills. A managed `HARNESS.md` from an earlier full install is removed.

Custom depth records `depth` and `components` and adds components. It does not uninstall components on a later custom run.

## Sync and skill mode

`sync` re-applies the installed blueprint and keeps local memory and unmanaged files. `update` checks the CLI `VERSION`, refreshes `HARNESS.md`, and applies skill or rule renames.

`--skill-mode rebase` gitignores `.cursor/`, `.claude/`, and `.agents/`. `--skill-mode merge` gitignores only the projected skills, commands, rules, and templates. Later `sync` and `update` reuse the stored mode.
