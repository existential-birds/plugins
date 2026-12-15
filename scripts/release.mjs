// Reconcile each plugin's current release from main's first-parent history.
// Usage: node scripts/release.mjs [--publish] from a full checkout with tags.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const run = (command, args, input) =>
  execFileSync(command, args, { encoding: 'utf8', input }).trim();
const git = (...args) => run('git', args);

export function planRelease(name, manifests, changelog, history, tagCommit) {
  const { version } = manifests[0];
  if (!/^[a-z][a-z0-9-]*$/.test(name) || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)
    || manifests.some(m => m.name !== name || m.version !== version)) {
    throw new Error(`Invalid or inconsistent manifests for ${name}`);
  }
  const tag = `${name}--v${version}`;
  // Later edits to a description must never move a version to a newer commit.
  let target;
  for (const item of history) {
    if (item.version !== version) break;
    target = item.sha;
  }
  if (!target) throw new Error(`No release commit for ${tag}`);
  if (tagCommit && tagCommit !== target) throw new Error(`Refusing to move ${tag} from ${tagCommit} to ${target}`);
  const title = `${name} ${version}`;
  const section = changelog.split(/^## |^\[Unreleased\]:/m).filter(s => s.startsWith(`[${title}] - `));
  const notes = section[0]?.split('\n').slice(1).join('\n').trim();
  if (section.length !== 1 || !/ - \d{4}-\d\d-\d\d\n/.test(section[0]) || !notes) {
    throw new Error(`Expected one dated changelog entry for ${title}`);
  }
  return { tag, target, title, notes };
}

function* versionHistory(path) {
  for (const sha of git('log', '--first-parent', '--format=%H', '--', path).split('\n')) {
    yield { sha, version: JSON.parse(git('show', `${sha}:${path}`)).version };
  }
}

function main() {
  const publish = process.argv.includes('--publish');
  const changelog = readFileSync('CHANGELOG.md', 'utf8');
  for (const dir of readdirSync('plugins', { withFileTypes: true }).filter(d => d.isDirectory())) {
    const name = dir.name;
    const paths = ['.claude-plugin/', '.codex-plugin/', ''].map(prefix => `plugins/${name}/${prefix}plugin.json`);
    const manifests = paths.map(path => JSON.parse(readFileSync(path, 'utf8')));
    const tagRef = `refs/tags/${name}--v${manifests[0].version}`;
    const existing = git('for-each-ref', '--format=%(refname)', tagRef);
    const tagCommit = existing && git('rev-parse', `${tagRef}^{commit}`);
    const { tag, target, title, notes } = planRelease(name, manifests, changelog, versionHistory(paths[0]), tagCommit);
    console.log(`${tag} at ${target}`);
    if (!publish) continue;
    if (!existing) {
      run('gh', ['api', '--method', 'POST', 'repos/{owner}/{repo}/git/refs', '-f', `ref=${tagRef}`, '-f', `sha=${target}`]);
    }
    const releases = run('gh', ['api', '--paginate', 'repos/{owner}/{repo}/releases?per_page=100',
      '--jq', '.[] | select(.draft == false) | .tag_name']).split('\n');
    if (!releases.includes(tag)) {
      console.log(run('gh', ['release', 'create', tag, '--verify-tag', '--title', title, '--notes-file', '-'], notes));
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
