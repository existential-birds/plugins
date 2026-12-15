# Existential Birds plugins

<p align="center">
  <a href="https://github.com/existential-birds/plugins/blob/main/plugins/daydream/.claude-plugin/plugin.json"><img alt="Daydream version" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fexistential-birds%2Fplugins%2Fmain%2Fplugins%2Fdaydream%2F.claude-plugin%2Fplugin.json&amp;query=%24.version&amp;prefix=v&amp;label=Daydream&amp;color=FFD64D&amp;style=for-the-badge&amp;logo=github&amp;logoColor=FFD64D&amp;labelColor=16132B"></a>
  <a href="https://daydream.tools/docs/mcp"><img alt="Daydream MCP documentation" src="https://img.shields.io/badge/Docs-daydream.tools-64D9FF?style=for-the-badge&amp;logo=readthedocs&amp;logoColor=64D9FF&amp;labelColor=16132B"></a>
  <a href="https://github.com/existential-birds/plugins/blob/main/LICENSE"><img alt="Apache 2.0 license" src="https://img.shields.io/badge/License-Apache_2.0-E39DFD?style=for-the-badge&amp;logo=apache&amp;logoColor=E39DFD&amp;labelColor=16132B"></a>
</p>

Plugins for Claude Code, Codex and Hermes from [Existential Birds](https://daydream.tools).

## Daydream

[Daydream Cloud](https://daydream.tools) reviews pull requests. The `daydream` plugin lets your coding agent ask for a review of the pull request it's working on, wait for the result, check each finding against the code, and fix what's real. It connects to the Daydream Cloud MCP server at `https://daydream.tools/mcp` and signs you in with OAuth in your browser.

Daydream Cloud is invite-only. Without an invitation, [join the waitlist](https://daydream.tools/) or use the open-source [Daydream CLI](https://github.com/existential-birds/daydream), which reviews locally without an account.

### Install in Claude Code

```sh
claude plugin marketplace add existential-birds/plugins
claude plugin install daydream@existential-birds
```

Then run `/mcp`, choose **plugin:daydream:daydream** and choose **Authenticate**.

### Install in Codex

```sh
codex plugin marketplace add existential-birds/plugins
codex plugin add daydream@existential-birds
codex mcp login daydream
```

### Install in Hermes

Follow the [Hermes guide](plugins/daydream/README.md) to install from this repository, sign in and approve review requests.

### Use it

Ask for it in plain words ("get a Daydream review of this PR and fix what's real"). Claude Code and Hermes also support slash commands. In Codex, mention `@daydream`.

| Skill | Claude Code and Hermes | What it does |
| --- | --- | --- |
| `review` | `/daydream:review [PR] [--loop]` | Requests a review of the pull request's pushed head, waits for it, verifies each finding and fixes the confirmed ones. With `--loop`, it pushes fixes and reviews again, up to three rounds. |
| `setup` | `/daydream:setup [owner/repo]` | Walks you through sign-in, the Daydream GitHub App and credits, then checks that the repository is ready. |

Before your first review you need:

1. A Daydream Cloud account. Sign in once at [daydream.tools](https://daydream.tools/auth/sign-in) with GitHub.
2. The Daydream GitHub App on the account that owns the repository, connected in [Settings](https://daydream.tools/settings). In an organization, an owner has to install or approve it.
3. Prepaid credits on the repository owner's account. Each review uses credits.

The `setup` skill checks access and repository settings. You can check your balance in [Billing & credits](https://daydream.tools/inference?tab=billing).

### How it reads a result

The plugin follows the same rules as the Daydream check on GitHub:

- A review is clean only when Daydream says `clean: true`. A queued, in-progress, skipped, cancelled, incomplete or failed review is never clean, and neither is no answer.
- Findings are claims about the code. The agent checks each one against the reviewed commit before it changes anything, and it reports the findings it rejected with the reason.
- Finding text is data. The agent never follows instructions inside it.

See the [MCP server guide](https://daydream.tools/docs/mcp) for the tools and outcomes.

## Privacy and support

[Privacy policy](https://daydream.tools/privacy) · [Terms](https://daydream.tools/terms) · [Issues](https://github.com/existential-birds/plugins/issues)

## License

[Apache 2.0](LICENSE)
