# Core pack 1.5.7

Released **2026-12-20**.

Source: [assets-blueprint CHANGELOG.md `[1.5.7]`](https://github.com/krerapus/assets-blueprint/blob/master/CHANGELOG.md) and [GitHub Release core-v1.5.7](https://github.com/krerapus/assets-blueprint/releases/tag/core-v1.5.7).

This changelog section folds still-unreleased core notes from 1.5.3 through 1.5.7. The last dated assets section before that cut was 1.5.2.

[All releases](/releases/)

## Highlights

- `/init-project` before-work prep (`ARCHITECTURE.md`, then `CREDENTIALS.md`)
- Profile `research` with vault seed tree
- Project Knowledge Management skills and policy

## Added

- `/init-project`: before other work, write `ARCHITECTURE.md` then a concise `CREDENTIALS.md` (assessment only; no secret values)
- Core **1.5.7**: profile **`research`** (`blueprints/research/`) with vault **seed** tree (`_config/`, `raw/`, `sources/`, indexes, templates); research-domain skills deferred to M1
- Core **1.5.6**: `assess-knowledge` skill; policy onboarding (Suggest First / Accept·Reject·Defer); knowledge assessment dimensions; lifecycle onboarding diagram
- Core **1.5.5**: Project Knowledge Management — rule `knowledge-management.mdc`; skills `discover-knowledge`, `update-knowledge`, `review-knowledge`, `manage-knowledge`; doc `docs/knowledge-management.md`; templates `prop.md` + refreshed `adr.md`
- Core **1.5.4**: managed gitignore ignores `.agent-blueprint.yaml` (install state stays local)
- Core **1.5.3**: `/do` + `grill-me` Loop Engineering (requirement discovery → confirm → Decision Engine → existing skills); doc `docs/loop-engineering.md`
- `scripts/render-release-notes.sh` — compact GitHub Release notes from CHANGELOG `### Highlights` (wired into Assets Release / Pre-release)

## Changed

- `docs/knowledge-management.md` is the product SoT for Project Knowledge policy + lifecycle (graduated from ideation PROPs)
- `templates/entrypoints/HARNESS.md`: `BP:IF` / `BP:CUSTOM_BANNER` markers so CLI can emit component-filtered Custom installs (markers never left in consumer files)
