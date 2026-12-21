# CLI 1.5.0

Released **2026-09-29**.

Source: [agent-harness-blueprint CHANGELOG.md `[1.5.0]`](https://github.com/krerapus/agent-harness-blueprint/blob/master/CHANGELOG.md) and [GitHub Release v1.5.0](https://github.com/krerapus/agent-harness-blueprint/releases/tag/v1.5.0).

[All releases](/releases/)

## Highlights

- `install` now bootstraps harness + runtimes (former `init` removed)
- `blueprint auth` for one-time GitHub/GitLab + git identity
- `blueprint assets` for independently versioned packs
- `switch` profile + `product` profile (replaces `startup`)
- Pre-release → production workflow; Formula auto-bump on CLI Release

## Added

- `blueprint auth` — one-time GitHub/GitLab login (wraps `gh`/`glab`) plus `auth git` identity under `~/.config/blueprint/credentials/git`; `install` applies local `git config`; `doctor` reports auth status
- `blueprint switch <profile>` (+ TUI menu **6) switch**) to change install profile while keeping runtimes/skill-mode from state
- Contributor skill `update-changelog` (via `install-contributor`) — Keep a Changelog workflow for package repos
- Docs: `docs/profiles.md`, [docs/release-workflow.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/release-workflow.md), [docs/release.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/release.md), [docs/homebrew.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/homebrew.md)
- Human-triggered **CLI Pre-release** then **CLI Release** (production / latest + Formula auto-merge)
- Production packaging: `scripts/package-release.sh`, `scripts/verify-release-archive.sh`, `scripts/bump-homebrew-formula.sh`, `tests/cli/package-release.sh`
- Three-repo architecture: CLI, assets (`assets-blueprint`), Homebrew tap — see `docs/architecture-split.md`
- `blueprint assets {list,install,update,doctor}` with XDG cache and sibling `assets-blueprint` discovery
- `builtin/` offline bootstrap templates; XDG config under `~/.config/blueprint/`
- Consumer state pins `assets.core` alongside CLI `version`
- `--skill-mode rebase|merge` on `install` / `sync` / `update`
- Skills: `generate-test-cases`, `update-api-docs`; skill naming standard + `doctor` name checks
- Conflict overwrite UX, `blueprint clean`, Known-projects status icons
- Package-only contributor harness (`contributor/`) and `blueprint install-contributor`
- Community health files (license, contributing, code of conduct, security, GitHub templates)
- `rm` alias for `del`

## Changed

- Merged former `init` into `install` (one-step harness + runtime bootstrap); `blueprint init` errors with a pointer to `install`
- `install-contributor` only for blueprint package checkouts; requires prior `install`
- Profile rename: `startup` → **`product`** (`startup` kept as legacy alias)
- Removed in-tree pack mirrors; packs resolve via assets checkout / cache only
- Docs SoT cleanup: merged `distribution.md` into `release.md`; `SECURITY.md` → `krerapus` + 1.5.x
- Dropped redundant `builtin/VERSION`; packaging allows `VERSION-rc.N` artifact names while `./VERSION` stays on the base semver
- `del` keeps non-blueprint runtime files; `--runtime codex` → `.agents/`; `--runtime all` includes Codex
- `generate-test-cases` writes under `.testiny/`; Testiny header uses `Section`
- Releases are `workflow_dispatch` only; CLI Release auto-merges Homebrew Formula when `bump_formula=true`
