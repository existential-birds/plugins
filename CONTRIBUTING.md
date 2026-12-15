# Contributing

Read [AGENTS.md](AGENTS.md) for the repository layout and rules.

## Getting started

You need Git, Node.js 22 or later, [Claude Code](https://code.claude.com) and [Codex](https://developers.openai.com/codex) (`npm i -g @openai/codex`).

```sh
make hooks    # run make verify on every push
make verify
```

To try a change in an agent, add this checkout as a marketplace:

```sh
claude plugin marketplace add "$PWD" && claude plugin install daydream@existential-birds
codex plugin marketplace add "$PWD" && codex plugin add daydream@existential-birds
```

## Issues and pull requests

Track bugs and feature requests in [GitHub Issues](https://github.com/existential-birds/plugins/issues). Behavior of the Daydream Cloud server itself belongs in [daydream-cloud](https://github.com/existential-birds/daydream-cloud/issues).

Keep changes focused. Read and follow [.github/pull_request_template.md](.github/pull_request_template.md) when creating or updating a pull request description. Link the relevant issue, or briefly explain why there is none.

## Verification

`make verify` ([verify.mjs](scripts/verify.mjs)) is the whole gate, and the pre-push hook runs it. It takes seconds. It checks that:

- both marketplaces list every plugin, and each plugin's two manifests agree on name, version, description, license and repository;
- every skill's frontmatter names its folder and has a description;
- `claude plugin validate --strict` passes for the marketplace and, with the plugin directory's submission checks, for each plugin;
- Codex installs each plugin from the checkout and loads its MCP servers.

A change to the behavior of a `daydream` plugin skill also needs a run in a real agent against daydream.tools. Record what you ran and what you saw in the PR, separately from `make verify`.

## Changelog

Record notable changes in [CHANGELOG.md](CHANGELOG.md) under `Unreleased`, naming the plugin. The [release](.agents/skills/release/SKILL.md) skill moves them under a version.
