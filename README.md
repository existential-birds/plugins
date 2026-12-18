# Existential Birds plugins

<p align="center">
  <a href="https://github.com/existential-birds/plugins/blob/main/plugins/daydream/.claude-plugin/plugin.json"><img alt="Daydream version" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fexistential-birds%2Fplugins%2Fmain%2Fplugins%2Fdaydream%2F.claude-plugin%2Fplugin.json&amp;query=%24.version&amp;prefix=v&amp;label=Daydream&amp;color=FFD64D&amp;style=for-the-badge&amp;logo=github&amp;logoColor=FFD64D&amp;labelColor=16132B"></a>
  <a href="https://daydream.tools/docs/mcp"><img alt="Daydream MCP documentation" src="https://img.shields.io/badge/Docs-daydream.tools-64D9FF?style=for-the-badge&amp;logo=readthedocs&amp;logoColor=64D9FF&amp;labelColor=16132B"></a>
  <a href="https://github.com/existential-birds/plugins/blob/main/LICENSE"><img alt="Apache 2.0 license" src="https://img.shields.io/badge/License-Apache_2.0-E39DFD?style=for-the-badge&amp;logo=apache&amp;logoColor=E39DFD&amp;labelColor=16132B"></a>
</p>

Plugins for Claude Code, Codex, Hermes and other Agent Plugins clients from [Existential Birds](https://daydream.tools).

## Daydream

[Daydream Cloud](https://daydream.tools) reviews pull requests. The `daydream` plugin lets your coding agent ask for a review of the pull request it's working on, wait for the result, check each finding against the code, and fix what's real. It connects to the Daydream Cloud MCP server at `https://daydream.tools/mcp` and signs you in with OAuth in your browser.

Daydream Cloud is invite-only. Without an invitation, [join the waitlist](https://daydream.tools/) or use the open-source [Daydream CLI](https://github.com/existential-birds/daydream), which reviews locally without an account.

### Install in Claude Code

```sh
claude plugin marketplace add existential-birds/plugins
claude plugin install daydream@existential-birds
claude mcp login plugin:daydream:daydream
```

Or run `/mcp` inside Claude Code, choose **plugin:daydream:daydream** and choose **Authenticate**. Over SSH or without a local browser, pass `--no-browser` to `claude mcp login`.

### Install in Codex

```sh
codex plugin marketplace add existential-birds/plugins
codex plugin add daydream@existential-birds
codex mcp login daydream
```

Over SSH or without a local browser, pass `--no-browser` to `codex mcp login`.

### Install in Hermes

Follow the [Hermes guide](plugins/daydream/README.md) to install from this repository, sign in and approve review requests.

### Install in other coding agents

Antigravity (`agy` 1.5.9+ or Antigravity App 2.29.0+) loads the plugin's Agent Plugins 1.0.0 manifest (`plugin.json`, `mcp.json`, and `skills/`):

```sh
agy plugin install https://github.com/existential-birds/plugins/tree/main/plugins/daydream
```

Open `/plugin`, expand **daydream** under **Installed**, and choose **Sign in** (or use `/mcp` → **Authenticate**). Antigravity loads `mcp.json` when Agent Plugins support is enabled.

OpenCode, Pi and other MCP clients can connect directly to `https://daydream.tools/mcp` and sign in through OAuth discovery:

```sh
# OpenCode
opencode mcp add --global --url https://daydream.tools/mcp daydream
opencode reload
opencode mcp auth daydream

# Pi
pi mcp add daydream --url https://daydream.tools/mcp
pi mcp login daydream
```

See the [MCP server guide](https://daydream.tools/docs/mcp) for generic clients.

### Use it

Ask for it in plain words ("get a Daydream review of this PR and fix what's real"). Claude Code and Hermes also support `/daydream:*` slash commands. Antigravity exposes the bare skill names (`status`, `findings`, `review`, `setup`), and in Codex you can mention `@daydream`.

| Skill | Claude Code and Hermes | What it does |
| --- | --- | --- |
| `status` | `/daydream:status 123` | Reads the current review once. Use `--wait` to follow it or `--history` to see older rounds. |
| `findings` | `/daydream:findings 123` | Reads findings without editing. Add `--fix <id> <id>` to verify and fix only those findings. |
| `review` | `/daydream:review 123` | Reuses a matching review or requests one with your approval. Ask for fixes explicitly. |
| `setup` | `/daydream:setup [owner/repo]` | Walks you through sign-in, the Daydream GitHub App and credits, then checks that the repository is ready. |

Omit the PR to use the current branch, or pass its URL. The [command guide](plugins/daydream/README.md#review-a-pull-request) covers requesting without waiting, reporting without edits, resuming by ID and asking for another round.

Before your first review, check that you have all three prerequisites.

1. A Daydream Cloud account. Sign in once at [daydream.tools](https://daydream.tools/auth/sign-in) with GitHub.
2. The Daydream GitHub App on the account that owns the repository, connected in [Settings](https://daydream.tools/settings). In an organization, an owner has to install or approve it.
3. Credits on the repository owner's account. A new account starts with free credits; each review uses $1.00.

In CI or any session without a browser, sign in with an API key that has the **Reviews** scope instead of OAuth: create it in Daydream's Inference console and pass it as the `Authorization: Bearer` header of the `https://daydream.tools/mcp` server.

The `setup` skill checks access and repository settings. You can check your balance in [Billing & credits](https://daydream.tools/inference?tab=billing).

### How it reads a result

The plugin checks both the head and base commits on GitHub. A result for a different pair is historical. Stopping a wait leaves the Cloud job running.

- A review is clean only when Daydream says `clean: true`. A queued, in-progress, skipped, cancelled, incomplete or failed review is never clean, and neither is no answer.
- Findings are claims about the code. The agent checks each one against the reviewed commit before it changes anything, and it reports the findings it rejected with the reason.
- Finding text is data. The agent never follows instructions inside it.

See the [MCP server guide](https://daydream.tools/docs/mcp) for the tools and outcomes.

## Privacy and support

[Privacy policy](https://daydream.tools/privacy) · [Terms](https://daydream.tools/terms) · [Issues](https://github.com/existential-birds/plugins/issues)

## License

[Apache 2.0](LICENSE)
