---
name: prepare-implement
description: Prepare an issue or spec for a new implementation session by checking out a working branch, gathering context with subagents, and generating an implementation prompt.
---

# Prepare Implement

Prepare the requested work for a fresh session. Finish with a copyable
implementation prompt that includes an explicit `/goal` and instructions to use
subagents. Use `$implement` when the local skill is installed.
Implementation belongs to the new session; preparation ends after the branch and
handoff are ready. Create additional artifacts only when the user requests them.

## Gather the source and establish the branch

- Read the full issue/spec and comments from GitHub Issues for
  `existential-birds/plugins` (or the linked `existential-birds/daydream-cloud` issue).
  Read repository `AGENTS.md` and its task-relevant referenced guidance, and the
  local `implement` skill when installed. Upstream skills are ignored in this
  repo; make the handoff executable even when that skill is absent. Resolve
  linked prerequisites and amendments that affect scope. Treat the source as
  authoritative; distinguish
  stale linked requirements from explicit superseding decisions.
- Inspect the current branch, HEAD, worktree status, and remote. Preserve existing
  edits and record them in the handoff. Create and check out a descriptive branch
  using the repository convention and issue number when available. Use the base
  requested by the user, otherwise the current checkout; record its exact SHA.
  Fetch when establishing a requested remote base, and report the actual base.
  If the requested branch already exists, inspect it and choose a unique name or
  use it when the user intended to resume that work.
- Confirm the checked-out branch before gathering implementation context. Never
  bypass Git hooks when an authorized action runs them.
- Read `CONTRIBUTING.md` for the development and verification workflow. For
  changes to how a plugin talks to Daydream Cloud, read the MCP contract that
  `AGENTS.md` links.

## Fan out context gathering

Use subagents for distinct, bounded, read-only investigations. Split by the work's
actual seams, such as runtime/contracts, consumers/architecture, and tests/fixtures.
Give each agent the source reference and repository guidance. Request concrete
paths and symbols, preserved invariants, dependencies, public test seams,
regeneration commands, and risks. They must leave implementation and file edits
to the next session.

Collect every agent's findings and reconcile shared contracts before writing the
prompt. Verify unresolved conflicts with focused reads. Identify one owner for
shared schemas, test harnesses, or generated fixtures so the implementation fan-out
does not create overlapping edits. Record checks actually run; gathering context
does not establish passing tests.

## Generate the new-session prompt

Return the branch, source reference, and one self-contained, copyable prompt.
Always include:

- `$implement` when installed (otherwise explicit implementation instructions)
  and `/goal Deliver a merge-ready PR for ...`, with the actual issue
  and desired behavior. If the user specifies another outcome, use that outcome
  in `/goal`. Define merge-ready as completed acceptance criteria, green applicable
  checks, reviewed/fixed findings, signed hook-enabled commits, a pushed branch,
  an open ready-for-review PR, and passing required CI for the latest PR HEAD.
  The default goal ends before merging.
- Repository path, prepared branch, exact baseline SHA, and any existing edits.
  Tell the new session to confirm state and continue on that branch, preserve
  existing edits, and exclude unrelated pre-existing changes from its commits.
- The authoritative issue/spec, amendments and scope boundaries, and the
  non-obvious context gathered by agents. Reference the complete source instead
  of copying every acceptance criterion. Include retained negative and privacy
  guarantees where broad deletions could weaken them.
- Explicit instructions to use worker subagents with disjoint file/module
  ownership, coordinate shared contracts first, and delegate an independent
  read-only review. Tell every worker that others are editing the codebase and
  to accommodate their changes without reverting them. Tailor proposed work
  lanes to the gathered context; leave integration and shared files to one owner.
- The verification gate: `make verify` (also the pre-push hook) validates every
  manifest and skill with `claude plugin validate` and installs each plugin
  with the Codex CLI. Report that local validation separately from a live sign-in or
  review against daydream.tools. Use `$code-review` when installed, otherwise an
  independent standards/spec review; fix findings and repeat checks when
  subsequent changes warrant them.
- Completion instructions to stage related paths explicitly, sign Conventional
  Commits with normal hooks enabled, push, use the repository PR guidance, link
  the issue, and inspect required CI on the latest HEAD. Read
  `.github/pull_request_template.md` for the PR and `CONTRIBUTING.md` for notable
  changelog updates. Keep the pre-push hook enabled. Report actual failures,
  skips or disabled CI without claiming checks passed. Do not invent commands or suppress verification failures.

Preparation itself does not launch the next session, implement the issue, or
publish a PR. In the returned prompt, make the next session's goal and subagent
directions explicit even when the source ticket already mentions them.
