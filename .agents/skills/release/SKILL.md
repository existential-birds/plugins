---
name: release
description: Release a new version of a plugin in existential-birds/plugins from the latest main - bump all manifests, date the changelog, tag and publish. Use when asked to release a plugin.
---

# Release a plugin

Invoking this skill to release authorizes the release commit, a direct push to `main`, the tag push and the GitHub release. Choose the version yourself and publish once `make verify` passes. Editing this skill does not request a release.

Claude Code and Codex install what is on the default branch. A plugin's `version` pins users to that version until it changes, so a change ships to users only when its version is bumped.

1. **Start from latest main.** `git fetch origin main --tags`, then work in a fresh worktree at `origin/main` (`git worktree add --detach <tmp> origin/main`) so the caller's branch is untouched.
2. **Choose the version.** Read `CHANGELOG.md` under `Unreleased` and the diff since the plugin's last tag (`<plugin>--vX.Y.Z`). Bump SemVer: minor for new skills or behavior during `0.y.z`, patch for fixes and wording. Nothing notable since the last tag is a blocker.
3. **Prepare.** Set `version` in `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json` and `plugin.json` under `plugins/<plugin>/`. Move the `Unreleased` entries for that plugin under `## [<plugin> X.Y.Z] - YYYY-MM-DD` and update the compare links. Run `make verify`.
4. **Publish.** Commit `Release <plugin> X.Y.Z` with hooks enabled, push to `main`, then tag it with `claude plugin tag plugins/<plugin> --push` (creates `<plugin>--vX.Y.Z` after checking the manifest and marketplace entry agree), then `gh release create <plugin>--vX.Y.Z --notes-file <the changelog section>`.
5. **Confirm.** `claude plugin marketplace update existential-birds && claude plugin update daydream@existential-birds` and `codex plugin marketplace upgrade existential-birds` show the new version. Report the tag, release URL and the version both CLIs installed.

If a step fails after the push, fix forward with a new patch version; never move or delete a published tag.
