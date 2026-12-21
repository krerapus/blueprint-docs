# Skills and commands

Inventory source: [assets-blueprint docs/skills.md](https://github.com/krerapus/assets-blueprint/blob/master/docs/skills.md) and [slash commands](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/slash-commands.md). Core pack GitHub Release `core-v1.5.7`; `catalog.yaml` pack `core` also declares **1.5.7**. This list is a reading aid. The pack file is the source of truth.

## Commands in the core pack

| Command | Purpose |
|---|---|
| `/start` | Create a branch and reset task memory templates |
| `/do` | Turn an outcome into a confirmed requirement, then run existing skills |
| `/init-project` | Write `ARCHITECTURE.md`, then a `CREDENTIALS.md` assessment |
| `/commit` | Conventional commit from the diff. Does not open a pull request |
| `/review` | Diff review checklist |

GitLab overlay commands (`/pr`, `/sync-dev`, `/prerequisite`, `/fix-comment`) are not in the default pack. They install with `--overlay gitlab`.

## Skills

Grouped the way the assets inventory groups them. Names are the skill ids.

**Harness protocol.** `task-execution`, `context-recall`, `refactor-code`, `docs-style`, `skill-creator`, `do`, `grill-me`, `init-project`, `generate-test-cases`, `update-api-docs`.

**Knowledge.** `discover-knowledge`, `assess-knowledge`, `update-knowledge`, `review-knowledge`, `manage-knowledge`.

**Vendored.** `i-have-adhd`, `ponytail`, `ponytail-review`, `ponytail-audit`, `ponytail-debt`, `ponytail-gain`, `ponytail-help`.

**Adapted from mattpocock/skills.** `practice-tdd`, `diagnose-bugs`, `review-diff`, `design-modules`, `resolve-merge-conflicts`, `research-topic`, `build-prototype`, `teach-topic`.

`refactor-code` requires `ponytail-audit` and then `ponytail`. Several skills are opt-in (`disable-model-invocation`) and run only when you invoke them.

## Rules

Three shared rules ship in core: `safety-rules`, `task-execution`, and `knowledge-management`. Source: [rules.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/rules.md).

## Naming

New skills use `<action>-<object>` in lowercase with hyphens. The directory name matches the `name` in `SKILL.md`. Exceptions already in the pack (`do`, `grill-me`, `ponytail`, and a few protocol names) are grandfathered. Do not add new exceptions. Source: [skill naming](https://github.com/krerapus/assets-blueprint/blob/master/docs/standards/skill-naming.md).
