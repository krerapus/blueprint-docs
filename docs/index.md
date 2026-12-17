---
layout: home

hero:
  name: Blueprint
  text: One harness for every coding agent
  tagline: Safety rails, planning memory, and slash playbooks, installed the same way into Cursor, Claude Code, and Codex.
  actions:
    - theme: brand
      text: Get started
      link: /getting-started/
    - theme: alt
      text: CLI repo
      link: https://github.com/krerapus/agent-harness-blueprint

features:
  - title: Multi-runtime projection
    details: Install into Cursor, Claude Code, Codex, or all of them. The pack is the source. Tool folders are projections.
  - title: Profiles
    details: default, engineering, product, and research share one harness and add different extras. An optional GitLab overlay exists for engineering.
  - title: Preserve-local sync
    details: update and sync refresh managed files. Memory files and local overrides stay put.
  - title: Versioned packs
    details: The CLI installs content packs from assets-blueprint. Homebrew only distributes the CLI.
---

## What Blueprint solves

Teams that use more than one AI coding agent otherwise copy a private `.cursor/` tree into every repo. Blueprint keeps a shared contract — `HARNESS.md`, `AGENTS.md`, rules, skills, and commands — and projects it into the tool the person is actually using.

The CLI and the content are not the same repository. That split is the product.

## How the ecosystem fits

```mermaid
flowchart LR
  cli["agent-harness-blueprint<br/>CLI"]
  assets["assets-blueprint<br/>packs"]
  brew["homebrew-blueprint<br/>Formula"]
  app["Your project"]

  cli -->|CLI release| brew
  assets -->|assets install| cli
  brew -->|brew install| app
  cli -->|install / sync| app
```

| Repo | Owns |
|---|---|
| [agent-harness-blueprint](https://github.com/krerapus/agent-harness-blueprint) | CLI, projection, offline `builtin/`, releases |
| [assets-blueprint](https://github.com/krerapus/assets-blueprint) | Commands, rules, skills, templates, profiles |
| [homebrew-blueprint](https://github.com/krerapus/homebrew-blueprint) | The Homebrew Formula only |

## Install

Requirements: Bash, Git, and macOS or Linux. Packs are not inside the Formula. Install the CLI, then the `core` pack.

```bash
brew tap krerapus/blueprint
brew trust --formula krerapus/blueprint/blueprint   # Homebrew 6+/7, once
brew install krerapus/blueprint/blueprint
blueprint assets install core
blueprint install default --runtime all --target /path/to/your-repo
```

The Formula in this workspace's `homebrew-blueprint` checkout is version **1.5.0**. The CLI checkout's `VERSION` file is **1.7.0**. Those are different files, not a promise that both are the current GitHub Release. See [Releases](/releases/).

## Next

- [Getting started](/getting-started/) — install, first project, `/start`
- [Concepts](/concepts/) — standards, skills, and workflows
- [Architecture](/architecture/) — what each repo writes into a project
