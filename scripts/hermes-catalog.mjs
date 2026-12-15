// Render the external catalog entry from one commit, even in a dirty checkout.
import { execFileSync } from 'node:child_process';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const sha = git('rev-parse', 'HEAD');
const subdir = 'plugins/daydream';
const plugin = JSON.parse(git('show', `${sha}:${subdir}/plugin.json`));

console.log(`name: ${plugin.name}
title: Daydream Cloud
repo: ${plugin.repository}
sha: ${sha}
subdir: ${subdir}
version: "${plugin.version}"
maintainer: ${plugin.author.name}
tier: community
category: tools
requires_hermes: ">=1.0.4"
docs_url: ${plugin.homepage}
description: >-
  Review a GitHub pull request with Daydream Cloud, verify the findings against the
  pushed commit and fix confirmed problems. Cloud is invite-only. New reviews use
  the repository owner's prepaid credits and can publish findings on GitHub.
  Hermes stores the OAuth grant and asks for approval per tool by default.
  The hosted MCP server at daydream.tools/mcp receives repository and PR details
  and supplies tools at runtime. The skills can read and edit files, run Git, gh,
  tests and linters, and push authorized fixes. Code and findings in the session
  can reach the model provider. No local executable, background service or telemetry.
known_issues:
  - "After enabling the plugin, run hermes mcp login daydream and start a new session."
capabilities:
  provides_tools: []
  provides_hooks: []
  provides_middleware: []
  requires_env: []`);
