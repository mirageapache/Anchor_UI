// TASK-205：發布前的版號檢查。版號取自 tag（見 scripts/release-version.mjs），由維護者打 tag 決定。
//   node scripts/verify-release.mjs                         檢查 package.json 的 version 與既有 v* tag 都是合法 SemVer
//   node scripts/verify-release.mjs --tag v1.3.0-beta.1     檢查這個 tag 能否發布（release.yml 打包前執行）
//
// --tag 的檢查（任一不符即失敗，不打包也不發布）：
// 1. tag 為 v<SemVer>，不含建置資訊（+…）。
// 2. tag 所指的 commit 在允許的分支上：正式版只能在 main，預覽版在 develop 或 main
//    （以 origin/<分支> 判斷，執行前須先 git fetch）。
// 3. 版號順序：預覽版必須比所有既有版本新，正式版必須比所有既有正式版新（checkVersionOrder）。
// 在 GitHub Actions 中（有 GITHUB_OUTPUT）另輸出 version、prerelease、sha 給後續步驟。
//
// 測試：scripts/verify-release.test.mjs（pnpm test:scripts）
import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  allowedBranches,
  checkVersionOrder,
  isPrerelease,
  parseVersion,
  versionFromTag,
} from './release-version.mjs';

const root = resolve(import.meta.dirname, '..');

/** 在指定目錄執行 git 並回傳去掉結尾換行的輸出 */
export function createGit(cwd = root) {
  return (...args) =>
    execFileSync('git', args, { cwd, encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

/** commit 是否在分支上（是該分支的祖先）；找不到分支時拋出錯誤，不當成「不在分支上」 */
export function isOnBranch(git, sha, ref) {
  try {
    git('merge-base', '--is-ancestor', sha, ref);
    return true;
  } catch (error) {
    if (error.status === 1) return false;
    throw new Error(
      `無法確認 ${sha.slice(0, 7)} 是否在 ${ref} 上（${ref} 不存在？請先 git fetch）`,
    );
  }
}

/** 所有 v* tag 的名稱 */
export const listTags = (git) => git('tag', '--list', 'v*').split('\n').filter(Boolean);

/**
 * 檢查要以 tagName 發布的 version（位於 sha）是否符合分支與版號順序的規則。
 * @returns {string[]} 不符合的項目；全部符合時為空陣列
 */
export function checkRelease({ version, sha, tagName, git, remote = 'origin' }) {
  const failures = [];

  const branches = allowedBranches(version);
  if (!branches.some((branch) => isOnBranch(git, sha, `${remote}/${branch}`))) {
    failures.push(
      isPrerelease(version)
        ? `${tagName} 指向的 commit 不在 develop 或 main 上；預覽版須從這兩個分支發布`
        : `${tagName} 指向的 commit 不在 main 上；正式版須先把 develop 合併進 main，再於 main 上打 tag`,
    );
  }

  const existing = listTags(git)
    .filter((name) => name !== tagName)
    .map((name) => versionFromTag(name).version)
    .filter(Boolean);
  const order = checkVersionOrder(version, existing);
  if (order) failures.push(order);

  return failures;
}

function readOption(args, name) {
  const inline = args.find((arg) => arg.startsWith(`--${name}=`));
  if (inline !== undefined) return inline.slice(name.length + 3);
  const index = args.indexOf(`--${name}`);
  if (index === -1) return undefined;
  const value = args[index + 1];
  return value === undefined || value.startsWith('--') ? '' : value;
}

function main(args) {
  const git = createGit();
  const failures = [];
  const tag = readOption(args, 'tag');

  if (tag === undefined) {
    // 不指定 tag：檢查 repo 目前的狀態（CI 的 lint job 執行）
    const { version } = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf-8'));
    if (!parseVersion(version)) {
      failures.push(`package.json 的 version「${version}」不是合法的 SemVer`);
    }
    const tags = listTags(git);
    for (const name of tags) {
      const result = versionFromTag(name);
      if ('error' in result) failures.push(`既有的 ${result.error}（無法判斷版號順序）`);
    }
    if (failures.length) return failures;
    console.log(`✓ 版號檢查通過：package.json ${version}；既有 tag ${tags.length} 個皆為合法版號`);
    return [];
  }

  const result = versionFromTag(tag);
  if ('error' in result) return [result.error];
  const { version } = result;

  let sha;
  try {
    sha = git('rev-parse', '--verify', '--quiet', `refs/tags/${tag}^{commit}`);
  } catch {
    return [`找不到 tag ${tag}（請確認已建立並推送）`];
  }

  failures.push(...checkRelease({ version, sha, tagName: tag, git }));
  if (failures.length) return failures;

  const prerelease = isPrerelease(version);
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      `version=${version}\nprerelease=${prerelease}\nsha=${sha}\n`,
    );
  }
  console.log(
    `✓ ${tag} 可以發布：${prerelease ? '預覽版' : '正式版'} ${version}（commit ${sha.slice(0, 7)}）`,
  );
  return [];
}

// 以實際路徑比對（同 pack.mjs）：守衛不成立時腳本會以結束碼 0 靜默通過，發布就少了這道檢查
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let failures;
  try {
    failures = main(process.argv.slice(2));
  } catch (error) {
    failures = [error.message];
  }
  if (failures.length) {
    console.error('✗ 版號檢查失敗：');
    for (const message of failures) console.error(`  - ${message}`);
    process.exit(1);
  }
}
