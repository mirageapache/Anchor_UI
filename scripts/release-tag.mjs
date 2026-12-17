// 建立並推送發布用的 tag；推送後由 .github/workflows/release.yml 驗證、打包並發布 GitHub Release。
//   pnpm release:tag                   顯示目前分支、最近的版本與建議的下一個版號（不建立 tag）
//   pnpm release:tag 1.3.0-beta.1      檢查並預覽版本說明，確認後建立 annotated tag v1.3.0-beta.1 並推送
//   pnpm release:tag 1.3.0 --dry-run   只檢查與預覽，不建立也不推送
//   pnpm release:tag 1.3.0 --yes       不詢問確認（非互動環境需要）
//
// 版號由維護者決定；這裡只做與 release.yml 相同的檢查（scripts/verify-release.mjs 的 checkRelease），
// 讓錯誤在推送前就被發現。不用這個指令、直接 git tag + git push 也可以，CI 會做同樣的檢查。
// 另外確認：目前分支允許發布這種版本、工作目錄沒有未提交的變更、本機與 origin 的分支一致
// （CI 驗證的是已推送的 commit），以及 tag 尚未存在。
//
// 建議版號的計算（只是建議）：自上一個正式版以來有破壞性變更升 major、有 feat 升 minor、其餘升 patch；
// 預覽版為 <下一版>-beta.<N>，N 接續既有的預覽版。
//
// 測試：scripts/release-tag.test.mjs（pnpm test:scripts）
import { realpathSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { findPreviousTag, readCommits, renderNotes } from './release-notes.mjs';
import {
  allowedBranches,
  compareVersions,
  isPrerelease,
  parseVersion,
  versionFromTag,
} from './release-version.mjs';
import { checkRelease, createGit, isOnBranch, listTags } from './verify-release.mjs';

/**
 * 建議的下一個正式版號與預覽版號。
 * @param {{ lastStable: string | null, commits: ReturnType<import('./release-notes.mjs').parseCommit>[], tags: string[] }} options
 *   lastStable 為上一個正式版的版號（沒有時視為 0.0.0）；commits 為之後的 commit；tags 為所有 tag 名稱
 */
export function suggestVersions({ lastStable, commits, tags }) {
  const last = parseVersion(lastStable ?? '0.0.0');
  const parsed = commits.filter(Boolean);
  let bump = 'patch';
  if (parsed.some((commit) => commit.breaking)) bump = last.major === 0 ? 'minor' : 'major';
  else if (parsed.some((commit) => commit.type === 'feat')) bump = 'minor';

  let stable =
    bump === 'major'
      ? `${last.major + 1}.0.0`
      : bump === 'minor'
        ? `${last.major}.${last.minor + 1}.0`
        : `${last.major}.${last.minor}.${last.patch + 1}`;

  // 已經發過更高版號的預覽版（例如手動指定了 1.4.0-beta.1）時，沿用那個版號
  const versions = tags.map((tag) => versionFromTag(tag).version).filter(Boolean);
  for (const version of versions) {
    if (!isPrerelease(version)) continue;
    const base = version.split('-')[0];
    if (compareVersions(base, stable) > 0 && versions.every((v) => v !== base)) stable = base;
  }

  // 預覽編號接續同一版號既有的 beta（1.3.0-beta 視為 0）
  let next = 1;
  for (const version of versions) {
    const match = /^(\d+\.\d+\.\d+)-beta(?:\.(\d+))?$/.exec(version);
    if (match && match[1] === stable) next = Math.max(next, Number(match[2] ?? 0) + 1);
  }

  const userFacing = parsed.some(
    (commit) => commit.breaking || ['feat', 'fix', 'perf', 'revert'].includes(commit.type),
  );
  return { stable, beta: `${stable}-beta.${next}`, bump, userFacing };
}

/** 在 HEAD 之前、最新的正式版 tag */
function lastStableTag(git, tags) {
  return findPreviousTag({
    version: '999999.0.0',
    tags,
    isAncestor: (tag) => isOnBranch(git, `refs/tags/${tag}^{commit}`, 'HEAD'),
  });
}

async function confirm(question) {
  if (!process.stdin.isTTY) return false;
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return /^y(es)?$/i.test((await rl.question(question)).trim());
  } finally {
    rl.close();
  }
}

