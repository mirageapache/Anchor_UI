// 版號工具：SemVer 解析與比較、由 tag 決定發布的版號，以及 tag 能否發布的規則。
// 發布以 tag 觸發，版號取自 tag（repo 中的 package.json 不隨發布修改），
// 由 verify-release.mjs、release-tag.mjs、release-notes.mjs、pack.mjs 與 smoke-test.mjs 共用。
//
// 測試：scripts/release-version.test.mjs（pnpm test:scripts）
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');

// SemVer 2.0.0：MAJOR.MINOR.PATCH，可選的預覽標籤（-alpha、-beta.1…）與建置資訊（+…）
export const SEMVER =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

/** 是否為預覽版：只看建置資訊（+ 之後）以外的部分是否含預覽標籤，例如 1.0.0+build-5 是正式版 */
export const isPrerelease = (value) => value.split('+')[0].includes('-');

/** 解析 SemVer；不合法時回傳 null */
export function parseVersion(value) {
  const match = SEMVER.exec(value);
  if (!match) return null;
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    prerelease: match[4] ? match[4].split('.') : [],
    build: match[5] ?? '',
  };
}

const NUMERIC = /^\d+$/;

/** 依 SemVer 2.0.0 第 11 節比較兩個版號（忽略建置資訊）：a < b 回傳負數，相同回傳 0，a > b 回傳正數 */
export function compareVersions(a, b) {
  const x = parseVersion(a);
  const y = parseVersion(b);
  if (!x || !y) throw new Error(`無法比較不合法的版號：${!x ? a : b}`);
  for (const key of ['major', 'minor', 'patch']) {
    if (x[key] !== y[key]) return x[key] - y[key];
  }
  // 有預覽標籤的版本較舊：1.0.0-beta < 1.0.0
  if (!x.prerelease.length || !y.prerelease.length) {
    return y.prerelease.length - x.prerelease.length;
  }
  for (let i = 0; i < Math.max(x.prerelease.length, y.prerelease.length); i++) {
    const p = x.prerelease[i];
    const q = y.prerelease[i];
    // 前面都相同時，識別碼較少的較舊：1.0.0-beta < 1.0.0-beta.1
    if (p === undefined) return -1;
    if (q === undefined) return 1;
    if (p === q) continue;
    const pNumeric = NUMERIC.test(p);
    const qNumeric = NUMERIC.test(q);
    // 純數字識別碼依數值比較，且比含字母的識別碼舊
    if (pNumeric && qNumeric) return Number(p) - Number(q);
    if (pNumeric) return -1;
    if (qNumeric) return 1;
    return p < q ? -1 : 1;
  }
  return 0;
}

/**
 * 由 tag 取得要發布的版號：tag 須為 v<SemVer>，且不含建置資訊（+…）。
 * @returns {{ version: string } | { error: string }}
 */
export function versionFromTag(tag) {
  if (!tag) return { error: '沒有指定 tag，例如 v1.3.0 或 v1.3.0-beta.1' };
  if (!tag.startsWith('v') || !parseVersion(tag.slice(1))) {
    return { error: `tag「${tag}」不是 v<版號> 格式，例如 v1.3.0 或 v1.3.0-beta.1` };
  }
  if (tag.includes('+')) {
    return { error: `tag「${tag}」含建置資訊（+…），套件管理器比較版本時會忽略這一段，請勿使用` };
  }
  return { version: tag.slice(1) };
}

/**
 * 這次建置要寫入產物的版號：有 RELEASE_TAG（release.yml 傳入要發布的 tag）時取自 tag，
 * 否則使用 package.json 的 version（開發用的版號，CI 與本機建置皆是）。
 */
export function releaseVersion(env = process.env) {
  if (env.RELEASE_TAG) {
    const result = versionFromTag(env.RELEASE_TAG);
    if ('error' in result) throw new Error(`RELEASE_TAG：${result.error}`);
    return result.version;
  }
  return JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf-8')).version;
}

/**
 * 檢查新版本與既有版本的先後順序：
 * - 預覽版必須比所有既有版本（含預覽版）都新：同一個預覽版號不會發兩次，也不會發出比正式版還舊的預覽版。
 * - 正式版必須比所有既有正式版都新（可以在較新的預覽版之後發布，例如有 1.4.0-beta.1 時仍可發 1.3.0）。
 *
 * @param {string} version 要發布的版號
 * @param {string[]} existing 既有版本的版號（不含要發布的這一個；不合法的會被忽略）
 * @returns {string | null} 不符合時的說明
 */
export function checkVersionOrder(version, existing) {
  const prerelease = isPrerelease(version);
  const compared = existing.filter(
    (other) => parseVersion(other) && (prerelease || !isPrerelease(other)),
  );
  const newest = compared.reduce(
    (max, other) => (max === null || compareVersions(other, max) > 0 ? other : max),
    null,
  );
  if (newest !== null && compareVersions(version, newest) <= 0) {
    return prerelease
      ? `預覽版必須比所有既有版本新，但已有 v${newest}`
      : `正式版必須比所有既有正式版新，但已有 v${newest}`;
  }
  return null;
}

/** 正式版只從 main 發布；預覽版可以從 develop 或 main 發布 */
export const allowedBranches = (version) =>
  isPrerelease(version) ? ['develop', 'main'] : ['main'];
