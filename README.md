# Anchor UI

<p>
  <a href="https://github.com/mirageapache/Anchor_UI/actions/workflows/ci.yml"><img src="https://github.com/mirageapache/Anchor_UI/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI" /></a>
  <a href="https://github.com/mirageapache/Anchor_UI/releases/latest"><img src="https://img.shields.io/github/v/release/mirageapache/Anchor_UI?sort=semver" alt="Release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/mirageapache/Anchor_UI" alt="License: MIT" /></a>
  <a href="https://mirageapache.github.io/Anchor_UI/"><img src="https://img.shields.io/badge/docs-Storybook-ff4785?logo=storybook&logoColor=white" alt="Storybook" /></a>
</p>

> 跨專案前端共用 UI 元件庫（Enterprise Shared Web Component Library）

Anchor UI 是一套以 **Web Component（[Lit](https://lit.dev/)）** 實作的跨框架共用元件庫，提供單一的視覺與互動標準，可直接用在 **Vue 3、Angular、React** 或純 HTML 應用中，不必為每個框架各寫一套元件。

**線上元件文件**：<https://mirageapache.github.io/Anchor_UI/>（Storybook：每個元件的範例、互動展示與 API 表）

---

## 核心特性

- **框架無關**：基於瀏覽器標準的 Custom Elements，同一份元件在各框架中共用。
- **按需載入**：每個元件都有獨立入口，只打包用到的元件。
- **Design Tokens**：色彩、字體、間距、圓角與動態皆為 CSS 變數，可單獨引入，也可覆寫成自己的品牌樣式。
- **深淺雙主題**：由 `<html data-theme="dark">` 切換，執行期平滑過渡。
- **無障礙**：鍵盤操作、焦點管理與螢幕閱讀器標示皆經 axe-core 檢測，文字對比符合 WCAG AA。
- **表單整合**：輸入類元件為 form-associated custom element，可參與原生 `<form>` 提交、驗證與重設，也支援 Vue `v-model` 與 Angular 表單。
- **輕量解耦**：不綁定整頁版型，抽屜、導覽列、頁尾、彈窗皆為獨立元件，可自由組合。
- **TypeScript**：附完整型別宣告。

---

## 元件一覽

每個元件都可從個別入口按需載入（`import '@anchor-ui/core/<入口>'`），用法與 API 表（屬性、事件、slot、CSS part）見[線上文件](https://mirageapache.github.io/Anchor_UI/)各元件的 Docs 頁。

| 分類 | 元件                                                         | 標籤                                                                                                | 入口                                                                        |
| ---- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 基礎 | 按鈕、圖示按鈕、標籤、鍵帽、載入指示、進度條                 | `aui-button`、`aui-icon-button`、`aui-tag`、`aui-kbd`、`aui-spinner`、`aui-progress`                | `button`、`icon-button`、`tag`、`kbd`、`spinner`、`progress`                |
| 表單 | 輸入框、欄位、下拉選單、分段控制器、開關、核取方塊、輸出框   | `aui-input`、`aui-field`、`aui-select`、`aui-segmented`、`aui-switch`、`aui-checkbox`、`aui-output` | `input`、`field`、`select`、`segmented`、`switch`、`checkbox`、`output`     |
| 浮層 | 提示氣泡、彈出面板、下拉選單、通知、彈窗、確認對話框         | `aui-tooltip`、`aui-popover`、`aui-menu`、`aui-toast`、`aui-modal`、`aui-alert`                     | `tooltip`、`popover`、`menu`、`toast`、`modal`、`alert`                     |
| 複合 | 卡片、摺疊面板、檔案拖放區、收藏鈕、頁面標題區、程式碼檢視區 | `aui-card`、`aui-accordion`、`aui-dropzone`、`aui-favorite-btn`、`aui-page-header`、`aui-code-view` | `card`、`accordion`、`dropzone`、`favorite-btn`、`page-header`、`code-view` |
| 導覽 | 側邊抽屜、頂部導覽列、頁尾、麵包屑導覽、分頁                 | `aui-drawer`、`aui-navbar`、`aui-footer`、`aui-breadcrumb`、`aui-tabs`                              | `drawer`、`navbar`、`footer`、`breadcrumb`、`tabs`                          |

`aui-header`（`header`）自 `1.2.0` 起棄用，請改用 `aui-page-header`，`2.0.0` 將移除。

Toast 與 Alert 另有以程式呼叫的服務：`ToastService`（`@anchor-ui/core/toast`）、`AlertService`（`@anchor-ui/core/alert`）。

---

## 在其他專案中導入 (Installation)

> 套件以 [GitHub Releases](https://github.com/mirageapache/Anchor_UI/releases) 附上的 tarball 發布（不在 npm registry 上）。以下以 `v1.3.0` 為例，換成需要的版本即可。

### 1. 前置需求

- **需要打包工具**（Vite、Angular CLI、webpack 等）：套件為純 ESM，並以 bare import 引用 `lit`，需由打包工具解析，無法直接用 `<script>` 載入。
- **TypeScript** 的 `moduleResolution` 需為 `"bundler"`、`"node16"` 或 `"nodenext"`，才能解析 `@anchor-ui/core/button` 這類子路徑入口（Vite 與 Angular 新專案的預設值皆符合）。
- **ESM-only**：不提供 CommonJS 輸出。在 CommonJS 環境（如部分 Jest / SSR 設定）中，請把 `@anchor-ui/core` 加入打包工具的轉換清單（例如 Vite 的 `ssr.noExternal`、Jest 的 `transformIgnorePatterns`）。

### 2. 安裝

直接以 Release 附檔的網址安裝（repo 為公開，不需登入）：

```bash
npm install https://github.com/mirageapache/Anchor_UI/releases/download/v1.3.0/anchor-ui-core-1.3.0.tgz
# 或
pnpm add https://github.com/mirageapache/Anchor_UI/releases/download/v1.3.0/anchor-ui-core-1.3.0.tgz
```

- `package.json` 的相依會記錄成這個網址，其他人安裝時會下載同一個檔案；`lit` 與 `@floating-ui/dom` 會一併自動安裝。
- 也可以先下載 tarball 再安裝：`gh release download v1.3.0 --repo mirageapache/Anchor_UI --pattern "*.tgz"`，接著 `npm install ./anchor-ui-core-1.3.0.tgz`。這種做法需把 `.tgz` 提交進專案，否則其他人安裝不到。

### 3. 載入樣式

在應用程式進入點載入**其中一個**樣式檔：

| 檔案                         | 內容                                                                                                | 何時使用                             |
| ---------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `@anchor-ui/core/styles.css` | Design Tokens + 全域 reset 與基礎樣式（`box-sizing`、`margin: 0`、`body` 字型與背景色、focus 樣式） | 新專案（推薦）                       |
| `@anchor-ui/core/tokens.css` | 只有 Design Tokens（CSS 變數，含深色主題）                                                          | 既有專案已有自己的 reset，不想被覆蓋 |

```ts
// main.ts
import '@anchor-ui/core/styles.css';
```

- `styles.css` 已包含 tokens，不需要再載入 `tokens.css`。
- SCSS 專案也可改用原始碼：`@use '@anchor-ui/core/tokens';`、`@use '@anchor-ui/core/reset';`。
  已有自己的 reset、只載入 `tokens.css` 的專案可以單獨引用表格樣式與元件升級前的版面規則：`@use '@anchor-ui/core/table';`、`@use '@anchor-ui/core/undefined';`。
  這兩個入口是全域樣式，請放在全域的樣式檔（Angular 的 `angular.json` `styles` 或 `src/styles.scss`、Vue 的進入點），不要放在元件樣式裡：
  Angular 的元件樣式與 Vue 的 `<style scoped>` 會把選擇器限定在該元件自己的範本，其他頁面的元件不會套用；兩者合計約 7 kB，也會超過 Angular 單一元件樣式的預設預算。
- TypeScript 專案若對 CSS import 報 `TS2882`（找不到型別宣告），代表缺少 `/// <reference types="vite/client" />`；Vite 範本預設已有（`src/vite-env.d.ts`）。

### 4. 載入字型

套件只定義字型的 tokens，**不附字型檔**。請自行引入 Inter 與 JetBrains Mono，否則會退回系統字型。

方式 A — npm 套件（打包工具專案推薦）：

```bash
npm install @fontsource/inter @fontsource/jetbrains-mono
```

```ts
// main.ts
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/jetbrains-mono/400.css';
```

方式 B — Google Fonts（HTML `<head>`）：

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&family=JetBrains+Mono:wght@400;500&display=swap"
  rel="stylesheet"
/>
```

**中文字型**：中日韓字元使用 `--font-cjk`，預設為各平台內建的繁體中文字型（`'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei'`），不需要另外載入。
其他語系的網站在 `:root` 覆寫這個變數（寫在載入 `styles.css` / `tokens.css` 之後）：

```css
:root {
  --font-cjk: 'PingFang SC', 'Noto Sans SC', 'Microsoft YaHei'; /* 簡體中文 */
  /* 日文：'Hiragino Sans', 'Noto Sans JP', 'Yu Gothic UI' */
}
```

輸入框與標籤預設使用等寬字型，欄位標題預設轉成大寫並加寬字距；以中文為主的介面可以整站調整：

```css
:root {
  --aui-input-font-family: var(--font-ui); /* <aui-input> 改用一般字型 */
  --aui-tag-font-family: var(--font-ui); /* <aui-tag> 改用一般字型 */
  --aui-field-label-text-transform: none; /* <aui-field> 標題不轉大寫 */
  --aui-field-label-letter-spacing: normal;
}
```

### 5. 註冊元件

```ts
// 方式 A — 按需載入（推薦）：只註冊用到的元件，未引用的元件不會進入打包結果
import '@anchor-ui/core/button';
import '@anchor-ui/core/tooltip';

// 方式 B — 全量載入：一次註冊所有元件
import '@anchor-ui/core';
```

載入後即可在 HTML / 範本中使用 `<aui-button>` 等標籤：

```html
<aui-button variant="primary">送出</aui-button>
```

- 元件會自動註冊自己內部用到的元件，例如 `@anchor-ui/core/icon-button` 會一併註冊 `<aui-tooltip>`。但放進其他元件裡的元件需另行載入：`@anchor-ui/core/field` 不會註冊放在欄位中的 `<aui-input>` / `<aui-output>` / `<aui-select>` / `<aui-segmented>` / `<aui-switch>` / `<aui-checkbox>`。
- 型別可從全量入口或個別入口取得，例如 `import type { ButtonVariant } from '@anchor-ui/core/button'`。
- 全域服務從各自的入口取得：`import { ToastService } from '@anchor-ui/core/toast'`、`import { AlertService } from '@anchor-ui/core/alert'`。

### 6. 框架設定（Vue 3 / Angular / React）

**Vue 3（Vite）**：告訴 Vue 編譯器 `aui-` 開頭的標籤是自訂元素，否則會出現「Failed to resolve component」警告：

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: { isCustomElement: (tag) => tag.startsWith('aui-') },
      },
    }),
  ],
});
```

```ts
// src/main.ts
import { createApp } from 'vue';
import App from './App.vue';
import '@anchor-ui/core/styles.css';
import '@anchor-ui/core/button';

createApp(App).mount('#app');
```

**在 Vue 範本中綁定屬性**：Vue 只在元素上有**同名 property** 時直接設定 property，否則寫成 HTML attribute，而 `false` 會寫成字串 `"false"`。元件的布林屬性只看 attribute 是否存在，因此多字的布林屬性以 kebab-case 動態綁定 `false` 時，會被當成 **true**：

```html
<!-- ✗ 寫成 attribute full-width="false"，按鈕仍是全寬 -->
<aui-button :full-width="isWide">送出</aui-button>

<!-- ✓ 以下三種寫法都會正確設定 false -->
<aui-button :fullWidth="isWide">送出</aui-button>
<aui-button :full-width.camel="isWide">送出</aui-button>
<aui-button :full-width="isWide || null">送出</aui-button>
```

- 動態綁定多字的屬性時一律使用 camelCase（或 `.camel` 修飾符）。注意 `.prop` 不會轉換名稱，`:full-width.prop` 設定的是名為 `full-width` 的 property，元件讀不到。
- 單字的屬性（`:disabled`、`:open`）與陣列 / 物件屬性（`:options`、`:columns`）元素上都有同名 property，直接綁定即可。
- 靜態寫在範本中的布林屬性（`<aui-button full-width>`）不受影響。

**範本型別檢查（vue-tsc）**：在宣告檔（如 `src/env.d.ts`）的開頭加入下列參考，`vue-tsc` 就會檢查 `aui-*` 的屬性值與事件處理器的 `detail` 型別，編輯器也會提供自動完成：

```ts
// src/env.d.ts
/// <reference types="vite/client" />
/// <reference types="@anchor-ui/core/vue" />
```

- 屬性型別取自元件，例如 `variant` 為 `ButtonVariant`、`:options` 為 `SegmentedOption[]`；寫錯值時 `vue-tsc` 會報錯。
- 事件處理器的參數為 `CustomEvent<Detail>`，例如 `@aui-file-drop` 為 `CustomEvent<FileDropDetail>`；行內函式的 `event.detail` 會自動推斷型別，不需再手動標註。
- `/// <reference>` 必須寫在檔案最上方（任何陳述式之前），否則會被當成一般註解。
- 靜態 attribute 以字串撰寫也會檢查：`heading-level="2"`、`lines="3"`、`close-on-escape="false"` 可通過，`heading-level="9"` 會報錯。
- 範本只有 `vue-tsc` 會檢查（`tsc` 不檢查 `.vue` 檔）。`@anchor-ui/core/vue` 只有型別宣告，不可在程式中 import。
- `tsconfig.json` 的 `moduleResolution` 需為 `bundler`、`node16` 或 `nodenext`（才會讀取套件的 `exports`；Vite 專案預設為 `bundler`）。`vue` 是元件庫的選用 peerDependency，型別宣告會從專案安裝的 `vue` 取得型別。

**Angular**：在使用 `aui-` 標籤的元件（或 NgModule）加上 `CUSTOM_ELEMENTS_SCHEMA`，樣式加進 `angular.json`，元件在 `main.ts` 註冊：

```ts
// app.component.ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppComponent {}
```

```jsonc
// angular.json → projects.<app>.architect.build.options
"styles": ["node_modules/@anchor-ui/core/dist/styles.css", "src/styles.css"]
```

```ts
// src/main.ts
import '@anchor-ui/core/button';
```

**React 19**：React 19 起原生支援自訂元素，不需額外設定，載入元件後即可在 JSX 中使用：

```tsx
// src/main.tsx
import '@anchor-ui/core/styles.css';
import '@anchor-ui/core/button';
import '@anchor-ui/core/segmented';
import '@anchor-ui/core/dropzone';
```

```tsx
<aui-button variant="primary" fullWidth onClick={save}>儲存</aui-button>
<aui-segmented options={modes} value={mode} onInput={(event) => setMode(event.currentTarget.value)} />
<aui-dropzone onaui-file-drop={(event) => upload(event.detail.files)} />
```

- 屬性直接寫成 JSX 屬性，React 19 會設定元素的 property，陣列與物件（`options`、`columns`）也可以；數值與布林寫成 `lines={3}`、`disabled`，名稱使用 camelCase（`fullWidth`、`headingLevel`，型別檢查以 property 名稱為準）。
- **先載入元件再渲染**：React 只在元素已有同名 property（元件已註冊）時設定 property，否則改寫成 attribute——camelCase 的名稱會變成元件不認得的小寫 attribute（`fullwidth`），陣列會變成 `"[object Object]"`。請在 `createRoot().render()` 之前 import 用到的元件入口；以動態 import 延後載入時，等載入完成再渲染使用它的元件。
- `aui-` 自訂事件以 `on` 加上事件名稱監聽：`onaui-file-drop`、`onaui-select`；原生事件沿用 React 的 `onClick`、`onInput`。
- 表單元件以 `value` 加 `onInput` 受控，處理器中以 `event.currentTarget.value` 取得目前的值。
- **JSX 型別**：在宣告檔（如 `src/env.d.ts`）開頭加入 `/// <reference types="@anchor-ui/core/react" />`，`tsc` 會檢查屬性值與事件處理器的 `detail` 型別（需要 `@types/react` 19，`moduleResolution` 為 `bundler`、`node16` 或 `nodenext`）。注意 TypeScript 不檢查含連字號的 JSX 屬性名稱：拼錯的事件（`onaui-fle-drop`）或 kebab-case 的屬性不會報錯，屬性請用 camelCase。
- **React 18 以前**：所有屬性都寫成 attribute，陣列與物件會被轉成字串（如 `"[object Object]"`），`disabled={false}` 會寫成 `disabled="false"` 而被視為 true；JSX 也無法監聽 `aui-` 事件。請升級至 React 19；無法升級時，以 [`@lit/react`](https://www.npmjs.com/package/@lit/react) 的 `createComponent` 包裝元件（屬性設為 property、事件對應為 React 的 props），或以 `ref` 取得元素後自行設定 property 並 `addEventListener`。

完整可執行的設定可參考 [`examples/vue3`](examples/vue3)、[`examples/angular`](examples/angular) 與 [`examples/react`](examples/react)；Angular SSR 見[伺服器端渲染](#11-伺服器端渲染angular-ssr)。

### 7. 綁定表單元件

`<aui-input>`、`<aui-select>` 與 `<aui-segmented>` 會在元件上分派原生 `input` / `change`（觸發時 `value` 已更新），可直接使用框架的雙向綁定：

```html
<!-- Vue 3：設定 isCustomElement 後即可使用 v-model（含 .lazy 與輸入法組字） -->
<aui-input v-model="text"></aui-input>
<aui-segmented v-model="mode" :options="modes"></aui-segmented>

<!-- Angular：自訂元素需加上 ngDefaultControl，才會套用內建的 DefaultValueAccessor -->
<aui-input name="text" [(ngModel)]="text" ngDefaultControl required></aui-input>
<aui-segmented [formControl]="mode" [options]="modes" ngDefaultControl></aui-segmented>
```

- **可以用 `v-model` / `ngModel` 的只有 `<aui-input>`、`<aui-select>` 與 `<aui-segmented>`**（都以 `value` 加 `input` 事件同步）。其他元件的狀態請以屬性加事件綁定，例如 Vue：
  - `<aui-modal>`、`<aui-drawer>`、`<aui-popover>`、`<aui-menu>`：`:open="isOpen" @aui-after-hide="isOpen = false"`
  - `<aui-switch>`、`<aui-checkbox>`：`:checked="enabled" @change="enabled = $event.target.checked"`（狀態是 `checked` 不是 `value`；Angular 為 `[checked]="enabled" (change)="enabled = $any($event.target).checked"`，React 為 `checked={enabled} onChange={(e) => setEnabled(e.currentTarget.checked)}`）
  - `<aui-tabs>`：`:value="tab" @aui-change="tab = $event.detail.value"`
  - `<aui-favorite-btn>`：`:favorite="isFavorite" @aui-change="isFavorite = $event.detail.favorite"`
- **選項寫原生的 `<option>`**：`<aui-select>` 的選項是直接子層的 `<option>`（可用 `<optgroup>`、`<hr>`），`<aui-segmented>` 除了 `options` 屬性也接受 `<option>`；`v-for` / `@for` / `map` 照常使用，增減會自動同步：

  ```html
  <aui-select v-model="model" placeholder="請選擇模型">
    <option v-for="item in models" :key="item.id" :value="item.id">{{ item.name }}</option>
  </aui-select>
  ```

  選項由 API 稍後載入時可以先綁定 `value`：對應的選項出現時自動選取。反過來，選取中的選項被移除時 `value` 保留原值，
  畫面上沒有選取任何項目、表單不送出值（`required` 時為 `valueMissing`），之後再加入該選項會自動選回；
  `<aui-select>` 與 `<aui-segmented>` 都是如此，要判斷目前是否選到選項，請看 `<aui-select>` 的 `selectedIndex` 或比對選項清單。

  下拉面板在 Chrome / Edge 135、Safari 27 起套用元件庫的樣式，其餘瀏覽器（如 Firefox）顯示系統原生的下拉選單。

- **`label` 不會顯示在畫面上**：`<aui-input>`、`<aui-select>`、`<aui-segmented>` 的 `label` / `description` 只是給螢幕閱讀器的無障礙名稱與描述（`<aui-switch>`、`<aui-checkbox>` 看得見的文字寫在標籤內：`<aui-switch>自動同步</aui-switch>`，`label` 只用於沒有文字時）。需要看得見的標題時，請用 `<aui-field label="…">` 包住控制項（標題會自動成為控制項的無障礙名稱，不必再寫一次 `label`）：

  ```html
  <aui-field label="名稱" description="顯示在清單中的名稱">
    <aui-input name="name" required></aui-input>
  </aui-field>
  ```

- **數值欄位**：`<aui-input type="number" min="1" max="50">`。`value` 仍是字串（`v-model` 得到字串，需要數字時用 `v-model.number` 或讀取元素的 `valueAsNumber`）；未設定 `step` 時只接受整數，小數請設定 `step="0.1"` 或 `step="any"`。
- 也可以直接放在原生 `<form>` 中：值會隨表單提交，`required` 等驗證、`form.reset()` 與 `<fieldset disabled>` 皆有效，單行輸入框按 Enter 會送出表單。
- Angular 的驗證器（如 `required`）、touched 狀態與 `control.disable()` / `enable()` 皆可運作；元件自己的範圍驗證（`min` / `max` 的 `validity.rangeOverflow` 等）不會傳到 Angular 的控制項，數值範圍請另外加 `Validators.min` / `Validators.max`；其他事件請直接綁定原生 `(change)` 或 `aui-` 前綴的自訂事件。
- 與原生 `<input>` 相同，同一個元素不可同時設定 `value` 屬性與 `v-model`。
- 在 happy-dom、jsdom 等測試環境中，表單元件會改以 light DOM 的隱藏 `<input>` 提交值（happy-dom 沒有 `attachInternals`；jsdom 的 `ElementInternals` 只有 `role` 等無障礙屬性，沒有 `setFormValue`），不需另外設定。提交、`form.reset()` 與 `<aui-button type="submit">` / `"reset"` 都能運作，但表單的驗證（`form.checkValidity()`、送出前的檢查）不包含元件：`required` 等驗證請以元件本身的 `checkValidity()` / `validity` 測試，送出被擋下的行為請在真實瀏覽器驗證。
- 以 Vitest + happy-dom 測試 Angular 時，zone.js 無法正確包裝 happy-dom 的 `MutationObserver`，需在 zone.js 之前載入修正（參考 [`examples/angular/src/test-setup-happy-dom.ts`](examples/angular/src/test-setup-happy-dom.ts)）。happy-dom 也不會把 Shadow DOM 內的事件 retarget 到元件本身，輸入法組字這類依賴 `event.target` 的行為請在真實瀏覽器驗證。

### 8. 切換主題

```ts
import { setTheme, toggleTheme } from '@anchor-ui/core';

setTheme('dark'); // 或 'light'
setTheme('system'); // 跟隨作業系統的 prefers-color-scheme，系統設定改變時隨之切換
toggleTheme();
```

- `setTheme` / `getTheme` / `toggleTheme` 只由全量入口 `@anchor-ui/core` 匯出，引用它們會一併註冊所有元件。只想按需載入時，可直接設定 `document.documentElement.dataset.theme = 'dark'`（移除該屬性即回到淺色）。
- `getTheme()` 回傳實際套用的 `light` / `dark`；跟隨系統時 `getThemePreference()` 回傳 `system`（`<html>` 帶有 `data-theme-preference="system"`）。
- `<aui-navbar>` 內建主題切換開關，會跟著 `<html data-theme>` 同步；加上 `theme-system` 時改為「淺色 → 深色 → 跟隨系統」的三態按鈕。

### 9. 內建文字與多語系

元件內建的文字（按鈕名稱、提示、螢幕閱讀器讀到的狀態與說明）預設為繁體中文。以 `registerLocale(lang, strings)` 註冊其他語言的文字後，元件依 `<html lang>` 選用；切換 `lang` 或之後才註冊時，已顯示的元件會隨之更新。

```ts
import { registerLocale } from '@anchor-ui/core/locale'; // 不註冊任何元件；全量入口 @anchor-ui/core 也有匯出
import { en } from '@anchor-ui/core/locales/en'; // 內附的完整英文訊息表

registerLocale('en', en);
registerLocale('ja', { dialog: { close: '閉じる' }, field: { copy: '{label}をコピー' } }); // 可只提供部分

document.documentElement.lang = 'en';
```

- **選用順序**：元件屬性（如 `close-label`、`search-label`）> `<html lang>` 完全相符的語言 > 主要語言（註冊 `en` 也適用於 `en-US`）> 預設的繁體中文。語言標籤不分大小寫，缺少（或值為 `undefined`）的鍵值逐一回到預設值。Segmented 的必填訊息沒有註冊時使用瀏覽器的原生訊息。
- **樣板**：含 `{name}` 的文字會代入內容，可依語言調整語序，例如 `field.copy: 'Copy {label}'`、`footer.external: '{label} (opens in a new tab)'`。不含 `{name}` 時比照舊版的屬性接在內容之前或之後（見下一點），內容不會遺失。完整的鍵值與說明見 `AuiLocaleStrings` 型別，預設值為唯讀的 `DEFAULT_LOCALE_STRINGS`（要改文字請用 `registerLocale()`）。
- **舊版的文字屬性**：`copy-label`、`clear-label` 等屬性不含 `{label}` 時，沿用舊版把屬性值接在欄位標題之前的寫法，既有設定的結果不變；含 `{label}` 時當作樣板。屬性設為空字串時的結果也與舊版相同（例如 `accept-label=""` 仍不顯示前綴，`close-label=""` 仍回到預設名稱）。
- **快捷鍵鍵帽**：非 Apple 平台的修飾鍵名稱（`navbar.keyCtrl` 等，例如德文鍵盤的 `Strg`）也在訊息表中；Apple 平台使用 ⌃ ⌥ ⇧ ⌘ 符號。
- 同一頁面只會使用一種語言（`<html lang>`）；元件本身的 `lang` 屬性不影響內建文字。伺服器端渲染時沒有 `<html lang>` 可讀，Shadow DOM 內的文字也不在伺服器端輸出，`registerLocale()` 在伺服器端呼叫不會出錯。

### 10. 監聽 `aui-` 自訂事件

元件的自訂事件皆以 `aui-` 開頭，會冒泡並穿出 Shadow DOM（`bubbles` + `composed`），方便在外層統一監聽。代價是**內層元件的同名事件也會傳到外層**：例如 Modal 內容中的 Tooltip（包含 `<aui-icon-button>`、`<aui-field>` 複製鈕的提示）或巢狀 Modal 關閉時，外層 Modal 的 `aui-hide` 監聽器同樣會收到，且這些事件不一定帶有 `detail.reason`。只處理元件自身的事件時，請先比對事件來源：

```ts
modal.addEventListener('aui-hide', (event) => {
  if (event.target !== event.currentTarget) return; // 來自內層的 Tooltip / Modal
  console.log((event as CustomEvent<{ reason: string }>).detail.reason);
});
```

### 11. 伺服器端渲染（Angular SSR）

伺服器端只輸出元件的標籤、attribute 與標籤內的文字，瀏覽器載入元件庫後才升級為完整的元件（建立 Shadow DOM、套用樣式）；Angular 的 hydration 會沿用伺服器輸出的 DOM。元件內部（Shadow DOM）不在伺服器端渲染，因此 JS 載入前的畫面與搜尋引擎只看得到標籤內的文字。

- **載入元件庫**：在元件檔或 `main.ts` import 都可以，伺服器端 import 不會出錯（Lit 在 Node 會提供最小的 `HTMLElement` / `customElements` 實作）。
- **屬性綁定**：範本中的靜態 attribute（`variant="primary"`）會出現在伺服器輸出的 HTML；`[options]`、`[headingLevel]` 這類 property 綁定只在瀏覽器端套用。
- **命令式 API**：`setTheme()`、`ToastService`、`AlertService` 只在瀏覽器端呼叫：放在事件處理中，或頁面載入時放在 `afterNextRender`（只在瀏覽器端執行）。`constructor`、`ngOnInit` 會在伺服器與瀏覽器各執行一次，誤在伺服器端呼叫時：`setTheme()` 與 `ToastService` 不做任何事（由瀏覽器端那一次顯示）；`AlertService` 需要使用者回應，回傳的 Promise 會以「只能在瀏覽器端使用」的錯誤 reject。

```ts
import { afterNextRender, Component } from '@angular/core';
import { setTheme, ToastService } from '@anchor-ui/core';

@Component({/* … */})
export class AppComponent {
  constructor() {
    afterNextRender(() => {
      setTheme(localStorage.getItem('theme') === 'dark' ? 'dark' : 'light');
      ToastService.info('歡迎回來');
    });
  }
}
```

- **主題**：`setTheme()` 不會影響伺服器輸出的 `<html>`，深色主題的使用者會先看到淺色頁面，hydration 後才切換。要避免時，在伺服器端渲染時就設定 `<html>` 的 `data-theme`（例如依 cookie 透過 Angular 的 `DOCUMENT` 設定）。
- **升級前的版面**：元件 JS 載入前，標籤內的文字會以未套用樣式的狀態顯示。可以先隱藏尚未升級的元件，但請逐一列出標籤：單獨的 `:not(:defined)` 也會選到 `<app-root>` 等 Angular 元件（它們不是自訂元素），整個頁面都會被隱藏。

```css
aui-button:not(:defined),
aui-card:not(:defined) {
  visibility: hidden;
}
```

- **以 property 傳入內容的元件**：Segmented 的 `options`、Breadcrumb 的 `items`、Footer 的 `columns` 只在瀏覽器端套用，元件升級前是空的。
  `styles.css` 已為它們預留升級後的高度（Segmented 40px、Breadcrumb 一行、Footer 貼齊頁面底部），載入時下方內容不會被推開。
  內容較多時以 CSS 變數調整：例如窄螢幕上會換成兩行的階層導覽設定 `--aui-breadcrumb-reserved-height: calc(2 * var(--text-sm) * var(--leading-normal))`，沒有 `items` 時（例如首頁）不要輸出 `<aui-breadcrumb>` 或設為 `0`，
  頁尾下方還有內容時設定 `--aui-footer-reserved-height`（預設不預留）。`<aui-spinner>`、`<aui-progress>`、`<aui-input>`、`<aui-select>`、`<aui-switch>`、`<aui-checkbox>` 同樣預留了升級後的大小（多行的 `<aui-input multiline>` 以預設的 3 列預留，`rows` 不同時設定 `--aui-input-reserved-height`）；`<aui-field>` 的 `label` / `description` 在升級前先以相同的樣式顯示，裡面的控制項不會移動。只載入 `tokens.css` 的 SCSS 專案可以 `@use '@anchor-ui/core/undefined';`，或自行加上同樣的規則：

```css
:where(aui-segmented:not(:defined, [hidden])) {
  display: inline-block;
  min-height: 40px;
  vertical-align: middle;
}
:where(aui-breadcrumb:not(:defined, [hidden])) {
  display: block;
  min-height: calc(var(--text-sm) * var(--leading-normal));
}
```

Segmented 的寬度依選項而定無法預留：與它同一行的後續內容升級時仍會水平移動，建議讓它單獨一行或放在固定寬度的容器中。

- **以子元素宣告內容的元件**：`<aui-select>`、`<aui-segmented>` 的 `<option>` 在升級前隱藏（否則會先以文字顯示）。
  `<aui-tabs>` 在升級前先排成升級後的版面（分頁一列、分隔線、面板），高度不變，並且只顯示第一個面板；選取的不是第一個分頁時，請在伺服器輸出的未選取面板上先寫 `hidden`（元件升級後會自行管理）。

- **伺服器的 Host 檢查**：Angular 19.2 起，SSR 伺服器只接受 `angular.json` 的 `security.allowedHosts` 中列出的 Host，其他 Host 的請求會改為客戶端渲染（伺服器 log 出現 `Header "host" … is not allowed`），與元件庫無關。

完整可執行的設定可參考 [`smoke/angular-ssr`](smoke/angular-ssr)（Angular 21、zoneless；CI 中以 tarball 安裝並檢查伺服器輸出與 hydration）。

### 12. 調整控制項的尺寸與圓角

按鈕、輸入框與下拉選單的高度、內距、字級與圓角可以用 CSS 變數調整。變數會繼承：設定在 `:root` 影響整個網站，設定在某個容器上只影響其中的元件。

```css
/* 例：較緊湊的工具列（36px 高），與膠囊形按鈕 */
.toolbar {
  --aui-button-min-height: 36px;
  --aui-button-padding-inline: 16px;
  --aui-input-padding-block: 6.5px; /* 一行文字 21px + 上下內距 13px + 邊框 2px = 36px */
  --aui-select-padding-block: 6.5px;
}
.pill {
  --aui-button-radius: 999px;
}
```

- `<aui-button>`：`--aui-button-min-height`、`--aui-button-padding-inline`、`--aui-button-font-size`、`--aui-button-radius`。沒有設定的項目維持 `size`（`sm` / `md` / `lg`）的預設值；設定後對三種尺寸都生效。
- `<aui-input>`：`--aui-input-padding-block`、`--aui-input-padding-inline`、`--aui-input-font-size`、`--aui-input-radius`（字型見「載入字型」的 `--aui-input-font-family`）。
- `<aui-select>`：`--aui-select-padding-block`、`--aui-select-padding-inline`、`--aui-select-font-size`、`--aui-select-radius`。
- `--aui-button-min-height` 是最小高度：小於文字高度的值沒有作用。
- 變數只影響所在容器裡的元件：`AlertService` 產生的對話框加在 `<body>` 下，要一併調整請設定在 `:root`。
- 輸入框與下拉選單的高度由「一行文字 + 上下內距 + 邊框」決定，沒有獨立的高度變數；可點擊的控制項建議至少維持 24px 高（WCAG 2.5.8）。

### 13. 表格樣式

資料表格沒有對應的元件：`styles.css` 提供加在原生 `<table>` 上的樣式，語意與無障礙維持原生的 `<thead>`、`<th scope>`、`<caption>`（只載入 `tokens.css` 的專案沒有這些樣式）。

```html
<div class="aui-table-scroll" tabindex="0" role="region" aria-labelledby="orders-caption">
  <table class="aui-table aui-table--hover">
    <caption id="orders-caption">
      本月訂單
    </caption>
    <thead>
      <tr>
        <th scope="col">編號</th>
        <th scope="col">客戶</th>
        <th scope="col" class="aui-table__numeric">金額</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">ORD-1001</th>
        <td>王小明</td>
        <td class="aui-table__numeric">1,250</td>
      </tr>
    </tbody>
  </table>
</div>
```

- `.aui-table`：寬度填滿容器，欄標題有底色，列與列之間有分隔線。修飾類別：`aui-table--striped`（隔列底色）、`aui-table--hover`（滑鼠所在的列）、`aui-table--compact`（較小的內距）、`aui-table--nowrap`（儲存格不換行，搭配捲動容器）。
- `.aui-table__numeric`：加在數值欄的 `<th>` / `<td>` 上，靠右對齊並使用等寬數字。
- `.aui-table-scroll`：外框、圓角與捲動。欄位放不下時水平捲動；設定 `--aui-table-max-height` 後可垂直捲動，欄標題固定在頂端。鍵盤使用者要能捲動它，請加上 `tabindex="0"`、`role="region"` 與名稱（`aria-labelledby` 指向 `<caption>`，或 `aria-label`）。
- 內距與字級：`--aui-table-cell-padding-block`（預設 12px）、`--aui-table-cell-padding-inline`（預設 16px）、`--aui-table-font-size`（預設 `--text-sm`）。有捲動容器時請寫在 `.aui-table-scroll` 上（會繼承到表格），它為固定表頭預留的捲動距離才會跟著改變；多列的欄標題請自行設定 `scroll-padding-block-start`。個別儲存格的樣式用一個 class 就能覆寫。
- 隔列與滑過的列的底色可用 `--aui-table-stripe-color`、`--aui-table-hover-color` 指定。樣式只套用到表格自己的儲存格，放在儲存格裡的另一個 `<table>` 不受影響。
- 表格裡的次要文字請用 `--color-text-secondary`：`--color-text-muted` 在條紋列與滑過的列上對比低於 4.5:1。
- `.aui-table-scroll` 放在 flex / grid 項目裡時，該項目需要 `min-width: 0`，否則表格的最小寬度會把版面撐開。列印時不捲動，整張表格都會印出。
- 排序、分頁、選取列等行為請由專案自行實作（排序按鈕放在 `<th>` 裡，`aria-sort` 寫在該 `<th>` 上）；窄螢幕改成卡片式排列也不在範圍內。

### 14. 不使用打包工具：以 `<script>` 載入

沒有打包工具的頁面（靜態網頁、後端範本、原型）可以改用套件裡的單一檔案 `dist/anchor-ui.bundle.js`：它已包含 Lit 與定位用的相依套件並經過壓縮，載入後註冊所有元件。把它與 `dist/styles.css` 從 `node_modules/@anchor-ui/core/dist/`（或解開的 tarball）複製到網站的靜態目錄即可：

```html
<link rel="stylesheet" href="/vendor/anchor-ui/styles.css" />
<script type="module" src="/vendor/anchor-ui/anchor-ui.bundle.js"></script>

<aui-button variant="primary">送出</aui-button>

<script type="module">
  // 匯出內容與 '@anchor-ui/core' 相同；同一個網址只會執行一次
  import { setTheme, ToastService } from '/vendor/anchor-ui/anchor-ui.bundle.js';

  setTheme('system');
  document.querySelector('aui-button').addEventListener('click', () => {
    ToastService.show({ message: '已送出', variant: 'success' });
  });
</script>
```

- 打包檔內含 Lit（BSD-3-Clause）與 Floating UI（MIT），散布時請連同 `dist/anchor-ui.bundle.LICENSE.txt` 一起放。
- 英文介面：`dist/locales/en.js` 沒有相依，可以一併複製後 `import { en } from '/vendor/anchor-ui/locales/en.js'`，再以打包檔匯出的 `registerLocale('en', en)` 註冊。
- 這是 ES module，必須以 `type="module"` 載入（支援度與元件庫本身相同），不提供 UMD / 全域變數版本。
- 約 88 kB（gzip），不論用到幾個元件都是整份載入。**使用打包工具的專案請維持第 5 節的寫法**：從打包檔 import 會多帶一份 Lit，也無法 Tree-shaking。
- 同一個頁面不要同時載入打包檔與個別入口（元件只會註冊一次，但程式會重複下載）。
- 有 Vite 等工具、只是想取得檔案網址時可用 `import url from '@anchor-ui/core/bundle.js?url'`。

---

## 升級版本

到 [GitHub Releases](https://github.com/mirageapache/Anchor_UI/releases) 查看新版本的變更說明，再以新版本的網址重新安裝。

- 以網址安裝的相依不會被 `npm update` 自動升級，版本完全由網址決定，需手動更換。
- 版號遵循 SemVer；`-beta` 結尾的是預覽版，正式專案請使用正式版。
- 版本規則、升級後的檢查清單與各版本需要注意的變更見[升級遷移手冊](doc/anchor-ui-upgrade-guide.md)。

---

## 參與開發

專案結構、開發與建置指令、測試與發布流程見[開發指南](doc/development.md)。

---

## 授權 (License)

本專案以 [MIT License](./LICENSE) 授權，Copyright (c) 2026 mirageapache。發布的套件（GitHub Release 的 tarball）也附有同一份 `LICENSE`。
