# Changelog

Notable changes to the plugins in this marketplace are recorded here for users and contributors.

Entries follow [Keep a Changelog 1.0.0](https://keepachangelog.com/en/1.0.0/).
Plugin versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html) and are tagged `<plugin>--vX.Y.Z`.

## [Unreleased]

## [daydream 0.2.1] - 2026-12-17

### Added

- `setup` explains API key sign-in for CI and sessions without a browser, and passes on the `credits_available` readiness check and each check's fix link (daydream-cloud [#819](https://github.com/existential-birds/daydream-cloud/issues/819), [#820](https://github.com/existential-birds/daydream-cloud/issues/820)).
- `setup` includes sign-in instructions for Antigravity and other MCP clients (such as OpenCode and Pi), and notes `--no-browser` for Claude Code and Codex over SSH ([#12](https://github.com/existential-birds/plugins/issues/12)).
- `README.md` documents `claude mcp login plugin:daydream:daydream`, `--no-browser` for SSH sign-in, and install instructions for Antigravity, OpenCode and Pi; `plugins/daydream/README.md` explains why Hermes portable plugin servers do not appear in `hermes mcp list`/`get`/`test` and warns against shadowing them with `hermes mcp add` ([#12](https://github.com/existential-birds/plugins/issues/12)).

## [daydream 0.2.0] - 2026-12-15

### Added

- Daydream `status` reads a review, waits, resumes by ID or lists history. Stopping a wait leaves the Cloud job running ([#5](https://github.com/existential-birds/plugins/issues/5)).
- Daydream `findings` reads results by page or ID. Use `--fix` to verify and fix only selected findings ([#8](https://github.com/existential-birds/plugins/issues/8)).
- Daydream `review` supports `--request-only`, `--report-only` and explicit, eligible `--rerun` requests ([#7](https://github.com/existential-birds/plugins/issues/7), [#9](https://github.com/existential-birds/plugins/issues/9)).
- Each new plugin version on main gets a matching GitHub tag and Release.
- Daydream for Hermes. Install from GitHub, sign in with OAuth, then use `/daydream:setup` and `/daydream:review`. Hermes asks for approval before a new review can spend credits.
- Repository workflow shared with the other Existential Birds repositories: `AGENTS.md`, `CONTRIBUTING.md`, a PR template, issue templates, a pre-push hook running `make verify`, and the `pr`, `pr-feedback`, `receive-feedback`, `prepare-implement`, `refactor-audit` and `website-copy-tone` agent skills.
- A `release` agent skill that bumps the plugin manifests, dates the changelog and tags `<plugin>--vX.Y.Z`.

### Fixed

- Daydream checks both head and base and follows the same review ID across retries, polling and findings ([#6](https://github.com/existential-birds/plugins/issues/6)).
- Daydream review stops when a tool call is denied or the existing review can't be read. Only a successful lookup with no review can lead to a new paid request.

## [daydream 0.1.1] - 2026-12-15

### Fixed

- `setup` and `review` no longer stall before the first sign-in. When the `daydream` server isn't signed in, its tools don't exist, so `setup` now tells the person how to start sign-in in Claude Code (`/mcp` → **plugin:daydream:daydream** → **Authenticate**) or Codex (`codex mcp login daydream`) and stops.

## [daydream 0.1.0] - 2026-12-14

### Added

- The `daydream` plugin for Claude Code and Codex. It bundles the Daydream Cloud MCP server (`https://daydream.tools/mcp`, OAuth sign-in), a `review` skill that requests a review of the pull request's pushed head, waits for the result, verifies each finding and fixes the confirmed ones, and a `setup` skill for sign-in, the GitHub App and credits ([daydream-cloud#193](https://github.com/existential-birds/daydream-cloud/issues/193)).

[Unreleased]: https://github.com/existential-birds/plugins/compare/daydream--v0.2.1...main
[daydream 0.2.1]: https://github.com/existential-birds/plugins/releases/tag/daydream--v0.2.1
[daydream 0.2.0]: https://github.com/existential-birds/plugins/releases/tag/daydream--v0.2.0
[daydream 0.1.1]: https://github.com/existential-birds/plugins/releases/tag/daydream--v0.1.1
[daydream 0.1.0]: https://github.com/existential-birds/plugins/releases/tag/daydream--v0.1.0
