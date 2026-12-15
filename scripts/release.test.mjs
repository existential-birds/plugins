import assert from 'node:assert/strict';
import test from 'node:test';
import { planRelease } from './release.mjs';

const changelog = `## [Unreleased]

- Later work.

## [daydream 0.2.0] - 2026-12-15

### Added

- Status.

## [daydream 0.1.1] - 2026-12-14
- Older work.
[Unreleased]: https://example.org
`;
const manifest = { name: 'daydream', version: '0.2.0' };
const history = [
  { version: '0.2.0', sha: 'docs' },
  { version: '0.2.0', sha: 'bump' },
  { version: '0.1.1', sha: 'prior' },
];
const plan = (tag, notes = changelog, third = manifest) =>
  planRelease('daydream', [manifest, manifest, third], notes, history, tag);

test('a missing release and a rerun both use the version commit and only its notes', () => {
  const expected = { tag: 'daydream--v0.2.0', target: 'bump', title: 'daydream 0.2.0', notes: '### Added\n\n- Status.' };
  assert.deepEqual(plan(), expected);
  assert.deepEqual(plan('bump'), expected);
  assert.deepEqual(plan(undefined, changelog.replace('## [daydream 0.1.1] - 2026-12-14\n- Older work.\n', '')), expected);
});

test('conflicting tags, mismatched versions and missing or duplicate notes fail closed', () => {
  assert.throws(() => plan('different'), /Refusing to move/);
  assert.throws(() => plan('', changelog, { ...manifest, version: '0.1.1' }), /manifests/);
  for (const notes of ['', changelog + changelog, changelog.replace('### Added\n\n- Status.', '')]) {
    assert.throws(() => plan('', notes), /changelog/);
  }
});
