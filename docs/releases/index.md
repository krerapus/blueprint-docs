# Releases

Pick a product, then open the notes for that version. Each notes page copies the dated section from that repo's `CHANGELOG.md`. Unreleased sections are not listed as shipped.

CLI, the core pack, and the Homebrew Formula are versioned separately. The numbers below are not a tested compatible set.

## Current versions

Read on **2026-12-21**. The same table is in `versions.yaml` at the root of this repository.

| Component | Version | Source |
|---|---|---|
| CLI | 1.7.1 | [GitHub Release v1.7.1](https://github.com/krerapus/agent-harness-blueprint/releases/tag/v1.7.1), published 2026-12-21 |
| Core pack | 1.5.7 | [GitHub Release core-v1.5.7](https://github.com/krerapus/assets-blueprint/releases/tag/core-v1.5.7), published 2026-12-20. `catalog.yaml` pack `core` also declares 1.5.7 |
| Homebrew Formula | 1.7.1 | tap master `Formula/blueprint.rb`. URLs point at CLI release `v1.7.1` |

The core pack declares `cli_compat: >=1.4.0 <2.0.0`. That range includes CLI 1.7.1 on paper. This site did not run `blueprint doctor` across those versions.

Other packs in the same catalog file: `prompts`, `memories`, and `examples` at **1.4.0**, with the same `cli_compat` string.

The Homebrew Formula on tap master is **1.7.1**. The tap `CHANGELOG.md` last dated section is still **1.5.0**. Notes pages below follow that changelog. They do not invent Formula notes for 1.6.0, 1.7.0, or 1.7.1.

## CLI

Source: [agent-harness-blueprint CHANGELOG.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/CHANGELOG.md).

| Version | Date | Notes |
|---|---|---|
| [1.7.1](/releases/cli-1.7.1) | 2026-12-21 | Dashboard update check and `check` |
| [1.7.0](/releases/cli-1.7.0) | 2026-12-20 | Install depths, research profile, `/init-project` |
| [1.6.0](/releases/cli-1.6.0) | 2026-10-01 | Landing-menu update check, named `--target` |
| [1.5.0](/releases/cli-1.5.0) | 2026-09-29 | `install` bootstrap, `auth`, assets packs |
| [1.2.0](/releases/cli-1.2.0) | 2026-08-03 | First CLI, profiles, multi-runtime projection |

## Core pack

Source: [assets-blueprint CHANGELOG.md](https://github.com/krerapus/assets-blueprint/blob/master/CHANGELOG.md). The 1.5.7 section folds still-unreleased core notes from 1.5.3 through 1.5.7, because the last dated assets section before that cut was 1.5.2.

| Version | Date | Notes |
|---|---|---|
| [1.5.7](/releases/core-1.5.7) | 2026-12-20 | `/init-project`, research seed, knowledge skills |
| [1.5.2](/releases/core-1.5.2) | 2026-09-29 | Skills inventory, pack.yaml as version source |

## Homebrew Formula

Source: [homebrew-blueprint CHANGELOG.md](https://github.com/krerapus/homebrew-blueprint/blob/master/CHANGELOG.md). The Formula tracks a CLI release tarball. It is not a separate product.

| Version | Date | Notes |
|---|---|---|
| [1.5.0](/releases/formula-1.5.0) | 2026-09-29 | Changelog file, license, Formula bump to CLI 1.5.0 |
| [1.4.0](/releases/formula-1.4.0) | 2026-09-10 | Formula bump to CLI 1.4.0 |

## Where the source files live

| Line | Read |
|---|---|
| CLI | [agent-harness-blueprint releases](https://github.com/krerapus/agent-harness-blueprint/releases) and `CHANGELOG.md` |
| Packs | [assets-blueprint releases](https://github.com/krerapus/assets-blueprint/releases) and `CHANGELOG.md` |
| Homebrew | [homebrew-blueprint](https://github.com/krerapus/homebrew-blueprint) `Formula/blueprint.rb` and `CHANGELOG.md` |

Runbooks: [release.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/release.md), [release workflow](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/release-workflow.md), [Homebrew bump](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/homebrew.md), [assets release workflow](https://github.com/krerapus/assets-blueprint/blob/master/docs/release-workflow.md).

## GitHub Pages for this site

The workflow `.github/workflows/deploy.yml` builds on pushes to `master` and on manual dispatch. It uploads a Pages artifact and deploys with `actions/deploy-pages`. A green local `npm run docs:build` is not a live site.

In the `blueprint-docs` repository settings:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Leave the branch-folder source unset. The workflow is the publisher.
3. The VitePress `base` is `/blueprint-docs/`, which matches a project site at `https://krerapus.github.io/blueprint-docs/`.

The live homepage was fetched on 2026-12-21 and still showed the 2026-12-13 version labels. This pull request updates those labels. It does not merge itself, so the live site stays on the previous deploy until a person merges.
