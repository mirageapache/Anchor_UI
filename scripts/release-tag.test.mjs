// scripts/release-tag.mjs 的測試：建議版號的計算（建立與推送 tag 的部分需要真的 origin，不在這裡測）。
//   pnpm test:scripts
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseCommit } from './release-notes.mjs';
import { suggestVersions } from './release-tag.mjs';

const commit = (subject, body) => parseCommit({ sha: '0'.repeat(40), subject, body });

describe('suggestVersions', () => {
  it('bumps minor for features and starts the beta numbering at 1', () => {
    assert.deepEqual(
      suggestVersions({
        lastStable: '1.2.0',
        commits: [commit('feat: 新功能'), commit('fix: 修正')],
        tags: ['v1.2.0'],
      }),
      { stable: '1.3.0', beta: '1.3.0-beta.1', bump: 'minor', userFacing: true },
    );
  });

  it('bumps patch for fixes only, and major for breaking changes after 1.0.0', () => {
    const tags = ['v1.2.0'];
    assert.equal(
      suggestVersions({ lastStable: '1.2.0', commits: [commit('fix: x')], tags }).stable,
      '1.2.1',
    );
    assert.equal(
      suggestVersions({ lastStable: '1.2.0', commits: [commit('feat!: x')], tags }).stable,
      '2.0.0',
    );
    assert.equal(
      suggestVersions({ lastStable: '0.4.0', commits: [commit('feat!: x')], tags: ['v0.4.0'] })
        .stable,
      '0.5.0',
    );
  });

  it('continues the beta numbering of the same version (a bare -beta counts as 0)', () => {
    const commits = [commit('feat: x')];
    assert.equal(
      suggestVersions({ lastStable: '1.1.0', commits, tags: ['v1.1.0', 'v1.2.0-beta'] }).beta,
      '1.2.0-beta.1',
    );
    assert.equal(
      suggestVersions({
        lastStable: '1.1.0',
        commits,
        tags: ['v1.1.0', 'v1.2.0-beta', 'v1.2.0-beta.3', 'v1.2.0-beta.2'],
      }).beta,
      '1.2.0-beta.4',
    );
  });

  it('keeps a higher version already used by a prerelease', () => {
    const result = suggestVersions({
      lastStable: '1.2.0',
      commits: [commit('fix: x')],
      tags: ['v1.2.0', 'v1.4.0-beta.1'],
    });
    assert.equal(result.stable, '1.4.0');
    assert.equal(result.beta, '1.4.0-beta.2');
  });

  it('flags when nothing user-facing changed and handles the first release', () => {
    assert.equal(
      suggestVersions({ lastStable: '1.2.0', commits: [commit('chore: x')], tags: [] }).userFacing,
      false,
    );
    assert.equal(
      suggestVersions({ lastStable: null, commits: [commit('feat: x')], tags: [] }).stable,
      '0.1.0',
    );
  });
});
