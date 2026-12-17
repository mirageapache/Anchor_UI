// scripts/verify-release.mjs 的測試：在本機的暫存 repo（含 bare 的 origin）驗證發布前的分支與版號順序檢查。
//   pnpm test:scripts
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { checkRelease, createGit, isOnBranch, listTags } from './verify-release.mjs';

const sandbox = mkdtempSync(join(tmpdir(), 'aui-release-test-'));
after(() => rmSync(sandbox, { recursive: true, force: true }));

const work = join(sandbox, 'work');
const origin = join(sandbox, 'origin.git');
const git = createGit(work);
/** 帶固定身分建立 commit，不受使用者的 git 設定（簽章等）影響 */
const commit = (message) =>
  git(
    '-c',
    'user.name=test',
    '-c',
    'user.email=test@example.com',
    '-c',
    'commit.gpgsign=false',
    'commit',
    '--quiet',
    '--allow-empty',
    '-m',
    message,
  );
const head = () => git('rev-parse', 'HEAD');

const commits = {};

before(() => {
  execFileSync('git', ['init', '--quiet', '--bare', origin]);
  execFileSync('git', ['init', '--quiet', '-b', 'main', work]);
  git('remote', 'add', 'origin', origin);

  commit('feat: 第一版');
  commits.main = head();
  git('tag', 'v1.0.0');
  git('tag', 'v1.1.0-beta');

  git('switch', '--quiet', '-c', 'develop');
  commit('feat: develop 上的新功能');
  commits.develop = head();

  git('switch', '--quiet', '-c', 'feature');
  commit('feat: 還沒合併的功能');
  commits.feature = head();

  git('push', '--quiet', 'origin', 'main', 'develop');
});

describe('listTags / isOnBranch', () => {
  it('lists v* tags', () => {
    assert.deepEqual(listTags(git).sort(), ['v1.0.0', 'v1.1.0-beta']);
  });

  it('tells whether a commit is on a branch, and throws for a missing branch', () => {
    assert.equal(isOnBranch(git, commits.main, 'origin/develop'), true);
    assert.equal(isOnBranch(git, commits.develop, 'origin/main'), false);
    assert.throws(() => isOnBranch(git, commits.main, 'origin/missing'), /git fetch/);
  });
});

describe('checkRelease', () => {
  const check = (version, sha) => checkRelease({ version, sha, tagName: `v${version}`, git });

  it('accepts a prerelease on develop and a stable release on main', () => {
    assert.deepEqual(check('1.1.0-beta.1', commits.develop), []);
    assert.deepEqual(check('1.1.0', commits.main), []);
  });

  it('rejects a stable release that is not on main', () => {
    const [failure] = check('1.1.0', commits.develop);
    assert.match(failure, /不在 main 上/);
  });

  it('rejects a prerelease outside develop and main', () => {
    const [failure] = check('1.1.0-beta.1', commits.feature);
    assert.match(failure, /develop 或 main/);
  });

  it('rejects versions that are not newer than the existing ones', () => {
    assert.match(check('0.9.0', commits.main)[0], /v1\.0\.0/);
    assert.match(check('1.1.0-alpha', commits.develop)[0], /v1\.1\.0-beta/);
  });

  it('ignores the tag being released when it already exists (CI checks a pushed tag)', () => {
    git('tag', 'v1.1.0-beta.1', commits.develop);
    try {
      assert.deepEqual(check('1.1.0-beta.1', commits.develop), []);
    } finally {
      git('tag', '-d', 'v1.1.0-beta.1');
    }
  });

  it('reports both the branch and the order problem', () => {
    assert.equal(check('0.9.0-beta.1', commits.feature).length, 2);
  });
});
