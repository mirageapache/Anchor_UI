// 產生不需要打包工具的單一檔案 dist/anchor-ui.bundle.js（需先完成 vite build）。
//
// dist/ 的其他檔案把 lit 與 @floating-ui/dom 留給使用端的打包工具解析（bare import），瀏覽器無法直接載入。
// 這個檔案把全量入口連同這兩個相依一起打包並壓縮，可以直接用 <script type="module" src="…"> 載入，
// 或從中 import（匯出內容與 @anchor-ui/core 相同：元件類別、setTheme、ToastService、registerLocale…）。
// 使用打包工具的專案不應引用它：會多打包一份 lit，也無法 Tree-shaking。
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { build } from 'esbuild';
import { releaseVersion } from './release-version.mjs';

const root = resolve(import.meta.dirname, '..');
const outfile = join(root, 'dist/anchor-ui.bundle.js');

const NOTICE_FILE = 'anchor-ui.bundle.LICENSE.txt';

const result = await build({
  entryPoints: [join(root, 'dist/index.js')],
  outfile,
  bundle: true,
  format: 'esm',
  platform: 'browser',
  // 與元件原始碼的語法基準相同，不另外降級
  target: 'es2022',
  minify: true,
  // 全量打包：不依 package.json 的 sideEffects 刪減（dist/index.js 對 components/index.js 的 bare import 會被略過並警告）
  ignoreAnnotations: true,
  // lit 的授權聲明集中保留在檔案結尾
  legalComments: 'eof',
  banner: {
    js: `/*! @anchor-ui/core ${releaseVersion()} | MIT License | 內含第三方套件，授權聲明見 ${NOTICE_FILE} */`,
  },
  metafile: true,
  logLevel: 'warning',
});

// 打包進來的第三方套件（lit、@floating-ui/*…）：它們的授權（MIT、BSD-3-Clause）要求隨散布的程式附上聲明全文。
// 由實際被打包的檔案找出套件，不寫死清單
const packages = new Map();
for (const input of Object.keys(result.metafile.inputs)) {
  const match = /^(.*node_modules\/((?:@[^/]+\/)?[^/]+))\//.exec(input.split('\\').join('/'));
  if (match) packages.set(match[2], match[1]);
}
const notices = [];
for (const [name, dir] of [...packages].sort(([a], [b]) => a.localeCompare(b))) {
  const license = ['LICENSE', 'LICENSE.md', 'LICENSE.txt']
    .map((file) => join(root, dir, file))
    .find((file) => existsSync(file));
  if (!license) {
    console.error(`✗ 找不到 ${name} 的授權檔（${dir}），無法產生 ${NOTICE_FILE}`);
    process.exit(1);
  }
  const { version } = JSON.parse(readFileSync(join(root, dir, 'package.json'), 'utf-8'));
  notices.push(`${name}@${version}\n${'-'.repeat(60)}\n${readFileSync(license, 'utf-8').trim()}\n`);
}
writeFileSync(
  join(root, 'dist', NOTICE_FILE),
  `anchor-ui.bundle.js 內含下列第三方套件：\n\n${notices.join('\n\n')}`,
);

// 內容的檢查（不含 import、註冊每個元件）在 pnpm verify:package
const code = readFileSync(outfile, 'utf-8');
console.log(`✓ ${NOTICE_FILE}：${[...packages.keys()].sort().join('、')}`);
console.log(`✓ dist/anchor-ui.bundle.js（${(code.length / 1024).toFixed(1)} kB，未經 gzip）`);
