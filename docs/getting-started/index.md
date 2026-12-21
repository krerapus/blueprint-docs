# Getting started

Blueprint is a CLI plus versioned content packs. You install the CLI, mount the `core` pack, then project a profile into a **consumer** repository. Do not point `--target` at the CLI checkout itself.

Sources: [agent-harness-blueprint README](https://github.com/krerapus/agent-harness-blueprint/blob/master/README.md), [docs/setup.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/setup.md), [docs/quick-start.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/quick-start.md). CLI GitHub Release `v1.7.1` (2026-12-21).

## Introduction

After install, a consumer repo has a managed `HARNESS.md`, an agent contract (`AGENTS.md` or `agents.md`), and tool folders for the runtimes you chose (`.cursor/`, `.claude/`, `.agents/`). Task memory (`PLANNING.md` and the rest) is created in that repo and is not overwritten on later syncs.

## Prerequisites

- Bash
- Git
- macOS or Linux

Homebrew is the documented install path. A git checkout of the CLI also works. Packs come from [assets-blueprint](https://github.com/krerapus/assets-blueprint), not from the Formula.

## Installation

**Homebrew**

```bash
brew tap krerapus/blueprint
brew trust --formula krerapus/blueprint/blueprint   # Homebrew 6+/7, once
brew install krerapus/blueprint/blueprint
blueprint assets install core
```

**From a CLI checkout**

```bash
git clone https://github.com/krerapus/agent-harness-blueprint.git
cd agent-harness-blueprint
blueprint assets install core
```

For pack development, check out `assets-blueprint` as a sibling of the CLI repo, or set `BLUEPRINT_ASSETS_ROOT`.

::: warning
`blueprint assets install core` is required before a meaningful `install` on a Release or Homebrew CLI. Without the pack, `doctor` reports a missing harness.
:::

## Initial setup

```bash
blueprint doctor
blueprint install default --runtime all --target /path/to/your-repo
blueprint doctor --target /path/to/your-repo
```

`--runtime` is `cursor`, `claude`, `codex`, or `all`. Omit it on a TTY to pick interactively. In CI, pass it.

`blueprint` with no command opens the menu when stdin is a TTY. `blueprint menu --target …` does the same for a known project.

On the known-projects dashboard, before a target is picked, Blueprint checks for a newer CLI GitHub Release and a newer `core` pack. That screen shows the last sync line under the version. When something is outdated, a yellow `UPDATE AVAILABLE` panel shows the upgrade commands. Type `check` to force a refresh. Source: [docs/setup.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/setup.md). See [CLI 1.7.1](/releases/cli-1.7.1).

## Quick start

Open the consumer repo in Cursor, Claude Code, or Codex and run `/start`.

`/start` asks for a `feature/` or `hotfix/` branch, creates it, and resets six task memory files from templates. It does not reset `ARCHITECTURE.md` or installed skill trees.

When it finishes, the playbook says to report `✅ Started : [branch name]`.

## First project

```bash
blueprint install default --runtime all --target ~/code/my-app
```

| Profile | Use when |
|---|---|
| `default` | Any repo. Start, review, safety, core skills. |
| `engineering` | Commit and review workflows. Optional `--overlay gitlab`. |
| `product` | PRD and ADR templates. The old name `startup` still aliases. |
| `research` | Projects a vault seed into the target. Research skills are deferred. |

```bash
blueprint install engineering --overlay gitlab --runtime all --target ~/code/my-app
blueprint switch product --target ~/code/my-app
```

Depth is separate from profile. `install` is the full harness. `install-standards` is commands and rules only. See [Guides](/guides/) and [Install depths](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/install-depths.md).

Then, in the consumer repo: read `HARNESS.md`, run `/start`, and keep `PLANNING.md` truthful before large work.
