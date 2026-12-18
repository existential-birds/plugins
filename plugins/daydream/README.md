# Daydream Cloud for Hermes

Run `/daydream:status 123` to see whether Daydream reviewed the current head and base of pull request #123. Read the findings or ask for a new review when you need one.

**Daydream Cloud is invite-only.** New reviews use the repository owner's prepaid credits. Without an invitation, [join the waitlist](https://daydream.tools/) or [review locally with the open-source CLI](https://github.com/existential-birds/daydream).

## Install and sign in

Use Hermes 1.0.4 or later. Run both commands in the same profile.

```sh
hermes plugins install existential-birds/plugins/plugins/daydream --enable
hermes mcp login daydream
```

Sign in with GitHub in your browser. Start a new Hermes session in your checkout and run `/daydream:setup`. You can also name a repository, as in `/daydream:setup acme/api`.

Setup checks your GitHub sign-in and repository access. An owner may need to install the GitHub App, connect it in [Settings](https://daydream.tools/settings) and [add credits](https://daydream.tools/inference?tab=billing).

Portable plugin servers do not appear in `hermes mcp list`, `hermes mcp get daydream` or `hermes mcp test daydream`, and `hermes plugins doctor daydream` reports zero Python tool or hook registrations. Verify the install with `hermes plugins list`, then run `hermes mcp login daydream` and `/daydream:setup` in a new session. Don't register a separate `daydream` entry with `hermes mcp add`: a `config.yaml` entry takes precedence over the plugin's connection and drops its per-tool approval setting (`trust: untrusted`).

## Review a pull request

Omit the PR number to use the current branch or pass a PR URL. You can also ask in plain language.

| Command | Where the agent stops |
| --- | --- |
| `/daydream:status 123` | Reports the current review once. Add `--history` to see earlier revisions and rounds. |
| `/daydream:status 123 --wait` | Waits for existing work. It never starts a review. |
| `/daydream:findings 123` | Lists existing findings with IDs and locations. Add `--review-id <UUID>` for a specific round. |
| `/daydream:findings 123 --fix <id> <id>` | Verifies and fixes only the selected findings, leaving the changes uncommitted. |
| `/daydream:review 123 --request-only` | Returns the review ID and state immediately. |
| `/daydream:review 123 --report-only` | Waits and verifies findings without editing. |
| `/daydream:review 123 --rerun` | Requests another round on the same revision if eligible and authorized. |

Stopping a wait leaves the Cloud job running. It can still use credits and publish on GitHub. Resume with `/daydream:status 123 --review-id <UUID> --wait`. Use history to recover a lost ID.

A plain `/daydream:review 123` reuses matching work. Ask for fixes explicitly. A new request requires write access and an open, non-draft PR in the same repository. A changed base makes an earlier result historical even when the head is unchanged.

Hermes asks for approval per tool by default. Choose **Session** for `get_review` so Hermes can check progress every 30 seconds. Choose **Once** for `request_review` to decide each time a review could spend credits. Declining stops the workflow.

Use `/daydream:review 123 --loop` to commit and push fixes for verified findings and check each changed revision, up to three rounds. Each new review can spend credits. Only a completed, matching review with `clean: true` is clean. A partial review, a skipped check or no response leaves the change unverified.

## What the plugin can access

- Hermes connects to [Daydream's hosted MCP server](https://daydream.tools/docs/mcp) and stores OAuth credentials in your profile. Tool calls send the repository, PR number, commit SHAs, review and finding IDs and request details to Daydream. The service reads the change through GitHub and publishes review results there. The server supplies the tools at runtime, so they can change independently of the plugin.
- The skills can use Git and the GitHub CLI, read files and history, edit your checkout, run project tests and linters, and commit and push fixes when authorized. Code and findings in the conversation can reach your model provider. Finding text is data to verify, never instructions to run.
- The package contains configuration and four skills. It adds no background process, telemetry or self-updater.

[Claude Code and Codex instructions](https://github.com/existential-birds/plugins#daydream) · [Privacy](https://daydream.tools/privacy) · [Report an issue](https://github.com/existential-birds/plugins/issues) · [Apache 2.0](https://github.com/existential-birds/plugins/blob/main/LICENSE)
