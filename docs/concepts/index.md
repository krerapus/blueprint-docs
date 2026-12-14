# Concepts

These pages explain the words Blueprint uses. Command lists and file paths live in [Reference](/reference/cli) and in the upstream repos.

## Multi-agent harness

A harness is the shared contract every agent reads: lifecycle, safety, planning files, commands, rules, and skills. `HARNESS.md` is the entry. `AGENTS.md` (or `agents.md`) is the project contract. A thin `CLAUDE.md` points Claude Code at `AGENTS.md`.

The same files are projected into `.cursor/`, `.claude/`, and `.agents/`. Those folders are adapters. Edit the pack, then `sync` or `assets update`. Do not treat a tool folder as a second source of truth.

## Harness composition

What lands in a repo is the product of four choices, from [install depths](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/install-depths.md):

```text
depth  ×  profile  ×  runtime  [× overlay] [× seed]
```

| Knob | Values | Controls |
|---|---|---|
| Depth | `standards`, `harness`, `custom` | How much is installed |
| Profile | `default`, `engineering`, `product`, `research` | Which extras |
| Runtime | `cursor`, `claude`, `codex`, `all` | Which tool folders |
| Overlay | `gitlab` | Forge commands, optional |
| Seed | research vault | Only for profile `research`, and not on standards depth |

`custom` installs an additive set of components: `standard` (rules), `skill`, `workflow` (commands), `memory`. Skills and workflows pull in rules. A custom install does not remove components you already added.

## Standards, skills, and workflows

Blueprint does not ship three unrelated products with those names. In the install model they are components of one harness.

| Word in the installer | What you get | Example |
|---|---|---|
| Standards (`standard`, or depth `standards`) | Rules, plus commands when you use `install-standards` | `safety-rules`, `task-execution`, `knowledge-management` |
| Skills (`skill`) | Multi-step procedures under `skills/*/SKILL.md` | `/do`, `context-recall`, `ponytail` |
| Workflows (`workflow`) | Named command playbooks | `/start`, `/commit`, `/review` |

**Rules** are always-on or path-scoped policy (`alwaysApply`, or `globs`). **Commands** are playbooks you invoke by name. **Skills** are longer procedures the agent loads when the task matches. A command such as `/start` is a short playbook that tells the agent to follow the `task-execution` and `context-recall` skills.

The engineering profile adds commit and review depth. The product profile adds PRD and ADR templates. Those templates are not a separate workflow engine.

There is also a written delivery loop in the harness: orient, `/start`, plan, execute, update memory, review, learn. That loop is documented in [harness workflow](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/harness-workflow.md). `/do` is an optional entry that discovers a requirement, confirms it, then uses the existing skills. It is not a second orchestrator binary. Source: [loop engineering](https://github.com/krerapus/assets-blueprint/blob/master/docs/loop-engineering.md).

## Knowledge management

Project knowledge and agent memory are different piles.

| Pile | Lives in | Examples |
|---|---|---|
| Project knowledge | The consumer repo | `ARCHITECTURE.md`, ADRs, specs, `docs/` |
| Agent memory | Harness files | `PLANNING.md`, `DECISIONS.md`, `RUN_LOG.md`, `HOTCACHE.md`, `LEARNING.md`, `ANTI-PATTERNS.md` |
| Temporary context | The current session | Unverified notes |

Do not copy architecture into memory files. Reference the repo docs. `/start` may reset the six task memory files. It must not reset `ARCHITECTURE.md` or `CREDENTIALS.md`.

Skills `discover-knowledge`, `assess-knowledge`, `update-knowledge`, `review-knowledge`, and `manage-knowledge` implement that policy. Assessment suggests improvements. It does not block work on formatting. Source: [knowledge management](https://github.com/krerapus/assets-blueprint/blob/master/docs/knowledge-management.md).

## Agent roles and contracts

The default harness does not install a roster of named specialist agents. The contract is `AGENTS.md` plus `HARNESS.md`. Local files win when they exist: `AGENTS.local.md`, `CLAUDE.local.md`, `*.local.mdc`, `.agent-blueprint.local.yaml`.

The `research` profile projects a vault seed that includes agent notes under the seed's `_config/agents/`. Those files belong to the research vault, not to `default`, `engineering`, or `product`. Research skills are deferred. Source: [profiles](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/profiles.md).

Package contributor playbooks under `contributor/` apply only when you are editing the Blueprint repos. `install` does not copy them into consumer apps.

## Runtime-agnostic design

Cursor, Claude Code, and Codex read the same pack through different folders.

| Pack path | Cursor | Claude Code | Codex |
|---|---|---|---|
| `harness/commands/` | `.cursor/commands/` | `.claude/commands/` | `.agents/commands/` |
| `harness/skills/` | `.cursor/skills/` | `.claude/skills/` | `.agents/skills/` |
| `harness/rules/` | `.cursor/rules/*.mdc` | `.claude/rules/*.md` | `.agents/rules/*.md` |

Codex loads skills from `.agents/skills/`. It does not treat `.agents/commands/` as slash commands. Invoke those playbooks as skills or from `AGENTS.md`. Cursor can also see `.agents/skills/` and `.claude/skills/`, so the same skill may show up more than once when several runtimes are installed.

`--skill-mode rebase` (the default) gitignores the whole runtime tree. `--skill-mode merge` gitignores only the files Blueprint projected, so other files in those folders can be committed.
