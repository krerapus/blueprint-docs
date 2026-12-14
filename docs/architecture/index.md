# Architecture

Diagrams on this page follow the CLI docs. They are illustrations of those docs, not a second design. Canonical write-up: [architecture.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/architecture.md) and [architecture-split.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/architecture-split.md).

## System overview

The CLI (`blueprint`, `lib/blueprint/`, `builtin/`) installs packs and projects them. Packs live in assets-blueprint. The Formula only points Homebrew at a CLI release tarball.

```mermaid
flowchart LR
  subgraph cli [agent-harness-blueprint]
    runtime["blueprint + lib/"]
    builtin["builtin/"]
  end

  subgraph assets [assets-blueprint]
    core["packs/core"]
  end

  subgraph consumer [Adopting project]
    agents["AGENTS.md"]
    memory["Memory files"]
    cursor[".cursor/"]
    claude[".claude/"]
    agentsRt[".agents/"]
  end

  runtime -->|assets install| core
  runtime -->|install| agents
  runtime -->|install| memory
  builtin -->|offline bootstrap| agents
  core -->|install --runtime| cursor
  core -->|install --runtime| claude
  core -->|install --runtime| agentsRt
```

`builtin/` is the offline bootstrap shipped inside the CLI archive. It is not the place to edit skills.

## Repository responsibilities

| Change | Repo |
|---|---|
| Install, sync, doctor, assets manager, releases | agent-harness-blueprint |
| Commands, rules, skills, templates, profiles | assets-blueprint `packs/core` |
| Prompt library | assets-blueprint `packs/prompts` |
| Memory skeletons | assets-blueprint `packs/memories` |
| Formula urls and sha256 | homebrew-blueprint, usually an automated PR after a CLI release |

In-tree pack mirrors were removed from the CLI repo. There is no `harness/` fallback there.

## Initialization

```mermaid
flowchart TD
  brew["brew install blueprint"] --> pack["blueprint assets install core"]
  pack --> inst["blueprint install PROFILE --runtime … --target …"]
  inst --> doc["blueprint doctor --target …"]
  doc --> start["/start in the consumer repo"]
```

`assets install core` mounts the pack from a sibling checkout, `BLUEPRINT_ASSETS_ROOT`, or the XDG cache of a GitHub Release. `install` bootstraps `HARNESS.md`, the agent reference, memory files if they are absent, and the selected runtime trees.

Interrupted installs leave `.agent-blueprint/session.json`. The next interactive install or sync can resume. Non-interactive runs start fresh unless `BLUEPRINT_RESUME=1`.

## Harness composition

```mermaid
flowchart TB
  depth["depth: standards | harness | custom"] --> files["Files written"]
  profile["profile: default | engineering | product | research"] --> files
  runtime["runtime: cursor | claude | codex | all"] --> files
  overlay["optional overlay: gitlab"] --> files
  seed["research seed, when the depth allows it"] --> files
```

Full harness depth rewrites `HARNESS.md` to match that install. Standards depth, and a custom install that only has rules and commands, removes a managed `HARNESS.md`. A custom install that includes skills or memory writes a filtered `HARNESS.md`.

Switching profile removes the previous profile's Blueprint-managed extras only. It does not delete a research vault seed, and it does not delete files you added yourself.

## Agent execution

After install, an agent reads in this order:

```mermaid
flowchart TD
  h["HARNESS.md"] --> a["AGENTS.md or agents.md"]
  a --> local{"Local overrides?"}
  local -->|yes| l["AGENTS.local.md or CLAUDE.local.md"]
  local -->|no| rules["Rules for the active runtime"]
  l --> rules
  rules --> skill["Matching skill"]
  skill --> mem["Memory files, when the task is planned work"]
```

The delivery loop after that is orient, `/start`, plan, execute a batch, update memory, repeat, then review and learn. Source: [harness-workflow.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/harness-workflow.md) and [how-it-works.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/how-it-works.md).

## Runtime integration

`--runtime all` writes all three trees. Projection rules are in the table on [Concepts](/concepts/#runtime-agnostic-design).

Conflict policy, shortened from how-it-works:

- Missing file: write it and mark it managed.
- Memory or install state that already exists: keep the local copy.
- Managed file: overwrite from the pack.
- Unmanaged file: write a `*.blueprint-conflict` sibling unless `--force`.

`del` / `rm` removes projected blueprint files. It does not rewrite `AGENTS.md` or `CLAUDE.md` bodies, and it does not remove skills you added yourself.

## Configuration

Consumer state is `.agent-blueprint.yaml` (blueprint, runtime, optional remote `source`). Overrides belong in `.agent-blueprint.local.yaml`, which is gitignored.

Remote `source` git URLs are cached under `$XDG_CACHE_HOME/blueprint/repos/`. Command history, without secrets, is `$XDG_DATA_HOME/blueprint/history.jsonl`.

Details and flags: [Configuration reference](/reference/configuration).
