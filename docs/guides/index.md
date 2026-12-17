# Guides

Each section is a short path through docs that already exist upstream. Where a step is not in those docs, it is omitted.

## Installation

Follow [Getting started](/getting-started/#installation). After Homebrew or a git checkout:

```bash
blueprint assets install core
blueprint assets list
blueprint doctor
```

Upgrade the CLI with `brew update && brew upgrade krerapus/blueprint/blueprint`, then `blueprint assets update core` when the pack changed. Source: [homebrew-blueprint README](https://github.com/krerapus/homebrew-blueprint/blob/master/README.md).

## Project initialization

```bash
blueprint install default --runtime all --target /path/to/your-repo
blueprint doctor --target /path/to/your-repo
```

`--target` must be the consumer repo, not the CLI checkout. If install is interrupted, re-run it. Interactive sessions can resume from `.agent-blueprint/session.json`.

## Runtime integration

Pick one runtime or all of them at install time. Change later with the flags `sync` already stored, or pass `--runtime` again. Codex users should read skills from `.agents/skills/`. Command files are still copied to `.agents/commands/` for people who open them as playbooks. They are not Codex slash commands.

## Customizing the harness

Prefer a local override over a fork of the pack:

- `AGENTS.local.md` or `CLAUDE.local.md`
- `*.local.mdc` and other local rule files
- `.agent-blueprint.local.yaml`

To change a shared skill or command, edit [assets-blueprint](https://github.com/krerapus/assets-blueprint) `packs/core`, bump the pack, then `blueprint assets update` and `blueprint sync` in the consumer. CLI behavior stays in agent-harness-blueprint.

`--dry-run` prints sync and install actions without writing.

## Adding standards

Standards depth:

```bash
blueprint install-standards --runtime cursor
blueprint install-standards engineering --overlay gitlab --runtime all --target /path/to/your-repo
```

That projects commands and rules only. It does not install skills and does not bootstrap the full harness. `install --depth standards` is the same depth.

Custom components, when you want rules plus something else:

```bash
blueprint install default --depth custom --components standard,workflow --runtime cursor --target /path/to/your-repo
```

`skill` and `workflow` automatically include `standard`.

## Adding skills

Skills ship inside the `core` pack. Install harness depth, or custom with the `skill` component. New skills are added in `packs/core/harness/skills/` and must follow the [skill naming standard](https://github.com/krerapus/assets-blueprint/blob/master/docs/standards/skill-naming.md) (`action-object`, lowercase, hyphens). Register them in the pack inventories after the draft passes that standard.

This portal does not document a separate "install one skill from a URL" command. That command was not found in the CLI usage documented in the README.

## Creating workflows

A workflow in this system is a command playbook: a Markdown file in `packs/core/harness/commands/`, projected to `<runtime>/commands/`. The GitLab overlay adds more playbooks (`/pr`, `/sync-dev`, and others) and is optional.

The harness delivery loop (orient through learn) is the process those commands sit inside. It is not a workflow engine you configure. Source: [slash commands](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/slash-commands.md).

## Managing project knowledge

Before a large change, discover existing docs. After a change that alters behavior, architecture, or contracts, draft the doc update and review it. Routine edits do not need a doc change.

```text
discover → implement → impact check
  → none needed, or
  → update-knowledge → review-knowledge → human accept
```

Implementation being done is not the same as documentation being accepted. Source: [knowledge management](https://github.com/krerapus/assets-blueprint/blob/master/docs/knowledge-management.md).
