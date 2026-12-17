# CLI commands

Summarized from the [CLI README](https://github.com/krerapus/agent-harness-blueprint/blob/master/README.md) usage block, plus `switch` and `--depth` from [profiles](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/profiles.md) and [install depths](https://github.com/krerapus/agent-harness-blueprint/blob/master/docs/install-depths.md).

This page is not generated. It was written against a local CLI checkout whose `VERSION` file read `1.7.0` on 2026-12-13. If the README and this page disagree, the README wins.

```text
Usage: blueprint [<command>] [blueprint] [flags]
```

| Command | Role |
|---|---|
| *(none)* / `menu` | Interactive menu on a TTY |
| `install <blueprint>` | Bootstrap the harness and project it into `--target` |
| `install-standards` | Commands and rules only. Default `--target` is the current directory |
| `install-contributor` | Contributor skills for a Blueprint package checkout, after `install` |
| `switch <blueprint>` | Change profile. Removes previous managed extras only |
| `dev …` | Local sandbox: `up`, `install`, `standards`, `sync`, `smoke`, `clean` |
| `update` | Version check, then refresh `HARNESS.md` and managed runtimes |
| `sync` | Re-apply the installed blueprint. Preserves local state |
| `auth …` | One-time GitHub or GitLab login and git identity |
| `rm` / `del` | Remove the blueprint from `--target` |
| `doctor` | Check the package and the target install |
| `assets …` | `list`, `install`, `update`, `doctor` for content packs |

Profiles documented for install: `default`, `engineering`, `product`, `research`.

| Flag | Meaning |
|---|---|
| `--overlay gitlab` | GitLab `glab` command overlay |
| `--runtime NAME` | `cursor`, `claude`, `codex`, or `all` |
| `--skill-mode MODE` | `rebase` (default) or `merge` |
| `--target PATH` | Consumer project root |
| `--depth NAME` | `standards`, `harness`, or `custom` |
| `--components LIST` | With `--depth custom`: `standard`, `skill`, `workflow`, `memory` |
| `--seed` | Research vault seed on a custom install |
| `--dry-run` | Print actions, write nothing |
| `--force` | Overwrite unmanaged files. Required for non-interactive `rm` / `del` |

`clean --force --target …` removes leftover `*.blueprint-backup.*` files. That subcommand is named in the README troubleshooting table.
