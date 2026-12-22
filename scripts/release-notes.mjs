// 依 Conventional Commits 產生 GitHub Release 的版本說明（release.yml 發布時使用，取代 release-please 的 CHANGELOG）。
//   node scripts/release-notes.mjs --tag v1.3.0                 輸出到 stdout（可在本機預覽）
//   node scripts/release-notes.mjs --tag v1.3.0 --output <檔案>  寫入檔案
//
// - 比較的起點（上一個版本）：正式版取「在這個 commit 之前、最新的正式版」，所以正式版的說明涵蓋
//   期間所有預覽版的變更；預覽版取「在這個 commit 之前、最新的任何版本」，只列出上一個預覽版之後的變更。
// - 只列出 feat、fix、perf、revert（commitlint 已強制 Conventional Commits）；docs、chore、ci 等不列入。
//   破壞性變更（type 後的 ! 或 BREAKING CHANGE footer）另外列在最前面。
// - 合併 commit 不列入（--no-merges）：PR 的標題不影響說明，只看各個 commit。
//
// 測試：scripts/release-notes.test.mjs（pnpm test:scripts）
import { realpathSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { compareVersions, isPrerelease, versionFromTag } from './release-version.mjs';
import { createGit, isOnBranch, listTags } from './verify-release.mjs';

export const SECTIONS = [
  ['feat', '新功能'],
  ['fix', '錯誤修正'],
  ['perf', '效能改進'],
  ['revert', '還原'],
];

const HEADER = /^(\w+)(?:\(([^)]*)\))?(!)?: (.+)$/;
const BREAKING_FOOTER = /^BREAKING[ -]CHANGE: ([\s\S]+)/m;

/** 解析一個 commit；標題不是 Conventional Commits 格式時回傳 null */
export function parseCommit({ sha, subject, body = '' }) {
  const header = HEADER.exec(subject.trim());
  if (!header) return null;
  const footer = BREAKING_FOOTER.exec(body);
  return {
    sha,
    type: header[1],
    scope: header[2] ?? '',
    description: header[4].trim(),
    breaking: Boolean(header[3] || footer),
    // footer 只取第一段（之後的段落多半是其他 footer，例如 Co-Authored-By）
    breakingNote: footer ? footer[1].split(/\n\s*\n/)[0].trim() : '',
  };
}

/**
 * 上一個版本的 tag：見檔案開頭的說明。
 * @param {{ version: string, tags: string[], isAncestor: (tag: string) => boolean }} options
 *   tags 為所有 tag 名稱（可含要發布的這一個）；isAncestor 回傳該 tag 是否在要發布的 commit 之前
 */
export function findPreviousTag({ version, tags, isAncestor }) {
  const stable = !isPrerelease(version);
  let previous = null;
  for (const tag of tags) {
    const other = versionFromTag(tag).version;
    if (!other || compareVersions(other, version) >= 0) continue;
    if (stable && isPrerelease(other)) continue;
    if (previous && compareVersions(other, previous.version) <= 0) continue;
    if (!isAncestor(tag)) continue;
    previous = { tag, version: other };
  }
  return previous?.tag ?? null;
}

function formatItem(commit, repoUrl, text = commit.description) {
  const scope = commit.scope ? `**${commit.scope}:** ` : '';
  const short = commit.sha.slice(0, 7);
  const link = repoUrl ? `[${short}](${repoUrl}/commit/${commit.sha})` : short;
  return `* ${scope}${text} (${link})`;
}

/** 依 scope 排序（沒有 scope 的排最後），同 scope 維持原本的順序 */
const byScope = (a, b) => (a.scope || '\uffff').localeCompare(b.scope || '\uffff');

/**
 * 產生版本說明（Markdown）。
 * @param {{ commits: ReturnType<typeof parseCommit>[], tag: string, previousTag: string | null, repoUrl?: string }} options
 *   commits 依時間由舊到新
 */
export function renderNotes({ commits, tag, previousTag, repoUrl = '' }) {
  const parsed = commits.filter(Boolean);
  const blocks = [];

  const breaking = parsed.filter((commit) => commit.breaking).sort(byScope);
  if (breaking.length) {
    blocks.push(
      [
        '### ⚠ 破壞性變更',
        '',
        ...breaking.map((c) => formatItem(c, repoUrl, c.breakingNote || c.description)),
      ].join('\n'),
    );
  }
  for (const [type, title] of SECTIONS) {
    const items = parsed.filter((commit) => commit.type === type).sort(byScope);
    if (items.length) {
      blocks.push([`### ${title}`, '', ...items.map((c) => formatItem(c, repoUrl))].join('\n'));
    }
  }
  if (!blocks.length) {
    blocks.push('這個版本沒有新功能或錯誤修正（只有文件、建置流程或相依套件的維護）。');
  }

  if (previousTag) {
    const range = `${previousTag}...${tag}`;
    blocks.push(`**完整變更**：${repoUrl ? `[${range}](${repoUrl}/compare/${range})` : range}`);
  }
  return `${blocks.join('\n\n')}\n`;
}

/** GitHub 上的 repo 網址：Actions 中取自環境變數，本機取自 origin 的網址；無法判斷時回傳空字串 */
function repoUrlFrom(git) {
  const { GITHUB_SERVER_URL: server, GITHUB_REPOSITORY: repo } = process.env;
  if (server && repo) return `${server}/${repo}`;
  try {
    const remote = git('remote', 'get-url', 'origin');
    const match = /github\.com[/:]([^/]+\/[^/]+?)(?:\.git)?$/.exec(remote);
    return match ? `https://github.com/${match[1]}` : '';
  } catch {
    return '';
  }
}

/** 讀取 from..to 之間（不含合併 commit）的 commit，由舊到新 */
export function readCommits(git, from, to) {
  const range = from ? `${from}..${to}` : to;
  return git('log', '--no-merges', '--reverse', '--format=%H%x1f%s%x1f%b%x1e', range)
    .split('\x1e')
    .map((record) => record.trim())
    .filter(Boolean)
    .map((record) => {
      const [sha, subject, body] = record.split('\x1f');
      return parseCommit({ sha, subject, body });
    });
}

function main(args) {
  const option = (name) => {
    const index = args.indexOf(`--${name}`);
    return index === -1 ? undefined : args[index + 1];
  };
  const tag = option('tag');
  const result = versionFromTag(tag);
  if ('error' in result) throw new Error(result.error);

  const git = createGit();
  const sha = git('rev-parse', '--verify', `refs/tags/${tag}^{commit}`);
  const previousTag = findPreviousTag({
    version: result.version,
    tags: listTags(git),
    isAncestor: (other) => isOnBranch(git, `refs/tags/${other}^{commit}`, sha),
  });
  const notes = renderNotes({
    commits: readCommits(git, previousTag, sha),
    tag,
    previousTag,
    repoUrl: repoUrlFrom(git),
  });

  const output = option('output');
  if (output) {
    writeFileSync(output, notes);
    console.log(
      `✓ 已產生 ${tag} 的版本說明（比較起點：${previousTag ?? '第一個 commit'}）→ ${output}`,
    );
  } else {
    process.stdout.write(notes);
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(`✗ 無法產生版本說明：${error.message}`);
    process.exit(1);
  }
}
