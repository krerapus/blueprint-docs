# Releases

This portal does not copy changelogs. Release notes stay in each repo. Phase 1 does not aggregate GitHub Releases.

## Where notes live

| Line | Read |
|---|---|
| CLI | [agent-harness-blueprint releases](https://github.com/krerapus/agent-harness-blueprint/releases) and `CHANGELOG.md` in that repo |
| Packs | [assets-blueprint releases](https://github.com/krerapus/assets-blueprint/releases) and `CHANGELOG.md` |
| Homebrew | [homebrew-blueprint](https://github.com/krerapus/homebrew-blueprint) `CHANGELOG.md`. The Formula tracks a CLI release tarball. It is not a separate product version |

Runbooks: [release.md](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/release.md), [release workflow](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/release-workflow.md), [Homebrew bump](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/homebrew.md), [assets release workflow](https://github.com/krerapus/assets-blueprint/blob/master/docs/release-workflow.md).

## Versions inspected here

These values were read from local files on **2026-12-13**. They are not a compatibility test, and they were not taken from the GitHub Releases API. The same table is in `versions.yaml` at the root of this repository.

| Component | Version | What the file is |
|---|---|---|
| CLI | 1.7.0 | `agent-harness-blueprint/VERSION` |
| Core pack | 1.5.7 | `assets-blueprint/catalog.yaml` |
| Homebrew Formula | 1.5.0 | `Formula/blueprint.rb`, URLs for CLI release `v1.5.0` |

The core pack declares `cli_compat: >=1.4.0 <2.0.0`. That range includes CLI 1.7.0 on paper. This site did not run `blueprint doctor` across those versions.

Other packs in the same catalog file: `prompts`, `memories`, and `examples` at **1.4.0**, with the same `cli_compat` string.

## Breaking changes

Read the `[Unreleased]` and tagged sections of each changelog. Do not treat this page as the list. A Formula bump that still says 1.5.0 while the CLI `VERSION` file says 1.7.0 means the tap has not picked up that CLI commit yet, or the local CLI file is ahead of the last release. Check the release page before you tell someone to upgrade.

## GitHub Pages for this site

The workflow `.github/workflows/deploy.yml` builds on pushes to `master` and on manual dispatch. It uploads a Pages artifact and deploys with `actions/deploy-pages`. A green local `npm run docs:build` is not a live site.

In the `blueprint-docs` repository settings:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Leave the branch-folder source unset. The workflow is the publisher.
3. The VitePress `base` is `/blueprint-docs/`, which matches a project site at `https://krerapus.github.io/blueprint-docs/`.

This documentation pass did not trigger that workflow and does not claim the site is deployed.
