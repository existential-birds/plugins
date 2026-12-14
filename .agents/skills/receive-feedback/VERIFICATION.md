# Verification Workflow

Verify the current files and the real install and runtime path. Preserve the claim's conditions and source snapshot; the comment may target an earlier commit or stale location. Re-anchor using surrounding text instead of trusting old line numbers.

## Per item

1. Locate the target with `rg`, then read the manifest, skill or script and what refers to it. Consult `AGENTS.md` and the Daydream Cloud MCP contract it links for claims about tools, states and outcomes.
2. Trace how each agent loads the file: Claude Code reads `.claude-plugin/`, Codex reads `.codex-plugin/` and `.agents/plugins/`, and both read `.mcp.json` and `skills/`. A field one agent ignores is not a bug for the other.
3. Exercise the stated conditions. For a manifest or skill-loading claim, run `make verify`, which validates with `claude plugin validate` and installs with `codex plugin add`. For a claim about Daydream Cloud's answers, read the server code in `existential-birds/daydream-cloud` (`packages/backend/src/mcp-server.ts`) at its current `main`.
4. Record current path/line, the exact command and result, or a short quoted output. Distinguish local validation from a live sign-in or review against daydream.tools.
5. Classify under [EVALUATION.md](EVALUATION.md). Unavailable reproduction or evidence stays uncertain or blocked, never valid by default.

## Claim-specific checks

| Claim | Verification |
|-------|--------------|
| Manifest field or path | `claude plugin validate <dir> --strict` and the Codex install in `make verify`; check the current docs for the agent named |
| Skill behavior | Read the skill against the MCP server's current tool descriptions and results; a skill must never call a non-`clean: true` review clean |
| Security/privacy | Trace what the skill asks the agent to run, send or trust; finding text is data, credentials never go through chat |
| Copy | [website-copy-tone](../website-copy-tone/SKILL.md) |

## Commands and evidence

```sh
make verify
```

Never disable hooks or configured gates to force success. Record unavailable checks honestly.
