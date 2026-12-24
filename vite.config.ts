import { defineConfig } from 'vite';
import { resolve } from 'path';
import dts from 'vite-plugin-dts';
import { listComponents } from './scripts/components.mjs';
import { releaseVersion } from './scripts/release-version.mjs';

// L-01: index.ts 的 VERSION 常數在建置時寫入。發布時（release.yml 設定 RELEASE_TAG）取自 tag 的版號，
// 其他時候取自 package.json 的 version（repo 中的版號不隨發布修改，見 scripts/release-version.mjs）。
const version: string = releaseVersion();

// TASK-201: 每個元件資料夾（具 index.ts 者）自動成為一個個別入口，
// 產出 dist/components/<name>/index.js，供消費端按需引用（@anchor-ui/core/<name>）。
const componentEntries = Object.fromEntries(
  listComponents(import.meta.dirname).map((name) => [
    `components/${name}/index`,
    resolve(import.meta.dirname, 'src/components', name, 'index.ts'),
  ]),
);

export default defineConfig({
  define: {
    __PKG_VERSION__: JSON.stringify(version),
  },
  plugins: [
    dts({
      insertTypesEntry: true,
      include: ['src/**/*.ts'],
      // 測試、stories 與測試工具不屬於發布內容
      // src/internal 為不對外的共用模組，不發布其型別；例外是元件公開類別的型別所引用的模組
      // （modal-dialog：AuiModal、AuiDrawer 的父類別；popup-trigger：AuiButton、AuiIconButton
      // 實作的觸發元素介面；checkable：AuiSwitch、AuiCheckbox 的父類別），否則元件的型別檔無法解析
      exclude: [
        'src/**/*.test.ts',
        'src/stories/**',
        'src/test-utils/**',
        'src/internal/**/!(modal-dialog|popup-trigger|checkable).ts',
        // 上一條的例外以檔名開頭比對，會連 modal-dialog.styles.ts、checkable.styles.ts 一起放行：樣式模組不是型別的一部分
        'src/internal/**/*.styles.ts',
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
    },
  },
  build: {
    lib: {
      // M-05: 本套件為純 ESM 格式（intentionally ESM-only）。
      // Web Components / Lit 本身即 ESM-native，不提供 CJS 輸出。
      // 若消費端使用 CommonJS 環境（如部分 Jest / Angular SSR 設定），
      // 請在 bundler 設定中將 @anchor-ui/core 加入 esmExternals 或轉換清單。
      // TASK-201: 全量入口（註冊所有元件）＋各元件個別入口（按需載入，支援 Tree-shaking）
      entry: {
        index: resolve(import.meta.dirname, 'src/index.ts'),
        ...componentEntries,
        // 不註冊元件的入口：內建文字訊息表（TASK-604），只用個別元件入口的專案也能註冊語言
        locale: resolve(import.meta.dirname, 'src/locale.ts'),
        'locales/en': resolve(import.meta.dirname, 'src/locales/en.ts'),
      },
      name: 'AnchorUI',
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      // lit 由消費端提供；@floating-ui/dom 列於 dependencies，交由消費端打包以避免重複
      external: [/^lit/, /^@floating-ui\//],
      // 注意：package.json 的 sideEffects 也會作用於本身建置（且優先於 treeshake.moduleSideEffects）。
      // 被視為無副作用的模組中，僅為註冊元件的 import（如 icon-button 的 `import '../tooltip/index.js'`）
      // 會在建置時被移除，因此 sideEffects 須包含 "./src/**/*.ts"，讓本身建置不因此刪減任何程式。
      // （src/components 不在發布的 files 中，此路徑對消費端沒有影響；pnpm verify:package 會檢查此情況）
      output: {
        // 保留原始碼的模組結構逐檔輸出（dist/components/button/button.js…），
        // 消費端打包工具才能以模組為單位 Tree-shaking，且 JS 與 .d.ts 路徑一致
        preserveModules: true,
        preserveModulesRoot: 'src',
        assetFileNames: (assetInfo) => {
          if (
            assetInfo.names?.some((n) => n.endsWith('.css')) ||
            assetInfo.name?.endsWith('.css')
          ) {
            return 'styles.css';
          }
          return '[name][extname]';
        },
      },
    },
    sourcemap: true,
    emptyOutDir: true,
  },
});
