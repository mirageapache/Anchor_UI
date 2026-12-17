// scripts/release-version.mjs 的測試：版號解析、比較與發布順序的規則。
//   pnpm test:scripts
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  allowedBranches,
  checkVersionOrder,
  compareVersions,
  isPrerelease,
  parseVersion,
  releaseVersion,
  versionFromTag,
} from './release-version.mjs';

describe('parseVersion', () => {
  it('parses the core version, prerelease identifiers and build metadata', () => {
    assert.deepEqual(parseVersion('1.3.0-beta.2+build.5'), {
      major: 1,
      minor: 3,
      patch: 0,
      prerelease: ['beta', '2'],
      build: 'build.5',
    });
  });

  it('rejects invalid versions', () => {
    for (const value of ['1.3', '01.0.0', '1.0.0-', '1.0.0-beta..1', 'v1.0.0', '']) {
      assert.equal(parseVersion(value), null, value);
    }
  });
});

describe('compareVersions', () => {
  it('follows the SemVer 2.0.0 precedence example', () => {
    const ordered = [
      '1.0.0-alpha',
      '1.0.0-alpha.1',
      '1.0.0-alpha.beta',
      '1.0.0-beta',
      '1.0.0-beta.2',
      '1.0.0-beta.11',
      '1.0.0-rc.1',
      '1.0.0',
      '1.0.1',
      '1.1.0-beta',
      '1.1.0',
      '2.0.0',
    ];
    for (let i = 0; i < ordered.length - 1; i++) {
      assert.ok(
        compareVersions(ordered[i], ordered[i + 1]) < 0,
        `${ordered[i]} < ${ordered[i + 1]}`,
      );
      assert.ok(
        compareVersions(ordered[i + 1], ordered[i]) > 0,
        `${ordered[i + 1]} > ${ordered[i]}`,
      );
    }
  });

  it('compares numbers numerically and ignores build metadata', () => {
    assert.ok(compareVersions('1.10.0', '1.9.0') > 0);
    assert.equal(compareVersions('1.0.0+a', '1.0.0+b'), 0);
  });

  it('throws on invalid versions', () => {
    assert.throws(() => compareVersions('1.0', '1.0.0'), /1\.0/);
  });
});

describe('isPrerelease', () => {
  it('looks only at the part before the build metadata', () => {
    assert.equal(isPrerelease('1.3.0-beta.1'), true);
    assert.equal(isPrerelease('1.3.0'), false);
    assert.equal(isPrerelease('1.3.0+build-5'), false);
  });
});

describe('versionFromTag', () => {
  it('strips the v prefix', () => {
    assert.deepEqual(versionFromTag('v1.3.0-beta.1'), { version: '1.3.0-beta.1' });
  });

  it('rejects missing, unprefixed, invalid and build-metadata tags', () => {
    for (const tag of [undefined, '', '1.3.0', 'v1.3', 'release-1.3.0', 'v1.3.0+build.1']) {
      assert.ok('error' in versionFromTag(tag), String(tag));
    }
  });
});

describe('releaseVersion', () => {
  it('uses RELEASE_TAG when it is set', () => {
    assert.equal(releaseVersion({ RELEASE_TAG: 'v2.0.0-beta.3' }), '2.0.0-beta.3');
  });

  it('throws on an invalid RELEASE_TAG instead of packing a wrong version', () => {
    assert.throws(() => releaseVersion({ RELEASE_TAG: 'v2.0' }), /RELEASE_TAG/);
  });

  it('falls back to the package.json version', () => {
    assert.ok(parseVersion(releaseVersion({})));
  });
});

describe('checkVersionOrder', () => {
  const existing = ['1.1.0', '1.2.0-beta', '1.2.0-beta.1'];

  it('accepts the next prerelease and the next stable release', () => {
    assert.equal(checkVersionOrder('1.2.0-beta.2', existing), null);
    assert.equal(checkVersionOrder('1.2.0', existing), null);
    assert.equal(checkVersionOrder('1.3.0-beta.1', existing), null);
  });

  it('rejects a prerelease that is not newer than every existing version', () => {
    assert.match(checkVersionOrder('1.2.0-beta.1', existing), /v1\.2\.0-beta\.1/);
    assert.match(checkVersionOrder('1.2.0-alpha', existing), /預覽版/);
    assert.match(checkVersionOrder('1.1.1-beta.1', ['1.2.0']), /v1\.2\.0/);
  });

  it('compares a stable release only with stable releases', () => {
    // 已有 1.4.0 的預覽版時，仍可發布 1.3.0 正式版
    assert.equal(checkVersionOrder('1.3.0', ['1.2.0', '1.4.0-beta.1']), null);
    assert.match(checkVersionOrder('1.2.0', ['1.2.0']), /正式版/);
    assert.match(checkVersionOrder('1.1.5', ['1.2.0']), /v1\.2\.0/);
  });

  it('accepts the first release and ignores invalid existing versions', () => {
    assert.equal(checkVersionOrder('0.1.0', []), null);
    assert.equal(checkVersionOrder('0.1.0', ['not-a-version']), null);
  });
});

describe('allowedBranches', () => {
  it('releases stable versions only from main', () => {
    assert.deepEqual(allowedBranches('1.3.0'), ['main']);
    assert.deepEqual(allowedBranches('1.3.0-beta.1'), ['develop', 'main']);
  });
});
