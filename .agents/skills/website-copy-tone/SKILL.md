---
name: website-copy-tone
description: Write or review copy across daydream.tools: landing pages, documentation, UI empty states, transactional emails, and fictional brand humor. Use when drafting, editing, or auditing any user-facing Daydream text.
---

Reference for Daydream's voice, altitude, dark humor, and anti-slop craft across every public and in-app surface. Pair with daydream-cloud's [DESIGN.md](https://github.com/existential-birds/daydream-cloud/blob/main/DESIGN.md) for visual rules.

## Voice and anti-slop craft

Write plain, dry, direct engineer prose. Use uneven sentence and paragraph lengths, concrete facts, and natural transitions. Sound like a builder explaining why something works in plain speech, not a marketing brochure.

Eliminate synthetic copy tells documented in AI-writing research (Pangram, `WP:AISIGNS`):

- **Skip table stakes.** Omit bare-minimum claims any reader already assumes every serious tool provides (such as "catches real issues instead of noise", "tells you when a review finished", or "finds real vulnerabilities"). Spend words only on what is non-obvious and distinct about Daydream.
- **Drop formulaic contrast templates.** Replace "Most X do [bad thing]. [4-word kicker]. [Product] does [good thing]." and "It's not just X, it's Y" negative parallelisms with plain, direct statements.
- **Break mechanical symmetry.** Avoid uniform 2-sentence micro-header blocks, numbered `01 / 02 / 03` eyebrow labels, symmetric feature-box grids, horizontal divider lines above every item, forced rule-of-three triads, slogan fragments, and em-dash dramatic pivots.
- **Stay factually exact on infrastructure.** Never overclaim "zero third parties" when hardware is rented; state the real security property accurately (running our own inference instead of a closed third-party model API, with dedicated bare-metal deployment where a customer's environment requires it).

## Altitude by surface

- **Landing and marketing pages:** Stay high-level and concrete. Name what Daydream does (agentic AI code review, security scans, property testing) and what sets it apart (verified findings, speed from our own inference, customer-owned trajectories, dedicated bare-metal hosting, open engine vs. managed Cloud), then link to `/how-it-works` and `/docs` for mechanics. Keep the opening viewport ceremonial and place explanatory copy strictly below the `100svh` fold on desktop and mobile.
- **Documentation and `/how-it-works`:** Give exact, grounded operational truth (commands, contracts, failure states, source citations). Keep dry wit light and clear of runnable instructions.
- **Workspace UI, empty states, and emails:** Keep copy brief, calm, and functional so people can act immediately.

## Dark humor across brand touchpoints

Daydream shares one deadpan dark humor across brand touchpoints (fictional company logos, fictional team testimonials, empty states, and occasional dry asides).

- **Register:** Norm Macdonald deadpan understatement meets Tina Fey corporate-engineering earnestness. Pair oddly specific mundane details with quiet corporate or sci-fi catastrophe. Deliver every joke completely straight, with no exclamation marks and no winking at the camera.
- **Clear boundary:** Keep unmistakable fictional comedy visually and structurally separate from factual product claims.
- **Brand fixtures:** Preserve the six fictional companies in the landing logo strip (Hooli, Cyberdyne Systems, ENCOM, Tyrell Corporation, InGen, Omni Consumer Products).

## Layout craft

Follow the [landing poster layout and background](https://github.com/existential-birds/daydream-cloud/blob/main/DESIGN.md#landing). Let the illustrations and the space between them separate the sections.

## Competitive and IP guardrails

- Contrast on engineering substance against generic hosted tools sitting on frontier model APIs. Never mention any competitor brand name anywhere in website copy, code, tests, comments, commits, or PR descriptions.
- State launch capabilities at the outcome level so competitors gain no implementation blueprint. Keep serving internals, model names (outside user-facing coding-agent backends in docs), hardware specs, internal pricing, unpublished benchmarks, and private customer data out of public copy. Customer-owned trajectories are explicitly encouraged to highlight.

## Completion check

Before finishing any copy change, confirm every edited passage meets all five checks:

1. Every claim is non-obvious, accurate, and at the right altitude for its surface (zero table stakes, zero hosting overclaims).
2. Prose reads like a human builder: no LLM contrast templates, uniform micro-header grids, numbered eyebrows, excess divider lines, em-dash pivots, slogan fragments, or forced triads.
3. Any humor is deadpan, understated, and clearly separated from factual claims.
4. Zero competitor brand names and zero leaked internal blueprints.
5. Visual layout and above-the-fold framing honor daydream-cloud's [DESIGN.md](https://github.com/existential-birds/daydream-cloud/blob/main/DESIGN.md).
