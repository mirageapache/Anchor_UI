// scripts/release-notes.mjs 的測試：commit 解析、比較起點的選擇與版本說明的格式。
//   pnpm test:scripts
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { findPreviousTag, parseCommit, renderNotes } from './release-notes.mjs';

const sha = (n) => String(n).repeat(40).slice(0, 40);

describe('parseCommit', () => {
  it('parses type, scope and description', () => {
    assert.deepEqual(parseCommit({ sha: sha(1), subject: 'feat(card): 新增 badge slot' }), {
      sha: sha(1),
      type: 'feat',
      scope: 'card',
      description: '新增 badge slot',
      breaking: false,
      breakingNote: '',
    });
  });

  it('detects breaking changes from ! and from the footer', () => {
    assert.equal(parseCommit({ sha: sha(1), subject: 'feat!: 移除 aui-header' }).breaking, true);
    const footer = parseCommit({
      sha: sha(2),
      subject: 'refactor(output): 調整預設值',
      body: '說明\n\nBREAKING CHANGE: status 預設改為 none\n\nCo-Authored-By: someone',
    });
    assert.equal(footer.breaking, true);
    assert.equal(footer.breakingNote, 'status 預設改為 none');
  });

  it('returns null for subjects that are not Conventional Commits', () => {
    assert.equal(parseCommit({ sha: sha(1), subject: 'Merge pull request #1 from x' }), null);
    assert.equal(parseCommit({ sha: sha(1), subject: '合併 develop：Phase 6' }), null);
  });
});

describe('findPreviousTag', () => {
  const tags = ['v1.0.0', 'v1.1.0-beta', 'v1.1.0-beta.1', 'v1.1.0', 'v1.2.0-beta.1', 'v9.0.0'];
  // v9.0.0 不在要發布的 commit 之前（例如另一條分支上的 tag）
  const isAncestor = (tag) => tag !== 'v9.0.0';

  it('uses the latest earlier stable release for a stable release', () => {
    assert.equal(findPreviousTag({ version: '1.2.0', tags, isAncestor }), 'v1.1.0');
  });

  it('uses the latest earlier release of any kind for a prerelease', () => {
    assert.equal(findPreviousTag({ version: '1.2.0-beta.2', tags, isAncestor }), 'v1.2.0-beta.1');
    assert.equal(findPreviousTag({ version: '1.1.0-beta.2', tags, isAncestor }), 'v1.1.0-beta.1');
  });

  it('skips tags that are not ancestors and returns null for the first release', () => {
    assert.equal(findPreviousTag({ version: '10.0.0', tags, isAncestor }), 'v1.1.0');
    assert.equal(findPreviousTag({ version: '0.1.0', tags, isAncestor }), null);
  });
});

describe('renderNotes', () => {
  const repoUrl = 'https://github.com/o/r';
  const commits = [
    parseCommit({ sha: sha(1), subject: 'feat(navbar): 新增 search slot' }),
    parseCommit({ sha: sha(2), subject: 'fix: 修正焦點' }),
    parseCommit({ sha: sha(3), subject: 'docs: 更新手冊' }),
    parseCommit({ sha: sha(4), subject: 'feat(card): 新增 badge slot' }),
    parseCommit({ sha: sha(5), subject: 'feat(output)!: 預設改為 none' }),
    null,
  ];

  it('groups user-facing commits by type, sorts by scope and links commits', () => {
    assert.equal(
      renderNotes({ commits, tag: 'v1.2.0', previousTag: 'v1.1.0', repoUrl }),
      [
        '### ⚠ 破壞性變更',
        '',
        `* **output:** 預設改為 none ([5555555](${repoUrl}/commit/${sha(5)}))`,
        '',
        '### 新功能',
        '',
        `* **card:** 新增 badge slot ([4444444](${repoUrl}/commit/${sha(4)}))`,
        `* **navbar:** 新增 search slot ([1111111](${repoUrl}/commit/${sha(1)}))`,
        `* **output:** 預設改為 none ([5555555](${repoUrl}/commit/${sha(5)}))`,
        '',
        '### 錯誤修正',
        '',
        `* 修正焦點 ([2222222](${repoUrl}/commit/${sha(2)}))`,
        '',
        `**完整變更**：[v1.1.0...v1.2.0](${repoUrl}/compare/v1.1.0...v1.2.0)`,
        '',
      ].join('\n'),
    );
  });

  it('says so when there is nothing user-facing, and omits links without a repo URL', () => {
    const notes = renderNotes({
      commits: [parseCommit({ sha: sha(3), subject: 'chore(deps): bump lit' })],
      tag: 'v1.2.1',
      previousTag: 'v1.2.0',
    });
    assert.match(notes, /沒有新功能或錯誤修正/);
    assert.match(notes, /\*\*完整變更\*\*：v1\.2\.0\.\.\.v1\.2\.1\n$/);
  });

  it('omits the comparison link for the first release', () => {
    assert.doesNotMatch(renderNotes({ commits, tag: 'v0.1.0', previousTag: null }), /完整變更/);
  });
});
