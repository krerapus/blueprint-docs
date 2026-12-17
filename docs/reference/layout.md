# Directory layout

Two trees. Do not look for pack files inside the CLI repo. Sources: [CLI README layout](https://github.com/krerapus/agent-harness-blueprint/blob/master/README.md) and [compatibility](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/compatibility.md). Local CLI `VERSION`: `1.7.0` (2026-12-13).

## CLI repo

```text
agent-harness-blueprint/
├── blueprint            # CLI entry
├── lib/blueprint/       # assets, projection, XDG
├── builtin/             # offline bootstrap shipped with the CLI
├── contributor/         # package-only commit, PR, and skill standards
├── docs/
├── tests/cli/
├── scripts/             # package-release, verify, Homebrew formula bump
└── VERSION              # CLI semver only
```

## Assets repo

```text
assets-blueprint/
├── catalog.yaml
└── packs/
    ├── core/            # harness, templates, blueprints
    ├── prompts/
    ├── memories/
    └── examples/
```

Core pack paths that install into a project:

| Pack path | Consumer path |
|---|---|
| `packs/core/harness/commands/` | `<runtime>/commands/` |
| `packs/core/harness/skills/` | `<runtime>/skills/` |
| `packs/core/harness/rules/` | `<runtime>/rules/` |
| `packs/core/templates/` | `HARNESS.md`, `AGENTS.md`, memory skeletons, PRD/ADR templates |

`<runtime>` is `.cursor`, `.claude`, or `.agents`.

## Homebrew repo

```text
homebrew-blueprint/
└── Formula/blueprint.rb
```

## Consumer repo

Memory files at the repo root (`PLANNING.md`, `DECISIONS.md`, `RUN_LOG.md`, `HOTCACHE.md`, `ANTI-PATTERNS.md`, `LEARNING.md`) and, when you keep one, `ARCHITECTURE.md`. Runtime folders hold the projection. Do not commit those runtime folders from a Blueprint package checkout. Consumers choose rebase or merge gitignore behavior at install.
