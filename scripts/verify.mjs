#!/usr/bin/env node
// Validates every plugin the way Claude Code and Codex load it. Run by `make verify`
// and the pre-push hook. Needs `claude` and `codex` on PATH.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const failures = [];
const fail = (message) => failures.push(message);
const readJson = (path) => {
  try {
    return JSON.parse(readFileSync(join(root, path), 'utf8'));
  } catch (error) {
    fail(`${path}: ${error.message}`);
    return null;
  }
};
const run = (command, args, env = process.env) => {
  try {
    return execFileSync(command, args, { cwd: root, encoding: 'utf8', env, stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (error) {
    if (error.code === 'ENOENT') {
      fail(`${command} is not installed. Install it (Claude Code: https://code.claude.com, Codex: npm i -g @openai/codex) and run again.`);
    } else {
      fail(`${command} ${args.join(' ')} failed:\n${error.stdout ?? ''}${error.stderr ?? ''}`);
    }
    return null;
  }
};

// 1. Both marketplaces list the same plugins, and both manifests of a plugin agree.
const claudeMarket = readJson('.claude-plugin/marketplace.json');
const codexMarket = readJson('.agents/plugins/marketplace.json');
const plugins = readdirSync(join(root, 'plugins'));
const listed = (market, pathOf) => new Map((market?.plugins ?? []).map((entry) => [entry.name, pathOf(entry)]));
const claudeListed = listed(claudeMarket, (entry) => entry.source);
const codexListed = listed(codexMarket, (entry) => entry.source?.path);
if (claudeMarket?.name !== codexMarket?.name) fail('The Claude Code and Codex marketplaces have different names.');

for (const plugin of plugins) {
  const dir = `plugins/${plugin}`;
  for (const [agent, entries] of [['Claude Code', claudeListed], ['Codex', codexListed]]) {
    if (entries.get(plugin) !== `./${dir}`) fail(`${agent} marketplace: ${plugin} must be listed with source ./${dir}.`);
  }
  const claude = readJson(`${dir}/.claude-plugin/plugin.json`);
  const codex = readJson(`${dir}/.codex-plugin/plugin.json`);
  for (const field of ['name', 'version', 'description', 'license', 'repository']) {
    if (claude?.[field] !== codex?.[field]) fail(`${dir}: ${field} differs between .claude-plugin and .codex-plugin.`);
  }
  if (claude?.name !== plugin) fail(`${dir}: plugin name must be the folder name.`);
  if (existsSync(join(root, dir, '.mcp.json'))) readJson(`${dir}/.mcp.json`);

  // 2. Each skill's frontmatter names its folder and has a description.
  const skills = join(root, dir, 'skills');
  for (const skill of existsSync(skills) ? readdirSync(skills) : []) {
    const text = readFileSync(join(skills, skill, 'SKILL.md'), 'utf8');
    const front = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? '';
    if (!new RegExp(`^name: ${skill}$`, 'm').test(front)) fail(`${dir}/skills/${skill}: frontmatter name must be ${skill}.`);
    if (!/^description: \S/m.test(front)) fail(`${dir}/skills/${skill}: frontmatter needs a description.`);
  }

  // 3. Claude Code's own validator, with the plugin directory's submission checks.
  run('claude', ['plugin', 'validate', dir, '--strict', '--profile', 'directory']);
}
run('claude', ['plugin', 'validate', '.', '--strict']);

// 4. Codex installs every plugin from this checkout and sees its MCP servers.
const codexHome = mkdtempSync(join(tmpdir(), 'plugins-verify-codex-'));
try {
  const env = { ...process.env, CODEX_HOME: codexHome };
  if (run('codex', ['plugin', 'marketplace', 'add', root], env) !== null) {
    for (const plugin of plugins) {
      if (run('codex', ['plugin', 'add', `${plugin}@${codexMarket?.name}`], env) === null) continue;
      const servers = Object.keys(readJson(`plugins/${plugin}/.mcp.json`)?.mcpServers ?? {});
      const list = run('codex', ['mcp', 'list'], env) ?? '';
      for (const server of servers) {
        if (!new RegExp(`^${server}\\s`, 'm').test(list)) fail(`Codex did not load MCP server ${server} from ${plugin}.`);
      }
    }
  }
} finally {
  rmSync(codexHome, { recursive: true, force: true });
}

if (!/^## \[Unreleased\]$/m.test(readFileSync(join(root, 'CHANGELOG.md'), 'utf8'))) fail('CHANGELOG.md needs an ## [Unreleased] section.');

if (failures.length) {
  console.error(`verify: ${failures.length} problem(s)\n\n${failures.join('\n\n')}`);
  process.exit(1);
}
console.log(`verify: ${plugins.length} plugin(s) pass Claude Code validation and install in Codex.`);
