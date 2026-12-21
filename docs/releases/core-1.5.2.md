# Core pack 1.5.2

Released **2026-09-29**.

Source: [assets-blueprint CHANGELOG.md `[1.5.2]`](https://github.com/krerapus/assets-blueprint/blob/master/CHANGELOG.md) and [GitHub Release core-v1.5.2](https://github.com/krerapus/assets-blueprint/releases/tag/core-v1.5.2).

[All releases](/releases/)

## Highlights

- Skills inventory clarified (🟦 = Blueprint-original)
- Pack version SoT is `pack.yaml` (synced with `catalog.yaml`)
- Human-triggered pack pre-release → production flow

## Added

- Root `CHANGELOG.md` (Keep a Changelog) for pack/catalog release notes
- Assets pre-release workflow and release-workflow docs for human-triggered pack publishes
- Catalog version check helper for release packaging
- Skills inventory as Skill / Intent / Notes tables; 🟦 marks Blueprint-original skills

## Changed

- Assets release pipeline aligned with CLI two-step pre-release → production flow
- Docs architecture cleanup: slim README (link CLI architecture-split), PROPOSAL marked Accepted (Wave 1)
- Drop redundant `packs/core/VERSION`; pack semver SoT is `pack.yaml` (keep `catalog.yaml` in sync for publish)
- Clearer Assets Pre-release/Release confirm errors when CLI vs pack version is confused
