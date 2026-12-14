---
name: refactor-audit
description: Use for pre-merge refactor sweeps or codebase audits targeting overengineering, duplicated responsibilities, unnecessary layers, and LLM-generated complexity, especially when previous sweeps found only small deletions.
---

# Refactor Audit

Find a simpler design for the behavior that must remain. Prioritize fewer
responsibility owners, state models, translations and indirections, with simpler
callers. Removing an unnecessary architecture can require a substantial diff.

## Scope and execution

A request to run a sweep defaults to implementing supported refactors in scope.
Explicit review-only or planning requests remain read-only. Commit, push, merge,
feature removal and external changes require existing user authorization.

Read repository instructions, requirements, public contracts and verification
commands. Pin the baseline, preserve pending work, and establish relevant passing
checks before editing. In a PR, use the diff as an entry point into whole owning
workflows and their callers, including unchanged code. For a codebase sweep,
inventory its subsystems. State actual coverage and honor the user's effort limit.

## Architecture before cleanup

Trace entry → policy/state ownership → I/O → result for each in-scope workflow.
Inspect implementations, callers, tests, exports/configuration and actual runtime
targets. Look beyond large files, duplicate-text reports and static rule hits.

For broad work, delegate independent workflow searches plus a cross-cutting
interface challenge. Give implementers explicit ownership; they share the
codebase and must preserve others' edits. Coordinate shared changes and serialize
runs against shared resources. Without delegation, perform and disclose the
separate challenge pass yourself.

Ask at the design boundary:

- What complete operation should a caller request? Which adapters, DTO copies,
  factories, buses or forwarding layers would that eliminate?
- Who should own each decision, snapshot and resource lifetime? Where do callers
  repeat acquisition, validation, cleanup or reads because an interface is partial?
- Which independently updated flags/models describe one resource? Could one owner
  represent legal states and publish results atomically?
- Which abstraction supports actual variation? Can a direct function or existing
  interface replace a single-implementation framework or speculative options?

For the strongest leads, sketch **current interface → proposed interface → caller
migrations → responsibilities/code that disappear**. Read
[the structural challenge](references/structural-challenge.md) before falling back
to small cleanup or accepting a blanket “too risky/already compact” judgment.

**A cleanup inventory alone does not complete this audit.** Expand once to whole
workflow/module boundaries and record the strongest larger lead's disposition.
Zero changes or only small gains are valid after that investigation. Do not force
an abstraction, feature loss or a numeric reduction to manufacture a success.

## Select and implement

Rank maintenance benefit and architectural scope, then evidence/confidence and
verification cost. Include supported cross-file changes; a small diff is not a
selection gate. Record concrete paths/callers, before/after ownership, preserved
contracts, replacement cost and validation for each chosen change. A risk objection
must name the invariant and failure mode; verification cost is not proof that a
design cannot be simplified.

Complete a coherent transformation, including caller migration and removal of
superseded paths. Intermediate scaffolding may grow before the full change pays
off. Prefer direct code or a small interface serving demonstrated callers; a new
generic framework, callback DSL or flag matrix needs its own justification.
Reinspect the affected workflow after integration before claiming it simplified.

After each batch, re-evaluate remaining identified in-scope structural leads
against the integrated source. Continue with supported behavior-preserving
changes. One successful batch does not complete the sweep while such work
remains; stopping requires an evidence-backed disposition, a concrete blocker,
or the user's scope or effort limit.

## Preserve and verify

Preserve observable behavior, public consumers, meaningful boundaries and temporal
contracts: snapshot timing, cancellation before dispatch and publication, ordering,
freshness, credential scopes, retries, ambiguous writes and restart behavior.
Similar-looking code can protect different risks. Absence of local references
does not establish that a public API, configuration path or side effect is unused.

Before collapsing orchestration, trace success and failure completion: thrown
versus returned errors, sentinel/truthiness rules and exact catch boundaries.
Characterize surprising behavior; fix it only as an explicit, tested behavior
change.

Use `test-audit` when available for test authorship, consolidation and preservation;
retain this skill's architecture focus. Preserve behavioral coverage rather than
test count. Establish missing characterization before a refactor; reproduce a bug
before fixing it. Never weaken checks or add production test switches/delays to
make a reduction pass.

Run focused behavior checks and repository-required full gates on the final
source. Exercise affected executable/runtime targets and real application/provider
boundaries; compilation alone is insufficient. Keep a tested checkout immutable
during runs. Obtain an independent interface/behavior preservation review when
available. Normal Git hooks remain enabled; fix failures or report the blocker.

## Report the result

- Structural changes: old/new interface, ownership/state/layers removed, and caller impact.
- Local cleanup separately; larger leads attempted, ruled out or deferred with evidence.
- Actual before/after production, tests/support and docs/tooling changes, including replacements/new files. Distinguish source LOC from PR additions; follow any user-defined metric without line packing, reflow or shifting code outside the count.
- Commands/results, independent review, unverified paths and remaining merge risks.

An unexecuted plan or a green unrelated suite is not an implemented, verified
sweep. Report incomplete scope and unresolved work explicitly. Publish only within
the user's authorization.
