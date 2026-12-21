# CLI 1.7.0

Released **2026-12-20**.

Source: [agent-harness-blueprint CHANGELOG.md `[1.7.0]`](https://github.com/krerapus/agent-harness-blueprint/blob/master/CHANGELOG.md) and [GitHub Release v1.7.0](https://github.com/krerapus/agent-harness-blueprint/releases/tag/v1.7.0).

[All releases](/releases/)

## Highlights

- Custom install depths: `standards`, `harness`, and `custom` component selection
- Profile `research` with vault seed projection
- `/init-project` inventory, `install-standards`, and `blueprint dev`

## Added

- Contributor skill `update-docs-release` — after a CLI, pack, or Formula release, refresh blueprint-docs and open a pull request. A person merges.
- Offline `package_skill_names` fallback includes `init-project`
- Generic root **seed projection** (`lib/blueprint/seed.sh`): profile `seed:` / `<bp>/seed` copied with managed markers; research harness install always seeds
- Profile **`research`** in picker/resolve/switch; thin **switch cleanup** of previous managed exclusive extras
- Custom install depth: `blueprint install --depth custom --components standard,skill,workflow,memory` (additive; hard deps; state `depth` + `components`); pack metadata `install_components.yaml`
- `--depth standards|harness|custom`, `--seed` (custom+research); product doc `docs/install-depths.md`
- `blueprint install-standards` — project commands + rules only (no skills); defaults `--target` to the current working directory
- Target picker Actions: `cwd` to lock the current directory as the consumer project
- `blueprint dev` — local developer suite (`up|env|status|install|standards|sync|doctor|smoke|clean`) with isolated `.tmp-dev/` XDG sandbox

## Changed

- Interactive menu drops **7) standards** (use **install → depth Standards**); package **contrib** renumbers to **7**
- Profiles docs include `research`; switch help lists four profiles
- Graduated install-depth ideation → `docs/install-depths.md`; knowledge PROPs → assets `docs/knowledge-management.md` (ideation keeps Research System only)
- Offline `package_skill_names` fallback includes knowledge skills (`discover` / `assess` / `update` / `review` / `manage-knowledge`)
- Custom / update: `HARNESS.md` is component-filtered from pack template (`BP:IF` markers + Custom install banner); full harness depth still ships the complete body
- `.agent-blueprint.yaml` schema_version 2 records `depth` + `components` on install / install-standards
- Managed `.gitignore` now ignores `.agent-blueprint.yaml` (with `.agent-blueprint.local.yaml`)

## Fixed

- Every install syncs `HARNESS.md` to that depth/selection: full rewrite on harness; filtered on custom skill|memory; remove managed file on standards / custom rules-only
- Re-install `--depth harness` after custom (or standards) refreshes filtered `HARNESS.md` to the full body
