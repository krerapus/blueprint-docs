# Environment variables

Only variables named in the CLI docs are listed. Checked against the README, setup, how-it-works, and compatibility pages on 2026-12-21 for CLI GitHub Release `v1.7.1`. Absence from this table does not prove a variable does not exist in `lib/blueprint/`. It means it was not part of those docs.

| Variable | Role |
|---|---|
| `BLUEPRINT_ASSETS_ROOT` | Use this checkout of assets-blueprint instead of the cache or a sibling folder |
| `BLUEPRINT_RESUME` | Set to `1` so a non-interactive install or sync resumes an interrupted session |
| `BLUEPRINT_UPDATE_TTL` | Update-check cache lifetime in seconds. Default `21600`. `0` forces a fresh check. Source: [setup.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/setup.md) |
| `XDG_CACHE_HOME` | Remote pack and git sources cache under `$XDG_CACHE_HOME/blueprint/repos/` |
| `XDG_DATA_HOME` | Command history at `$XDG_DATA_HOME/blueprint/history.jsonl` (no secrets) |

Flags that people sometimes expect to be environment variables (`--runtime`, `--target`, `--force`) are CLI flags. See [CLI](/reference/cli).
