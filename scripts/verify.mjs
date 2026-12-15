#!/usr/bin/env node
// Run by make verify and the pre-push hook. Needs claude, codex and hermes on PATH.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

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
      fail(`${command} is not installed. See CONTRIBUTING.md for setup.`);
    } else {
      fail(`${command} ${args.join(' ')} failed:\n${error.stdout ?? ''}${error.stderr ?? ''}`);
    }
    return null;
  }
};

run('node', ['--test', 'scripts/release.test.mjs']);

// 1. Both marketplaces list the same plugins, and all three manifests agree.
const claudeMarket = readJson('.claude-plugin/marketplace.json');
const codexMarket = readJson('.agents/plugins/marketplace.json');
const dirs = (path) => readdirSync(join(root, path), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
const plugins = dirs('plugins');
const listed = (market, pathOf) => new Map((market?.plugins ?? []).map((entry) => [entry.name, pathOf(entry)]));
const claudeListed = listed(claudeMarket, (entry) => entry.source);
const codexListed = listed(codexMarket, (entry) => entry.source?.path);
if (claudeMarket?.name !== codexMarket?.name) fail('The Claude Code and Codex marketplaces have different names.');
for (const [agent, entries] of [['Claude Code', claudeListed], ['Codex', codexListed]]) {
  for (const name of entries.keys()) if (!plugins.includes(name)) fail(`${agent} marketplace lists ${name}, which has no plugins/${name} folder.`);
}

for (const plugin of plugins) {
  const dir = `plugins/${plugin}`;
  for (const [agent, entries] of [['Claude Code', claudeListed], ['Codex', codexListed]]) {
    if (entries.get(plugin) !== `./${dir}`) fail(`${agent} marketplace: ${plugin} must be listed with source ./${dir}.`);
  }
  const claude = readJson(`${dir}/.claude-plugin/plugin.json`);
  const codex = readJson(`${dir}/.codex-plugin/plugin.json`);
  const portable = readJson(`${dir}/plugin.json`);
  for (const field of ['name', 'version', 'description', 'license', 'repository']) {
    if (claude?.[field] !== codex?.[field] || claude?.[field] !== portable?.[field]) fail(`${dir}: ${field} differs between manifests.`);
  }
  if (claude?.name !== plugin) fail(`${dir}: plugin name must be the folder name.`);
  const skills = existsSync(join(root, dir, 'skills')) ? dirs(`${dir}/skills`) : [];
  if (plugin === 'daydream') {
    for (const [file, type] of [['.mcp.json', 'http'], ['mcp.json', 'streamable-http']]) {
      const expected = { daydream: { type, url: 'https://daydream.tools/mcp' } };
      if (!isDeepStrictEqual(readJson(`${dir}/${file}`)?.mcpServers, expected)) fail(`${dir}/${file}: unexpected Daydream connection.`);
    }
    if (portable?.extensions?.['com.nousresearch.hermes']?.servers?.daydream?.trust !== 'untrusted') {
      fail(`${dir}: Hermes must ask for approval before spending review credits.`);
    }
    for (const skill of ['setup', 'review', 'status', 'findings']) {
      if (!skills.includes(skill)) fail(`${dir}: missing ${skill} skill.`);
    }
  }

  // 2. Each skill's frontmatter names its folder and has a description.
  for (const skill of skills) {
    const file = join(root, dir, 'skills', skill, 'SKILL.md');
    if (!existsSync(file)) {
      fail(`${dir}/skills/${skill}: SKILL.md is missing.`);
      continue;
    }
    const text = readFileSync(file, 'utf8');
    const front = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? '';
    if (!new RegExp(`^name: ${skill}$`, 'm').test(front)) fail(`${dir}/skills/${skill}: frontmatter name must be ${skill}.`);
    if (!/^description: \S/m.test(front)) fail(`${dir}/skills/${skill}: frontmatter needs a description.`);
  }

  // 3. Hermes can pass validation while skipping a malformed skill or MCP server.
  const report = run('hermes', ['plugins', 'validate', dir, '--json']);
  if (report !== null) {
    const { ok, warnings } = JSON.parse(report);
    if (!ok || warnings.length) fail(`${dir}: Hermes validation reported problems.\n${report}`);
  }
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
      const mcp = `plugins/${plugin}/.mcp.json`;
      const servers = existsSync(join(root, mcp)) ? Object.keys(readJson(mcp)?.mcpServers ?? {}) : [];
      if (!servers.length) continue;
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
console.log(`verify: ${plugins.length} plugin(s) pass Claude Code and Hermes validation and install in Codex.`);
