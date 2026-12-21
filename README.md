# blueprint-docs

Documentation portal for Blueprint. Concepts and the map of the ecosystem live here. The CLI, packs, and Homebrew Formula stay in their own repositories.

| Repo | Role |
|---|---|
| [agent-harness-blueprint](https://github.com/krerapus/agent-harness-blueprint) | CLI and projection |
| [assets-blueprint](https://github.com/krerapus/assets-blueprint) | Skills, commands, rules, templates |
| [homebrew-blueprint](https://github.com/krerapus/homebrew-blueprint) | Formula |

## Develop

```bash
npm install
npm run docs:dev
```

The site `base` is `/blueprint-docs/`, so the dev server is at `http://localhost:5173/blueprint-docs/`.

```bash
npm run docs:build
npm run docs:preview
```

## GitHub Pages

Workflow: `.github/workflows/deploy.yml`. It runs on pushes to `master` and on manual dispatch. It builds with `npm run docs:build`, uploads the artifact from `.vitepress/dist`, and deploys with GitHub's Pages actions.

Repository settings:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Do not also set a branch folder as the source.

The published URL for this project site is `https://krerapus.github.io/blueprint-docs/`.

## Versions

`versions.yaml` records the CLI GitHub Release, core pack release, and Homebrew Formula, each with its source. It is not a compatibility certificate. Per-release notes live under `docs/releases/`. See `docs/releases/index.md`.
