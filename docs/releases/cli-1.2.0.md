# CLI 1.2.0

Released **2026-08-03**.

Source: [agent-harness-blueprint CHANGELOG.md `[1.2.0]`](https://github.com/krerapus/agent-harness-blueprint/blob/master/CHANGELOG.md) and [GitHub Release 1.2.0](https://github.com/krerapus/agent-harness-blueprint/releases/tag/1.2.0).

[All releases](/releases/)

## Added

- `blueprint` CLI with interactive menu and commands: `init`, `install`, `update`, `sync`, `del`, `doctor`
- Blueprint profiles: `default`, `engineering`, `startup`
- Optional GitLab overlay (`--overlay gitlab`)
- Multi-runtime projection (`--runtime cursor|claude|all`)
- Managed consumer contract via `HARNESS.md` and harness reference injection into `AGENTS.md` / `agents.md`
- Memory skeletons and preserve-local sync behavior
- Remote `source` URL cache under `$XDG_CACHE_HOME/blueprint/repos/`
- Package docs under `docs/` and example consumer under `examples/consumer/`
- CLI smoke and harness ownership tests under `tests/cli/`

## Changed

- Harness skills, workflow, and TUI refinements for install/sync flows
