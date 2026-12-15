# Contributing

Read [AGENTS.md](AGENTS.md) for the repository layout and rules.

## Getting started

You need Git, Node.js 22 or later, [Claude Code](https://code.claude.com), [Codex](https://developers.openai.com/codex) (`npm i -g @openai/codex`) and [Hermes](https://hermesagent.com/) 1.0.4 or later.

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

- both marketplaces list every plugin, and each plugin's three manifests agree on name, version, description, license and repository;
- every skill's frontmatter names its folder and has a description;
- `claude plugin validate --strict` passes for the marketplace and, with the plugin directory's submission checks, for each plugin;
- Codex installs each plugin from the checkout and loads its MCP servers.
- Hermes validates each portable plugin without warnings. Daydream has all four skills, the same hosted server across clients and per-tool approval in Hermes.

A change to the behavior of a `daydream` plugin skill also needs a run in a real agent against daydream.tools. Record what you ran and what you saw in the PR, separately from `make verify`.

Test a committed change in a fresh Hermes profile without a separately configured `daydream` server. From the repository root, run the following commands.

```sh
hermes plugins install "file://$PWD#plugins/daydream" --ref "$(git rev-parse HEAD)" --enable
hermes mcp login daydream
```

Start a new session. Run `/daydream:setup owner/repo`, `/daydream:status --history`, `/daydream:status --wait`, `/daydream:findings` and `/daydream:review --request-only` on a PR with an existing review. Confirm both commits and the ID match and no second review starts. On an unreviewed PR, decline `request_review` and check that the agent stops. Only approve a new review if you intend to spend credits.

## Hermes Marketplace

Hold submission while Cloud is invite-only. The [plugin README](plugins/daydream/README.md) becomes the listing. When access changes, update the README and catalog disclosure together. From a clean checkout of the public commit to list, prepare the [catalog entry](https://hermesagent.com/docs/developer-guide/plugins/catalog-submission) locally.

```sh
draft=$(mktemp -d)
node scripts/hermes-catalog.mjs > "$draft/daydream.yaml"
hermes plugins validate plugins/daydream --install-deps --catalog-entry "$draft/daydream.yaml"
```

An owner or major contributor submits only `plugin-catalog/daydream.yaml` to `NousResearch/hermes-agent`. Include the README disclosures and observed sign-in and review results in the PR. Each update needs a new reviewed commit pin.

## Changelog

Record notable changes in [CHANGELOG.md](CHANGELOG.md) under `Unreleased`, naming the plugin. The [release](.agents/skills/release/SKILL.md) skill moves them under a version. On main, [Publish plugin releases](.github/workflows/releases.yml) publishes the tag and GitHub Release from the dated changelog section. Run the workflow manually on main to reconcile missing releases. It never moves a tag.
