# Environment variables

Only variables named in the CLI docs are listed. Checked against the README, how-it-works, and compatibility pages on 2026-12-13. Absence from this table does not prove a variable does not exist in `lib/blueprint/`. It means it was not part of those docs.

| Variable | Role |
|---|---|
| `BLUEPRINT_ASSETS_ROOT` | Use this checkout of assets-blueprint instead of the cache or a sibling folder |
| `BLUEPRINT_RESUME` | Set to `1` so a non-interactive install or sync resumes an interrupted session |
| `XDG_CACHE_HOME` | Remote pack and git sources cache under `$XDG_CACHE_HOME/blueprint/repos/` |
| `XDG_DATA_HOME` | Command history at `$XDG_DATA_HOME/blueprint/history.jsonl` (no secrets) |

Flags that people sometimes expect to be environment variables (`--runtime`, `--target`, `--force`) are CLI flags. See [CLI](/reference/cli).
