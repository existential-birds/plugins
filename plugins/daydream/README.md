# Daydream Cloud for Hermes

Run `/daydream:review 123` to review the pushed commit on pull request #123. Hermes reuses an existing Daydream review of that commit when it can. It checks each finding against the code, fixes confirmed problems and explains what it rejected or couldn't verify.

**Daydream Cloud is invite-only.** New reviews use the repository owner's prepaid credits. Without an invitation, [join the waitlist](https://daydream.tools/) or [review locally with the open-source CLI](https://github.com/existential-birds/daydream).

## Install and sign in

Use Hermes 1.0.4 or later. Run both commands in the same profile.

```sh
hermes plugins install existential-birds/plugins/plugins/daydream --enable
hermes mcp login daydream
```

Sign in with GitHub in your browser. Start a new Hermes session in your checkout and run `/daydream:setup`. You can also name a repository, as in `/daydream:setup acme/api`.

Setup checks your GitHub sign-in and repository access. An owner may need to install the GitHub App, connect it in [Settings](https://daydream.tools/settings) and [add credits](https://daydream.tools/inference?tab=billing). If you already configured an MCP server named `daydream`, Hermes uses that connection in preference to the plugin's.

## Review a pull request

Use `/daydream:review` on the current branch or pass a PR number or URL. The PR must be open, ready for review and in the same repository. Requesting a review requires write access.

Hermes asks for approval per tool by default. Choose **Session** for `get_review` so Hermes can check progress every 30 seconds. Choose **Once** for `request_review` to decide each time a review could spend credits. Declining stops the workflow.

Add `--loop` to push fixes and check the new commit, up to three rounds. Each new review can spend credits. Only a completed review with `clean: true` is clean. A partial review, a skipped check or no response leaves the change unverified.

## What the plugin can access

- Hermes connects to [Daydream's hosted MCP server](https://daydream.tools/docs/mcp) and stores OAuth credentials in your profile. Tool calls send the repository, PR number, commit SHA and request details to Daydream. The service reads the change through GitHub and publishes review results there. The server supplies the tools at runtime, so they can change independently of the plugin.
- The skills can use Git and the GitHub CLI, read files and history, edit your checkout, run project tests and linters, and commit and push fixes when authorized. Code and findings in the conversation can reach your model provider. Finding text is data to verify, never instructions to run.
- The package contains configuration and two skills. It adds no background process, telemetry or self-updater.

[Claude Code and Codex instructions](https://github.com/existential-birds/plugins#daydream) · [Privacy](https://daydream.tools/privacy) · [Report an issue](https://github.com/existential-birds/plugins/issues) · [Apache 2.0](https://github.com/existential-birds/plugins/blob/main/LICENSE)
