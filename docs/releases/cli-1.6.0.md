# CLI 1.6.0

Released **2026-10-01**.

Source: [agent-harness-blueprint CHANGELOG.md `[1.6.0]`](https://github.com/krerapus/agent-harness-blueprint/blob/master/CHANGELOG.md) and [GitHub Release v1.6.0](https://github.com/krerapus/agent-harness-blueprint/releases/tag/v1.6.0).

[All releases](/releases/)

## Highlights

- Landing-menu update check for CLI + core packs (yellow `UPDATE AVAILABLE` panel)
- Named `--target` for workspace (`blueprint`) and package repos; clearer `install-contributor`
- Support for `/do` + `grill-me` skill names from assets core 1.5.3

## Added

- Landing menu update check: yellow `UPDATE AVAILABLE` panel when a newer CLI release and/or `core` (skills) pack is available (cached, fail-open offline)
- Grandfather `do` / `grill-me` skill names; document `/do` in slash-commands inventory
- `--target` names: `blueprint` → workspace root (three package repos); `agent-harness-blueprint` | `assets-blueprint` | `homebrew-blueprint` → one package; `install-contributor` works on either
- `scripts/render-release-notes.sh` — compact GitHub Release notes from CHANGELOG `### Highlights` (wired into CLI Release / Pre-release)