async function main(args) {
  const git = createGit();
  const flags = new Set(args.filter((arg) => arg.startsWith('--')));
  const input = args.find((arg) => !arg.startsWith('--'));

  console.log('[release:tag] git fetch origin --tags');
  git('fetch', 'origin', '--tags');
  const tags = listTags(git);
  const branch = git('rev-parse', '--abbrev-ref', 'HEAD');

  if (!input) {
    const stableTag = lastStableTag(git, tags);
    const commits = readCommits(git, stableTag, 'HEAD');
    const suggestion = suggestVersions({
      lastStable: stableTag ? versionFromTag(stableTag).version : null,
      commits,
      tags,
    });
    console.log(`目前分支：${branch}`);
    console.log(`上一個正式版：${stableTag ?? '（無）'}；之後有 ${commits.length} 個 commit`);
    console.log(
      `建議（${suggestion.bump}）：預覽版 ${suggestion.beta}、正式版 ${suggestion.stable}`,
    );
    if (!suggestion.userFacing) console.log('注意：自上一個正式版以來沒有 feat、fix、perf 等變更');
    console.log('\n發布：pnpm release:tag <版號>（預覽版在 develop，正式版在 main）');
    return;
  }

  const tag = input.startsWith('v') ? input : `v${input}`;
  const result = versionFromTag(tag);
  if ('error' in result) throw new Error(result.error);
  const { version } = result;

  const failures = [];
  const branches = allowedBranches(version);
  if (!branches.includes(branch)) {
    failures.push(
      `目前在 ${branch}；${isPrerelease(version) ? '預覽版須在 develop 或 main' : '正式版須在 main'} 上發布`,
    );
  }
  if (git('status', '--porcelain', '--untracked-files=no')) {
    failures.push('工作目錄有未提交的變更');
  }
  const head = git('rev-parse', 'HEAD');
  let remoteHead = '';
  try {
    remoteHead = git('rev-parse', '--verify', `origin/${branch}`);
  } catch {
    // 分支不在 origin 上，下方一併回報
  }
  if (head !== remoteHead) {
    failures.push(
      `本機 ${branch} 與 origin/${branch} 不一致，請先 git pull / git push（CI 只能驗證已推送的 commit）`,
    );
  }
  if (tags.includes(tag) || git('ls-remote', '--tags', 'origin', `refs/tags/${tag}`)) {
    failures.push(`tag ${tag} 已存在`);
  }
  if (!failures.length) failures.push(...checkRelease({ version, sha: head, tagName: tag, git }));
  if (failures.length) {
    throw new Error(`無法發布 ${tag}：\n${failures.map((message) => `  - ${message}`).join('\n')}`);
  }

  const previousTag = findPreviousTag({
    version,
    tags,
    isAncestor: (other) => isOnBranch(git, `refs/tags/${other}^{commit}`, head),
  });
  const notes = renderNotes({ commits: readCommits(git, previousTag, head), tag, previousTag });
  console.log(
    `\n${isPrerelease(version) ? '預覽版' : '正式版'} ${tag}（${branch} ${head.slice(0, 7)} ${git('log', '-1', '--format=%s')}）`,
  );
  console.log(`版本說明預覽（比較起點：${previousTag ?? '第一個 commit'}）：\n\n${notes}`);

  if (flags.has('--dry-run')) {
    console.log('✓ 檢查通過（--dry-run：未建立 tag）');
    return;
  }
  if (!flags.has('--yes') && !(await confirm(`建立並推送 ${tag}，開始發布？(y/N) `))) {
    console.log('已取消（非互動環境請加上 --yes）');
    return;
  }

  git('tag', '-a', tag, '-m', tag);
  try {
    git('push', 'origin', `refs/tags/${tag}`);
  } catch (error) {
    git('tag', '-d', tag);
    throw new Error(`推送 tag 失敗，已刪除本機的 ${tag}：${error.stderr || error.message}`);
  }
  console.log(`✓ 已推送 ${tag}。發布進度：GitHub → Actions → Release（約 10～15 分鐘，含等待 CI）`);
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`✗ ${error.message}`);
    process.exit(1);
  });
}
