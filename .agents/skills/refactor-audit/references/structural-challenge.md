# Structural challenge

Use when initial findings are local deletions, a promising change is dismissed
as risky, or a proposed abstraction may relocate complexity. Re-read the strongest
lead through its real callers before deciding. Investigate rather than assuming
every example below needs a change.

## Redraw the interface

Start from the caller's desired outcome. Write a small before/after call sketch
and trace what it would let you delete across the workflow.

| Lead | Question to answer from source |
| --- | --- |
| Orchestrator → manager → one-entry strategy → adapter | Which layer adds policy, variation, isolation or a real public contract? Can the operation own the rest directly? |
| Several DTOs/envelopes for one value | Which representation changes meaning or snapshots mutable input? Keep that guarantee while removing identity translations. |
| Helpers that force a follow-up query | Can the authoritative operation return its committed result/version instead of making callers reconstruct it? |
| Repeated resource setup and cleanup | Can one scoped operation/handle own acquisition, validation, disposal and failure cleanup? |
| Several effects, status flags and counters | Which transitions need independent state? Can one resource owner make invalid combinations and stale publication impossible? |
| Similar policy-specific implementations | What algorithm is actually shared, and which policy differences must remain explicit? |
| Registries, flags, plug-ins, factories | Which callers use each variation, including public/package/CLI/configuration consumers and dynamic registration? |

Inspect complete chains, including unchanged code and callers outside the measured
production directory. Broad source/duplication tools can locate leads; unsupported
languages and generated code cannot silently stand in for examined coverage.

## Challenge the replacement

- Count the whole replacement plus migrated callers. What concept, decision owner,
  state or maintenance path disappears? Moving it behind a helper is insufficient.
- Could an existing interface or plain function do the job? A helper serving
  actual repeated mechanics can be useful; inheritance/configuration/codegen is
  not earned just because several snippets look similar.
- Does a consumer still need to coordinate the same partial results or flags?
  If so, the interface probably remains at the wrong level.
- Does the claimed reduction come from formatting, documentation, renames or
  excluded files while runtime complexity is unchanged? Report those separately.

## Prove necessary differences

Before merging checks or pipelines, name what would break if they shared one
implementation. Examples include pre/post-I/O authority, a snapshot taken before
an `await`, a retryable read versus an uncertain accepted mutation, UI/private
state across hide/return, or compiled versus standalone runtime support.

Propose an interface that preserves those obligations, then test the affected
boundary. If the obligations genuinely prevent simplification, retain the code
and record the evidence. “Security code,” “one caller,” “tests pass,” “too many
files,” “might be risky,” and a small LOC estimate are starting observations,
not dispositions by themselves.

## Earn the stopping decision

Re-evaluate identified leads after each implemented, verified batch. Continue
supported in-scope transformations; one successful batch is not a stopping rule.
Give each remaining structural lead an evidence-backed disposition: unnecessary,
unsupported, blocked, or outside the user's scope or effort limit. If a limit
stops discovery, say which workflows remain unexamined. Small cleanup can follow
this pass; neither a deletion list nor a quota of findings substitutes for it.
