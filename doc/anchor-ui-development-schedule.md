# Anchor UI — 開發排程與 Phase 階段規劃 (Development Schedule)

> **文件定位**：本文件依據 [`anchor-ui-components-list.md`] 所定義的 20 款獨立共用元件清單與 [`anchor-ui-planning.md`] 的工程策略，將共用元件庫的開發劃分為 **Phase 0 至 Phase 4** 五個階段（另有 `1.0.0` 之後的擴充階段 **Phase 5**，來源為 `1.0.0-beta` 的整合測試回饋），並完整納入 **Pre-commit 檢核、自動化測試、CI/CD 交付流水線與發布自動化** 等工程實作任務，提供具體任務拆解、跨框架驗證重點、預估工期與驗收標準，作為後續迭代開發的排程基準。

---

## 一、開發排程整體藍圖 (Roadmap Overview)

### 1. 核心開發與工程方針

1. **基底先行與品質防線 (Tokens & Quality First)**：樣式系統（Tokens）為單一事實來源，必須最先就定位；同時在第一天即建立 Git Hooks（Pre-commit）與基礎 CI，杜絕不良代碼合入。
2. **小步快跑、早期驗證 (PoC Early)**：Phase 1 僅挑選少數核心原子元件，立即以 `yalc` 軟連結接入 Vue 3 與 Angular 專案，提早暴露 Web Component 跨框架綁定問題。
3. **自動化驗證護航 (Test & A11y Automation)**：自 Phase 1 起導入單元/元件測試與 `axe-core` 無障礙自動化檢測，Phase 2 導入視覺回歸比對與 Bundle 體積監控。
4. **高頻核心優先 (High-Value First)**：Phase 2 優先實作常用功能，及早讓各專案享受到元件庫效益。
5. **發布流水線自動化 (CD & Release Automation)**：建立基於 Conventional Commits 與 release-please 的自動化語意發布流水線（CD），確保版本升級與 CHANGELOG 零人工作業失誤。

---

### 2. Phase 階段時程與工程流水線全景圖

```text
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Phase 0: 基礎建設、Tokens 系統與工程管線 (Foundation, Tokens & Engineering Setup)       │
│ [Tokens SCSS/CSS] ──▶ [Reset & Focus Ring] ──▶ [Storybook 基底]                         │
│ └── 工程任務: ESLint/Stylelint ──▶ Husky + lint-staged + Commitlint ──▶ GitHub Actions CI│
└───────────────────────────────────────────┬─────────────────────────────────────────────┘
                                            │ 依賴樣式變數、基底與 CI 防線
                                            ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Phase 1: 技術驗證、最小可用原子與測試基底 (PoC, Core Atoms & Testing Framework)         │
│ [Button] ──▶ [Tag] ──▶ [Tooltip] ──▶ [Icon Button]                                      │
│ ├── 測試任務: Web Test Runner / Vitest ──▶ axe-core 無障礙自動化測試 ──▶ CI Test Pipeline│
│ └── 跨框架驗證: yalc 軟連結至 Vue 3 / Angular 測試專案，驗證屬性/事件/主題切換           │
└───────────────────────────────────────────┬─────────────────────────────────────────────┘
                                            │ 依賴基礎原子與測試框架
                                            ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Phase 2: 高頻互動控制項、核心回饋與視覺回歸 (Form Controls, Core Feedback & Visual QA)  │
│ ├── 工程先行: Tree-shaking 建置架構 ──▶ size-limit 體積門禁 ──▶ 視覺回歸 ──▶ 浮層模組   │
│ ├── 表單元件: [Input & Field] ──▶ [Output] ──▶ [Segmented Control] ──▶ 跨框架表單       │
│ └── 浮層回饋: [Modal] ──▶ [Alert (基於 Modal)] ──▶ [Toast (Top Layer)]                  │
└───────────────────────────────────────────┬─────────────────────────────────────────────┘
                                            │ 依賴輸入與操作原子
                                            ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Phase 3: 業務複合型元件與自動化預覽 (Molecules, Business Containers & Preview CI)       │
│ [Card & Grid] ──▶ [Accordion / Doc] ──▶ [FileUpload Dropzone]                             │
│ [Favorite Toggle]  ──▶ [Header]          ──▶ [Kbd]                                     │
│ └── 工程任務: 跨框架 CI 整合冒煙測試 ──▶ Storybook 自動化部署 (GitHub Pages / PR Preview)│
└───────────────────────────────────────────┬─────────────────────────────────────────────┘
                                            │ 依賴基礎與複合元件
                                            ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Phase 4: 進階功能、獨立導覽抽屜與 CD 正式發布 (Advanced Features, Navigation & CD)      │
│ [Code View] ──▶ [Drawer] ──▶ [Navbar] ──▶ [Footer]                                      │
│ └── 工程任務: release-please CD 流水線 ──▶ GitHub Release 附 tarball 發布 (v1.0.0)      │
│ └── 導入任務: 目標專案正式鎖版導入 ──▶ 安全漏洞掃描 (npm audit / Dependabot)            │
└───────────────────────────────────────────┬─────────────────────────────────────────────┘
                                            │ 1.0.0 之後，依整合測試回饋擴充
                                            ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Phase 5: 框架整合強化與互動元件擴充 (Framework Integration & Interactive Components)    │
│ ├── SSR 相容: Node 載入檢查 ──▶ Angular SSR 冒煙測試 ──▶ SSR 使用文件                   │
│ ├── 型別宣告: 模板型別宣告 (Vue / React)                                                │
│ ├── 元件擴充: Accordion 無外框變體 ──▶ Card 圖示 slot                                   │
│ ├── 新元件: [Popover] ──▶ [Dropdown Menu (基於 Popover)] ──▶ [Breadcrumb]               │
│ └── 跨框架: React 19 範例與冒煙測試                                                     │
└───────────────────────────────────────────┬─────────────────────────────────────────────┘
                                            │ 1.1.0 之後，讓元件庫不依附單一專案
                                            ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Phase 6: 元件通用化與在地化 (Generalization & Localization)                             │
│ ├── 元件通用化: [Page Header] ──▶ Card 徽標 / 連結 slot ──▶ Navbar 可替換區塊           │
│ ├── 在地化: 內建文字訊息表 ──▶ 樣板字串取代字串拼接                                     │
│ ├── 小幅擴充: Output 中性狀態、Icon Button 錯誤文字、Tag 字型 hook                      │
│ ├── SSR: 元件升級前的版面穩定（以屬性傳入內容的元件）                                   │
│ └── 驗證: 第二個導入專案 ──▶ 2.0.0 移除清單                                             │
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 二、各階段詳細排程規劃 (Detailed Phase Breakdown)

---

### Phase 0：基礎建設、Tokens 系統與工程管線 (Foundation, Tokens & Engineering Setup)

- **階段定位**：建立元件庫工程骨架、樣式單一事實來源，以及本地與 CI 的第一道代碼品質防線。
- **預估工期**：1.5 週
- **主要目標**：
  1. 建立 Vite（Library Mode）+ Lit + TypeScript + SCSS 的套件工程架構。
  2. 將 `design-system.md` 規範完整轉化為獨立可引用的 CSS Custom Properties。
  3. 建置全域 Reset、焦點環、無障礙 Utility 與 Storybook 基礎展示環境。
  4. **建立完整的 Pre-commit 檢核機制與 GitHub Actions 基礎 CI 流水線**。

#### 任務拆解 (Task Breakdown)

| 任務代號     | 類別 | 工作項目                              | 說明與具體內容                                                                                                                                                                                                                                                    |
| ------------ | :--: | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **TASK-001** | 架構 | 元件庫工程初始化                      | 配置 `package.json`、`tsconfig.json`、Vite 打包腳本（ESM/DTS 產出）、Path Alias。                                                                                                                                                                                 |
| **TASK-002** | 樣式 | 色彩 Tokens 實作                      | 實作 `_colors.scss`，包含 Brand 主色、Surface 背景階層、Text 文字階層，以及 **6 種語意色**（Danger、Warning、Success、Info、Purple、Neutral）與 Dim/Border 衍生色。                                                                                               |
| **TASK-003** | 樣式 | 字型、間距、圓角與動態 Tokens         | 實作 `_typography.scss`（Inter / JetBrains Mono）、`_spacing.scss`（4px/8px 尺度）、`_radius.scss` 與 `_motion.scss`。                                                                                                                                            |
| **TASK-004** | 樣式 | 主題切換機制實踐                      | 於根目錄匯出 `:root`（淺色）與 `[data-theme="dark"]`（深色），確保深淺色平滑過渡（`transition: 200ms ease`）。                                                                                                                                                    |
| **TASK-005** | 樣式 | 全域 Base 樣式                        | 實作 Minimal Reset、雙層無障礙焦點環（`:focus-visible`）與輔助類別（`.sr-only`、`.section-label`、`.container`）。                                                                                                                                                |
| **TASK-006** | 展示 | Storybook 環境配置                    | 建立 Storybook 預覽環境，加入雙主題切換工具列外掛，撰寫 Design Tokens 視覺展示頁面。                                                                                                                                                                              |
| **TASK-007** | 工程 | 程式碼品質與靜態檢查配置              | 配置 **ESLint**（整合 `@typescript-eslint` 與 Lit 語法外掛）、**Prettier**（排版格式化）與 **Stylelint**（SCSS 變數與屬性排序）。                                                                                                                                 |
| **TASK-008** | 工程 | **Pre-commit 檢核機制建置**           | 導入 **Husky** + **lint-staged**：<br>1. `pre-commit` hook：僅對暫存檔案執行 ESLint、Stylelint、Prettier 修復與 `tsc --noEmit` 型別檢查。<br>2. `commit-msg` hook：導入 **Commitlint**，強制 Conventional Commits 規範（`feat:`, `fix:`, `docs:`, `chore:` 等）。 |
| **TASK-009** | 工程 | **基礎 CI 流程建置 (GitHub Actions)** | 建置 `.github/workflows/ci.yml`：在 PR 與 push 時自動執行代碼檢驗（Lint、Stylelint、Typecheck、Tokens 編譯打包驗證）。                                                                                                                                            |

#### 交付成果 (Deliverables)

- 獨立匯出之樣式產物：`@anchor-ui/tokens`（SCSS 源碼）與預編譯 `style.css`。
- 可正常運行的 Storybook，展示所有色彩調色盤、文字階層與間距格線。
- 運作正常的本地 Pre-commit Hook 與 GitHub Actions PR 驗證流水線。

#### 驗收條件 (Acceptance Criteria)

- [✅] 外部專案單純引入編譯後 CSS 即可直接使用所有 Design Tokens 變數。
- [✅] 切換 `html[data-theme="dark"]` 時，所有語意色、文字色、背景色自動且無閃爍切換。
- [✅] 提交代碼時，若有 Lint 錯誤、格式不合、型別不通過或 Commit 訊息未符合規範，Git commit 應被正確中斷阻擋。
- [✅] 發起 PR 時，GitHub Actions CI 能在 2 分鐘內完成靜態檢查與 Build 檢核。

---

### Phase 1：技術驗證、最小可用原子與測試基底 (PoC, Core Atoms & Testing Framework)

- **階段定位**：以最小高頻元件集驗證 Lit Web Component 與前端框架（Vue 3 / Angular）的整合能力，並建立自動化測試基底。
- **預估工期**：2.0 週
- **主要目標**：
  1. 實作 4 個高複用、邏輯單純之核心原子元件。
  2. 建立標準 Lit 元件結構模板（Props/Attributes、Custom Events、Shadow DOM 樣式封裝）。
  3. 透過 `yalc` 軟連結至實際 Vue 3 與 Angular 專案，驗證跨框架整合無阻礙。
  4. **建立單元測試、元件測試與無障礙（a11y）自動化檢驗管線**。

#### 任務拆解 (Task Breakdown)

| 任務代號     | 類別 | 工作項目                                     | 說明與具體內容                                                                                                                                                                                                                                                                |
| ------------ | :--: | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **TASK-101** | 元件 | `Button` 元件實作 (`<aui-button>`)           | 支援 Primary、Accent、Ghost、Danger 四種變體；支援 disabled、loading、active 點擊縮放、40px 最低觸控高度。                                                                                                                                                                    |
| **TASK-102** | 元件 | `Tag / Badge` 元件實作 (`<aui-tag>`)         | 採用 JetBrains Mono 等寬字體；支援 7 種語意色彩變體；全小寫標籤規範。                                                                                                                                                                                                         |
| **TASK-103** | 元件 | `Tooltip` 元件實作 (`<aui-tooltip>`)         | Shadcn 風格冷黑浮層；微縮放動態（0.95 -> 1.0）；浮動定位（Popper/Floating UI 或原生 Popover API 封裝）。                                                                                                                                                                      |
| **TASK-104** | 元件 | `Icon Button` 元件實作 (`<aui-icon-button>`) | 32×32px 觸控盒；內建 Copy/Download 狀態切換動態；結合 Tooltip 與無障礙標籤。                                                                                                                                                                                                  |
| **TASK-105** | 工程 | **元件單元測試框架建置** [✅]                | 配置 **Web Test Runner** + **`@open-wc/testing`** + **Playwright Chromium**，完成 4 大原子元件 38 項單元測試，總覆蓋率達 92.13%。                                                                                                                                             |
| **TASK-106** | 工程 | **無障礙自動化檢測 (a11y)** [✅]             | 於測試管線中整合 **`axe-core`**，為每個原子元件撰寫色彩對比度、ARIA 角色與鍵盤可聚焦性自動化測試（共 58 項 a11y 檢驗案例全數通過，淺色／深色主題皆涵蓋所有變體）。                                                                                                            |
| **TASK-107** | 整合 | **Vue 3 整合測試專案建立** [✅]              | 設定 `vite.config` 之 `compilerOptions.isCustomElement`；驗證 `@click`、props 綁定與響應式更新。                                                                                                                                                                              |
| **TASK-108** | 整合 | **Angular 整合測試專案建立** [✅]            | 引入 `CUSTOM_ELEMENTS_SCHEMA`；驗證屬性 `[variant]` 與自訂事件 `(aui-remove)`／`(aui-copy)`／`(aui-download)` 雙向連通性，事件皆由元件實際互動觸發（12 項整合測試全數通過）。原規劃之 `(auiChange)` 於 Phase 1 元件中不存在，已於 Phase 2 TASK-209 改以原生 `(change)` 補驗。 |
| **TASK-109** | 流程 | **yalc 本地開發工作流定型** [✅]             | 驗證 `yalc publish` ➜ `yalc add @anchor-ui/core` ➜ `yalc push` 元件熱更新流程；新增 `yalc:publish` / `yalc:push` / `dev:yalc` 腳本。                                                                                                                                          |
| **TASK-110** | 工程 | **CI 自動化測試管線整合** [✅]               | 擴充 GitHub Actions CI：新增自動執行元件單元測試、無障礙檢測與程式碼覆蓋率（Codecov / LCOV）產出。                                                                                                                                                                            |

#### 交付成果 (Deliverables)

- 4 款核心原子元件源碼與 Storybook 操作範例。
- 具備單元測試與 a11y 檢驗的自動化測試套件（覆蓋率門檻 ≥ 85%）。
- 跨框架整合範例專案（包含 Vue 3 與 Angular 示範頁面）。
- Anchor UI **v0.1.0-alpha** 版本發布（本地 yalc 套件）。

#### 驗收條件 (Acceptance Criteria)

- [✅] `<aui-button>`、`<aui-tag>`、`<aui-tooltip>`、`<aui-icon-button>` 在 Vue 3 與 Angular 中皆無需特殊 wrapper 即可原生使用。
- [✅] 元件內部樣式受 Shadow DOM 保護，同時能正常讀取外部全域 CSS Custom Properties（主題變數切換正常）。
- [✅] 所有元件通過 `axe-core` 檢驗，無任何 WCAG 2.1 AA 違規（淺色與深色主題皆涵蓋所有變體）。AAA 對比度（7:1）不列為目標。
- [✅] GitHub Actions CI 自動跑完所有測試案例，PR 綠燈才允許 Merge。（CI 已於 PR #1 實際執行並全數通過；`main` 以 Ruleset 強制透過 PR 並要求三項 CI 檢查通過）

---

### Phase 2：高頻互動控制項、核心回饋與視覺回歸 (Form Controls, Core Feedback & Visual QA)

- **階段定位**：打造涵蓋日常應用 80% 表單輸入與全域狀態回饋的核心控制項，並在開發元件**之前**先建立 Tree-shaking 建置架構、體積門禁與視覺回歸防線，讓本階段新增的每個元件從第一天就受到保護。
- **預估工期**：4.0 ~ 4.5 週
- **主要目標**：
  1. **工程防線先行**：調整建置架構使 Tree-shaking 生效、導入產物體積門禁（Bundle Size Guard）與自動化視覺回歸測試（Visual Regression），並建立共用浮層基礎模組。
  2. 完成等寬文字輸入框、標頭欄位容器與語意結果展示列，並可參與原生表單、與 Vue 3 / Angular 表單機制雙向綁定。
  3. 實作模式切換分段控制器，具備完整鍵盤巡覽無障礙支援。
  4. 實作 Modal 通用彈窗容器、以 Modal 為基礎的 Alert 提示對話框服務，以及全域 Toast 服務，提供跨專案統一的通知與彈窗體驗。

#### 設計原則（承接 Phase 1 經驗）

- **跨 Shadow DOM 的無障礙關聯**：`aria-describedby`、`aria-labelledby`、`<label for>` 等 IDREF 無法跨 Shadow DOM 邊界解析，標題與描述的關聯必須在目標元素所在的同一棵 tree 內完成，並以瀏覽器實際計算的無障礙樹驗證。
- **表單控制項事件**：原生 `change` 事件不具 `composed`，不會穿出 Shadow DOM，表單元件須在 host 上重新分派 `input` 與 `change`，且事件觸發時 `value` 屬性已同步更新。表單控制項沿用原生事件名稱以支援框架表單機制，其餘自訂事件維持 `aui-` 前綴。
- **浮層層級（Top Layer）**：Modal / Alert 使用原生 `<dialog>.showModal()`（Top Layer、背景 inert、ESC 由 `cancel` 事件處理）；Toast Viewport 使用 Popover API 進入 Top Layer。注意 modal dialog 開啟時，dialog 子樹以外的所有節點（包含 Top Layer 中較晚顯示的 popover）都會變為 inert，無法操作也不會被螢幕閱讀器播報；重新提升至最上層只能解決「看得到」，因此 Modal 開啟期間 Toast Viewport 必須移入最上層 modal 的 DOM 子樹（詳見 `note/04-top-layer.md`）。
- **環境相容**：`ElementInternals` 等 API 在 happy-dom 等測試環境不存在，須提供退回方案，不可在元件建構時直接拋錯。

#### 任務拆解 (Task Breakdown)

| 任務代號     | 類別 | 工作項目                                                             | 說明與具體內容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------ | :--: | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **TASK-201** | 工程 | **建置架構調整（Tree-shaking 與發布產物）** [✅]                     | 1. Vite 改為多入口（或 `preserveModules`），產出各元件獨立模組。<br>2. `package.json` `exports` 新增各元件入口（如 `@anchor-ui/core/button`），並以 `sideEffects` 僅標記會註冊元件與載入 CSS 的模組。<br>3. `@floating-ui/dom` 改為 external（已列於 `dependencies`），避免重複打包。<br>4. 型別宣告排除 `*.test.ts`、stories 與 `test-utils`。                                                                                                                                                                                    |
| **TASK-202** | 工程 | **Bundle 體積門禁監控 (Size Limit)** [✅]                            | 整合 **`size-limit`** 至 CI，逐一檢查各元件入口（gzip、不含消費端自備的 `lit`）。預算以 TASK-201 完成後的實測值為基準 **+10%**（參考 Phase 1 單檔實測：Button 3.2 KB、Tag 3.4 KB、Tooltip 11.1 KB、IconButton 16.8 KB，Tooltip 與 IconButton 含 floating-ui）；新元件於首次合併時建立基準。超出預算即 CI 失敗，並於 PR 留言列出差異。                                                                                                                                                                                              |
| **TASK-203** | 工程 | **視覺回歸測試建置 (Visual Regression)** [✅]                        | 沿用現有 Web Test Runner + Playwright，導入 **`@web/test-runner-visual-regression`**：<br>1. 於固定的 Playwright 官方容器中產生與比對基準圖，避免本機與 CI 的作業系統差異。<br>2. 測試環境自行載入 Inter 與 JetBrains Mono 字型檔（元件庫本身不打包字型），並等待 `document.fonts.ready`。<br>3. 以 `reducedMotion: 'reduce'` 停用轉場與動畫。<br>4. 基準圖納入版本控制；更新須透過 PR 並附差異圖供審查。<br>5. 先涵蓋 Phase 1 四個元件的淺色／深色主題。                                                                          |
| **TASK-204** | 工程 | **共用浮層基礎模組 (`src/internal/`)** [✅]                          | 供 Modal、Alert 與 Phase 4 Drawer 共用：<br>1. 背景捲動鎖定：支援巢狀開啟的計數，並補償捲軸寬度避免版面跳動。<br>2. 焦點返還：記錄開啟時實際聚焦的元素（穿透 Shadow DOM 逐層取得 `activeElement`），關閉後還原。<br>3. Top Layer 工具：堆疊順序（重新提升至最上層），以及 modal 開啟期間將浮層（如 Toast Viewport）移入最上層 modal 子樹、關閉後移回，避開 modal 造成的 inert 邊界。                                                                                                                                               |
| **TASK-205** | 工程 | 版本與發布產物規範 [✅]                                              | 補記 Phase 1 里程碑 `v0.1.0-alpha` 並建立 Git Tag；Phase 2 結束時更新為 `v0.2.0-beta`。Phase 4 導入 release-please 前，以 yalc 與 `npm pack` 產出之 tarball 交付測試專案。                                                                                                                                                                                                                                                                                                                                                         |
| **TASK-206** | 元件 | `Input & Field` 元件 (`<aui-input>`, `<aui-field>`) [✅]             | 支援單行／多行等寬輸入；Focus 雙層光環；整合 Field 標題列（Label + 右側快捷複製／清除按鈕，沿用 `<aui-icon-button>`）。<br>**表單參與**：form-associated（`ElementInternals.setFormValue`、`required` 驗證、`formResetCallback`、`formDisabledCallback`），不支援時退回隱藏 input。<br>**標題關聯**：`<aui-field>` 將標題與描述傳入 `<aui-input>`，由 input 於自身 Shadow DOM 內完成 label／描述關聯。                                                                                                                             |
| **TASK-207** | 元件 | `Output` 元件 (`<aui-output>`) [✅]                                  | 結果輸出框；左側 4px 垂直語意邊條（綠色成功／琥珀警告／紅色錯誤）；等寬字體與長文字換行溢位防護；成功／警告／錯誤狀態除顏色外亦以文字或 `role` 傳達。                                                                                                                                                                                                                                                                                                                                                                              |
| **TASK-208** | 元件 | `Segmented Control` 元件 (`<aui-segmented>`) [✅]                    | 膠囊軌道單選切換器；選中項高亮背景過渡；採 radiogroup 模式（roving tabindex：Tab 僅停留在選中項，左右方向鍵／Home／End 巡覽並自動選取）；form-associated，於 host 分派 `input` 與 `change`。                                                                                                                                                                                                                                                                                                                                       |
| **TASK-209** | 整合 | 表單元件跨框架整合測試 [✅]                                          | 於 `examples/vue3` 與 `examples/angular` 驗證：Vue 3 `v-model`（`input` 事件時讀取 host 的 `value`）與 Angular `ngModel` / `formControl`（搭配 `ngDefaultControl`）雙向同步；一併補驗 Phase 1 TASK-108 遺留的表單事件綁定（原規劃之 `(auiChange)` 改以原生 `(change)` 驗證）。                                                                                                                                                                                                                                                     |
| **TASK-210** | 元件 | `Modal` 通用彈窗外框容器 (`<aui-modal>`) [✅]                        | 以原生 `<dialog>.showModal()` 實作（Top Layer、背景 inert、`::backdrop` 模糊遮罩）；大中小三種尺寸規格（sm/md/lg）；Header/Body/Footer 插槽；ESC 與點擊遮罩關閉（可配置）；使用 TASK-204 的捲動鎖定與焦點返還；分派可取消的 `aui-show` / `aui-hide` 與 `aui-after-show` / `aui-after-hide` 事件。                                                                                                                                                                                                                                  |
| **TASK-211** | 元件 | `Alert` 提示與確認對話框 (`<aui-alert>`, `AlertService`) [✅]        | **以 `<aui-modal>` 為基礎組成**，不重複實作焦點、捲動與 ESC 邏輯；SweetAlert2 風格成功／失敗／警告／資訊向量圖示（遵循減少動畫設定）；`AlertService.alert()` / `confirm()` / `prompt()` 回傳 Promise；Enter 確認、ESC 取消；破壞性確認的初始焦點落在取消鈕；支援於 Modal 內再開啟。                                                                                                                                                                                                                                                |
| **TASK-212** | 元件 | `Toast Notification` 元件與服務 (`<aui-toast>`, `ToastService`) [✅] | 右下角堆疊 Viewport（Popover API 進入 Top Layer，新通知出現時重新提升至最上層；Modal 開啟期間透過 TASK-204 移入最上層 modal 子樹，確保仍可見、可操作且可被播報）；Success、Error、Warning、Info、Loading 5 種狀態；`ToastService.success('複製成功')` 等單例 API，並支援更新既有通知（如 Loading 轉 Success）；佇列管理與同時顯示上限；以 live region 播報（Error 為 `role="alert"`，其餘為 `role="status"`）；滑鼠懸停或聚焦時暫停自動關閉；單例以 `globalThis` 上的 `Symbol.for()` 共用，避免微前端重複載入時產生多個 Viewport。 |
| **TASK-213** | 展示 | 表單與回饋 Storybook 交互測試 [✅]                                   | 以 `storybook/test` 撰寫複雜表單與非同步通知的 play function 互動情境，並以 `@storybook/addon-vitest`（Vitest browser mode + Playwright Chromium）於 CI 執行，之後再執行 `build-storybook`。                                                                                                                                                                                                                                                                                                                                       |
| **TASK-214** | 工程 | CI 擴充與時間預算 [✅]                                               | 新增 Visual Regression 與 Size Limit job（與既有 job 平行執行），並將 `examples/vue3`、`examples/angular` 的生產建置納入 CI；整體 PR CI 維持在 8 分鐘內完成。                                                                                                                                                                                                                                                                                                                                                                      |

#### 交付成果 (Deliverables)

- 6 款高頻互動元件（Input & Field、Output、Segmented Control、Modal、Alert、Toast）與全域回饋單例服務（`ToastService`、`AlertService`）。
- 共用浮層基礎模組（捲動鎖定、焦點返還、Top Layer 堆疊）。
- 支援個別元件入口與 Tree-shaking 的建置產物。
- 雙主題截圖快照比對測試機制。
- CI Bundle Size 檢查與 PR 差異報告。
- Anchor UI **v0.2.0-beta** 版本（以 yalc 與 `npm pack` tarball 交付；正式交付方式於 Phase 4 TASK-405 定為 GitHub Release 附 tarball）。

#### 驗收條件 (Acceptance Criteria)

**工程防線**

- [✅] 元件庫 Tree-shaking 正常運作：消費端僅引用 Button 時，打包結果不含其他元件的程式碼（以自動化測試驗證）。
- [✅] size-limit 於 CI 逐一檢查各元件入口，超出預算（基準 +10%）時 PR 檢查失敗並留言列出差異。
- [✅] 視覺回歸測試在深淺色模式下皆通過比對，像素差異 > 0.1% 時 CI 自動阻擋；同一 commit 重跑結果一致，無偶發失敗。
- [✅] 發布產物不含測試、stories 與 `test-utils` 檔案；`package.json` 版本與 Git Tag 對齊里程碑。（發布產物內容由 `pnpm verify:package` 檢查；`v0.2.0-beta` 已由 PR #8 發布並建立 Git Tag）
- [✅] PR CI 全部 job 於 8 分鐘內完成。

**表單控制項**

- [✅] Input 與 Segmented Control 於 host 上分派 `input` 與 `change` 事件，事件觸發時 `value` 已更新；Vue 3 `v-model` 與 Angular `ngModel`（`ngDefaultControl`）皆可雙向同步。
- [✅] 表單元件可參與原生 `<form>`：提交時帶出 `name` / `value`、`required` 未填時阻擋提交、`form.reset()` 還原初始值、`<fieldset disabled>` 時一併停用。
- [✅] `<aui-field>` 的標題與描述可被讀出為輸入框的無障礙名稱與描述（以瀏覽器實際計算的無障礙樹驗證）。
- [✅] Segmented Control 可用方向鍵、Home、End 巡覽並選取，Tab 僅停留在選中項。
- [✅] Output 長文字安全換行、無橫向溢位，成功／警告／錯誤狀態不只依賴顏色傳達。

**浮層與回饋**

- [✅] Toast 具備佇列管理能力，多筆通知快速觸發時依序垂直堆疊，不產生位置重疊破版；Modal 或 Alert 開啟時，Toast 仍顯示於最上層、可操作且可被螢幕閱讀器播報。（以 Chromium 無障礙樹驗證 Modal 內的 live region 未被 inert，並以 Tab 鍵抵達通知）
- [✅] Toast 以 live region 播報內容，滑鼠懸停或聚焦時暫停自動關閉（WCAG 2.2.1）。
- [✅] Modal 與 Alert 開啟時正確鎖定背景捲動（巢狀開啟時正確計數）、背景不可互動、ESC 可關閉；關閉後焦點返還至觸發元素（含位於 Shadow DOM 內的觸發元素）。

**品質基準（延續 Phase 1）**

- [✅] 所有新元件通過 `axe-core` 檢驗，無任何 WCAG 2.1 AA 違規（淺色與深色主題皆涵蓋所有變體），且可完整以鍵盤操作。
- [✅] 單元測試覆蓋率維持 statements / functions / lines ≥ 85%、branches ≥ 75%。

---

### Phase 3：業務複合型元件與自動化預覽 (Molecules, Business Containers & Preview CI)

- **階段定位**：提供可直接拼裝出完整工具產品頁面、分類首頁與說明文件的複合元件，並建置預覽站台持續部署。
- **預估工期**：2.0 ~ 2.5 週
- **主要目標**：
  1. 實作工具首頁展示核心：Card（自適應 Grid）與 Header。
  2. 實作檔案上傳拖放區與說明文件收折手風琴。
  3. 實作微互動輔助元件：Favorite Toggle 按鈕與 Kbd 鍵帽。
  4. **建立跨框架 CI 整合冒煙測試與 Storybook 預覽站台自動化部署**。

#### 任務拆解 (Task Breakdown)

| 任務代號     | 類別 | 工作項目                                             | 說明與具體內容                                                                                                                                                                                                                                                              |
| ------------ | :--: | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **TASK-301** | 元件 | `Card & Grid` 元件 (`<aui-card>`, `.card-grid`) [✅] | 支援內在自適應格線（`auto-fill, minmax(270px, 1fr)`）；Hover 微浮凸（`translateY(-2px)`）；HOT 邊框變體；描述兩行裁切。                                                                                                                                                     |
| **TASK-302** | 元件 | `Accordion / Doc` 元件 (`<aui-accordion>`) [✅]      | 原生 `<details>`/`<summary>` 語意封裝；展開時外框平滑高亮；提供 FAQ 與使用指南預設排版。                                                                                                                                                                                    |
| **TASK-303** | 元件 | `Dropzone` 元件 (`<aui-dropzone>`) [✅]              | 虛線框拖曳上傳；Dragover 狀態琥珀金染色；點擊觸發原生檔案選取器；檔案格式過濾與提示。                                                                                                                                                                                       |
| **TASK-304** | 元件 | `Favorite Toggle Button` (`<aui-favorite-btn>`) [✅] | 星號收藏按鈕；點擊微縮放彈跳動態；已收藏狀態實心琥珀金高亮與事件拋出。                                                                                                                                                                                                      |
| **TASK-305** | 元件 | `Header` 複合元件 (`<aui-header>`) [✅]              | 整合 Tag 標籤、HOT 徽標、H1 主標題、我的最愛收藏鈕與簡述文字的統一頁首容器。                                                                                                                                                                                                |
| **TASK-306** | 元件 | `Kbd` 鍵帽微元件 (`<aui-kbd>`) [✅]                  | 鍵盤按鍵微元件，等寬字體微立體邊框風格，用於介面操作指引。                                                                                                                                                                                                                  |
| **TASK-307** | 工程 | **跨框架 CI 整合冒煙測試** [✅]                      | 範例專案的生產建置已於 Phase 2 TASK-214 納入 CI；本任務於 GitHub Actions 建立矩陣工作流（Matrix Workflow），每次發起 PR 時以 `npm pack` 產出的 tarball 安裝至 Vue 3 與 Angular 小型專案並建置，驗證實際發布產物（`exports`、`sideEffects`、型別宣告），提早抓出破壞性變更。 |
| **TASK-308** | 工程 | **Storybook 自動化預覽部署 (Preview CD)** [✅]       | 建置 GitHub Actions 部署腳本：<br>1. PR 建立時自動建置 Storybook 並發布至預覽環境（如 GitHub Pages 或臨時預覽站點），自動留言 PR 預覽連結。<br>2. `main` 分支更新時自動發布最新版線上元件文檔庫。                                                                           |

#### 交付成果 (Deliverables)

- 6 款業務複合型元件。
- 完整「工具原型頁面」Storybook 展示案例（展示 Header + Dropzone + Input + Output + Accordion 組合）。
- 具備 PR 自動留言預覽網址的 Storybook CD 流程。
- Anchor UI **v0.3.0** 版本。

#### 驗收條件 (Acceptance Criteria)

- [✅] `Card` 在不同容器寬度下自動排版填滿，縮放視窗無橫向溢位破版。（`.card-grid` 於 200px～1200px 容器寬度下的欄數、等寬填滿與無橫向溢位皆以自動化測試驗證）
- [✅] `FileUpload Dropzone` 拖放外部檔案（如 JSON、圖片）能正確截獲 File 物件並拋出 `aui-file-drop` 事件。（自訂事件一律使用 `aui-` 前綴；以合成的拖放事件於自動化測試驗證，`detail.files` 為可讀取內容的 File 物件）
- [✅] 每個 PR 均會自動產生獨立的 Storybook 預覽連結，供團隊即時檢驗視覺與互動。（已於 PR #9 實測：部署至 `pr-preview/pr-9/` 並由機器人留言連結。限制：只處理以 `main` 為目標的 PR，來自 fork 的 PR 因權杖唯讀不會部署預覽）
- [✅] 跨框架 CI 冒煙測試成功跑過 Vue 3 與 Angular 的生產編譯。（已於 PR #9 實測：`Framework Smoke Test (vue3)`、`Framework Smoke Test (angular)` 通過，並已加入 `main` Ruleset 的必要檢查。CI 只在以 `main` 為目標的 PR 與 `main` 的 push 執行，與其他 job 相同）

---

### Phase 4：進階功能、獨立導覽抽屜與 CD 正式發布 (Advanced Features, Navigation & CD)

- **階段定位**：完成進階代碼檢視區與獨立導覽抽屜元件（Drawer、Navbar、Footer），建立全自動化 CD 發布管線，並於正式業務專案鎖版導入。
- **預估工期**：2.5 ~ 3.0 週
- **主要目標**：
  1. 實作 IDE 風格程式碼檢視區（Sticky 行號與摺疊）。
  2. 實作獨立的可收合側邊抽屜（Drawer: `<aui-drawer>`），支援左右側滑出與遮罩鎖定，不綁死特定版型，可自由嵌入各專案。
  3. 實作獨立的站台頂部導覽列（Navbar: `<aui-navbar>`）與通用頁尾（Footer: `<aui-footer>`），提供品牌統一視覺基底。
  4. **建立 CD 自動化語意發布流水線（release-please，`v0.3.0` 起使用），正式版以 GitHub Release 附 tarball 交付**（主要供自己的專案使用，暫不發布至 npm registry）。
  5. 選定第一個業務專案正式安裝導入，完成生產環境驗證。
  6. 補上 MIT 授權檔（`LICENSE`），讓其他人可明確合法使用。

#### 任務拆解 (Task Breakdown)

| 任務代號     | 類別 | 工作項目                                        | 說明與具體內容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------ | :--: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **TASK-401** | 元件 | `Code View` 元件 (`<aui-code-view>`) [✅]       | 等寬代碼預覽；左側 Sticky 黏性行號列（水平捲動行號不位移）；支援程式碼區塊折疊展開。依縮排自動判斷摺疊區塊、不做語法高亮；每 200 行一段以 `content-visibility: auto` 延遲渲染，13,602 行（Lit dev mode）初次渲染約 120–170 ms、摺疊至重繪完成約 100–125 ms，捲動平均每幀 16.7 ms（p95 約 18 ms）。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **TASK-402** | 元件 | `Drawer` 側邊抽屜元件 (`<aui-drawer>`) [✅]     | 獨立可收合側欄（Off-canvas Drawer）；支援左右側滑出（`placement="left" \| "right"`）；遮罩與背景捲動鎖定；不綁死特定 Layout 版型，可靈活嵌入各專案。與 Modal 共用開關生命週期（`src/internal/modal-dialog.ts`），寬度以 `--aui-drawer-width` 調整。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **TASK-403** | 元件 | `Navbar` 頂部導覽列 (`<aui-navbar>`) [✅]       | 64px 獨立頂部導覽列；整合 Logo（Accent 圓點）、搜尋按鈕（內嵌 ⌘K 鍵帽）、導覽選單與主題切換開關。漢堡選單以 `menu-drawer` 連動 Drawer；⌘K / Ctrl+K 快捷鍵分派 `aui-search`；主題開關分派可取消的 `aui-theme-change` 後切換。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **TASK-404** | 元件 | `Footer` 通用頁尾 (`<aui-footer>`) [✅]         | 獨立通用頁尾；版權聲明、版本資訊、外部連結與次要選單插槽；支援 Minimal 與 Columns 自適應排版。多欄以 `columns` 資料屬性提供，版權年份自動帶入今年。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **TASK-405** | 工程 | **CD 自動化發布管線建立 (release-please)** [✅] | 原規劃 Changesets，改用 **release-please** + GitHub Actions（專案已以 commitlint 強制 Conventional Commits，不需另寫變更說明檔）：<br>1. 合併進 `main` 時，依 commit 類型自動開啟或更新 release PR（版號、`CHANGELOG.md`）；自動計算的版號一律為 `-beta` 預覽版，正式版以 `chore(release)` commit 的 `Release-As` footer 指定（Phase 4 結束時以 `Release-As: 1.0.0-beta`、`Release-As: 1.0.0` 發布）。<br>2. release PR 合併後，自動上 Git Tag、等待 CI、建置驗證並建立附上 tarball 的 GitHub Release，再將 `main` 合併回 `develop`。<br>3. 交付方式決定為 **GitHub Release 附 tarball**（主要供自己的專案使用），暫不發布至 npm registry；日後要發布時以 `npm publish release/<檔名>.tgz` 發布同一個 tarball。<br>已於 `v0.3.0`（PR #17）實際走完一次。流程見 `doc/anchor-ui-release-guide.md`。 |
| **TASK-406** | 工程 | **相依性安全掃描與合規審查** [✅]               | 1. Dependabot 目前只監控 GitHub Actions，新增 npm 生態系（根目錄與 `examples/*`）。<br>2. 漏洞門檻以**發布的套件**為範圍：runtime `dependencies`（`lit`、`@floating-ui/dom`）須為 0 High / 0 Critical，並在 CI 檢查。`examples/` 與開發工具的漏洞不進入發布產物，由 Dependabot 追蹤更新、不阻擋發布（2026-11-18 時 `pnpm audit --prod` 的 7 High 全部來自 `examples/` 的 Angular 19 與 Vue 依賴）。<br>實作：`pnpm audit:runtime`（`scripts/audit-runtime.mjs`，CI lint job）以 `pnpm ls --prod` 取得根專案的 runtime 相依樹，只對樹內的漏洞套用門檻；Dependabot 只設一份 npm 設定（根目錄，涵蓋整個 pnpm workspace 並更新唯一的 lockfile），一律以 `chore` 提交，不為範例的相依觸發發布。                                                                                                        |
| **TASK-407** | 導入 | 跨專案正式導入與版本鎖定驗證 [✅]               | 選定一個實際專案（如 ToolBox 前端）以 GitHub Release 的 tarball 網址正式安裝 `@anchor-ui/core@1.0.0`，驗證正式環境打包與運行。<br>實作：以 Vue 3 + Vite 建立模擬業務頁面的儀表板專案，依序以 Release 網址安裝 `1.0.0-beta`、`1.0.0-beta.1`、`1.0.0` 實測（回饋修正見 TASK-410），`1.0.0` 通過型別檢查與正式建置。原定導入的業務專案以 Angular SSR 渲染，元件庫在伺服器端的行為尚未驗證，因此未導入，SSR 相容性移至 Phase 5 TASK-501。該專案已於 Phase 5 導入，見 TASK-509。                                                                                                                                                                                                                                                                                                                       |
| **TASK-408** | 文檔 | 元件庫使用手冊與 API 文件交付 [✅]              | 完善 Readme、Storybook 互動文檔、Vue 3 / Angular 安裝指南與升級遷移手冊。<br>實作：Storybook 加入 addon-docs，每個元件自動產生 Docs 頁，API 表取自 `@custom-elements-manifest/analyzer` 由 JSDoc 產生的 `custom-elements.json`（`pnpm analyze`），另有「快速開始」MDX 頁；README 補上元件一覽並更新安裝範例；新增 `doc/anchor-ui-upgrade-guide.md`。Vue 3 / Angular 安裝指南沿用 README「在其他專案中導入」第 6、7 節。                                                                                                                                                                                                                                                                                                                                                                           |
| **TASK-409** | 文檔 | 授權檔案 (`LICENSE`) [✅]                       | `package.json` 已宣告 `"license": "MIT"`，但 repo 沒有 `LICENSE` 檔，GitHub 顯示為無授權。新增標準 MIT `LICENSE`（著作權人 mirageapache，`package.json` 的 `author` 同步填入），README 補上授權段落；確認 tarball 含 `LICENSE`（`npm pack` 一律收錄），且 `verify:package` 與 `pnpm smoke` 的發布檔案檢查允許它。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **TASK-410** | 導入 | `1.0.0-beta` 整合測試回饋修正 [✅]              | 以 Vue 3 + Vite 建立儀表板頁面整合 `1.0.0-beta`（2026-11-23）後的修正，正式版發布前完成：<br>1. `<aui-favorite-btn>`（含 `<aui-header>` 的收藏鈕）的提示改用 `<aui-tooltip>`，不再出現瀏覽器原生提示；Tooltip 的文字與目標名稱相同時不再作為描述，避免螢幕閱讀器念兩次。<br>2. `<aui-tooltip block>` 的觸發容器高度跟隨 host。<br>3. `<aui-tag>` 不再預設轉成小寫（不相容變更，`preserve-case` 保留為已無作用的屬性）。<br>4. README 說明 Vue 動態綁定多字布林屬性的寫法（kebab-case 的 `false` 會被當成 true），由 `examples/vue3/tests/bindings.spec.ts` 驗證。<br>其餘建議（型別宣告、Popover / Dropdown、Breadcrumb、Accordion 變體、Card 圖示 slot）列入 Phase 5。                                                                                                                           |

#### 交付成果 (Deliverables)

- 完整 20 款獨立共用元件與全域服務（對齊 components-list.md）。
- 全自動化發布流水線（CD），具備 SemVer 與自動 CHANGELOG 生成。
- **Anchor UI v1.0.0 正式穩定版** 發布至 GitHub Releases（附 tarball）。
- 業務頁面以 GitHub Release 的 tarball 導入並通過正式建置（原定的業務專案採 Angular SSR，未導入，見 TASK-407、TASK-501）。
- MIT 授權檔（`LICENSE`）。

#### 驗收條件 (Acceptance Criteria)

- [x] 業務專案透過 GitHub Release 的 tarball 網址安裝 `@anchor-ui/core` 後能順利編譯通過生產打包（Production Build）。
      （2026-11-24 確認：以 Release 網址安裝 `v1.0.0` 至 Vue 3 + Vite 儀表板專案（模擬業務頁面，使用 19 種元件），`vue-tsc -b` 與 `vite build` 通過，打包結果的 `VERSION` 為 `1.0.0`；瀏覽器實測 17 項操作皆正常，Console 沒有錯誤。`v1.0.0-beta`、`v1.0.0-beta.1` 的整合回饋修正見 TASK-410；`pnpm smoke` 以發布的 tarball 通過 Vue 3 / Angular 正式建置。）
- [x] `Code View` 載入萬行代碼時捲動順暢無卡頓，Sticky 行號定位精準。
      （2026-11-23 於 Chromium 實測：12,002 行 JSON 初次渲染約 100 ms；每幀捲動 400px 由頂端到底共 629 幀，幀間隔平均與 p95 皆為 16.7 ms、最大 16.8 ms，沒有掉幀。在頂端、1/3、2/3、底部四處水平捲到最右，行號列都固定在左緣，行號與該行程式碼上緣對齊，數字與實際行號一致。）
- [x] `Drawer`、`Navbar` 與 `Footer` 能作為獨立元件自由嵌入不同專案頁面中，Drawer 展開與收合平滑無殘影，Navbar 具備正常吸頂與主題切換事件驅動。
      （2026-11-23 於 Chromium 實測：三者放在 flex、grid 與另一個 Shadow Root 中皆撐滿容器並正常運作，Navbar 的 `menu-drawer` 可開啟同一 Shadow Root 內的右側 Drawer。Drawer 逐幀取樣的位置在展開時單調滑入、收合時單調滑出；關閉後 dialog 離開 Top Layer、面板不佔版面、頁面可點擊。頁面捲動 1500px 後 Navbar 仍貼齊頂端並顯示陰影；主題開關分派 `aui-theme-change` 並切換 `<html data-theme>`，事件被取消時不切換。各元件的單獨入口由 `examples/*/tests/entries.spec.ts` 與 `pnpm smoke` 驗證。）
- [x] 透過 CD 流水線發布版本全程無人為介入，CHANGELOG 內容與 Git Tag 準確對齊。
      （2026-11-24 確認：`v1.0.0-beta`、`v1.0.0-beta.1`、`v1.0.0` 皆由 release-please 自動打 tag、等待 CI、打包並發布附 tarball 的 Release，再合併回 `develop`；版號以 `chore(release)` commit 的 `Release-As` 指定。唯一的人工步驟是合併 release PR（發布前的審核關卡）；`v1.0.0` 的 release PR 的 CI 自動執行並通過，不需手動核准。`v1.0.0` 的 tag 打在 release PR 的合併 commit 上，`CHANGELOG.md` 與 Release 說明一致。`v1.0.0-beta` 的 CHANGELOG 曾有一筆因 merge commit 本文重複列出的條目，已手動刪除，並改以非 Conventional Commit 的 PR 標題避免再發生；之後的版本沒有重複。）
- [x] 發布套件的 runtime 依賴經漏洞檢查為 0 High / 0 Critical（範圍見 TASK-406；CI 以 `pnpm audit:runtime` 持續檢查）。
- [x] repo 有 MIT `LICENSE` 檔，GitHub 頁面正確顯示授權，發布的 tarball 也包含它。
      （2026-11-23 確認：GitHub API 偵測 repo 授權為 MIT；`v1.0.0-beta` Release 的 tarball 收錄 `LICENSE`，由 `verify:package` 與 `pnpm smoke` 檢查。）

---

### Phase 5：框架整合強化與互動元件擴充 (Framework Integration & Interactive Components)

- **階段定位**：`1.0.0` 正式版之後的擴充。內容來自 `1.0.0-beta` 的整合測試回饋（以 Vue 3 + Vite 建立儀表板頁面，見 TASK-410）：讓框架使用端有模板型別檢查、補上 React 的驗證，並新增承載互動內容的浮層與導覽元件。另外，原定導入的業務專案以 Angular SSR 渲染而未能導入（見 TASK-407），本階段一併驗證 SSR 相容性。
- **預估工期**：3.5 ~ 4.0 週
- **主要目標**：
  1. 確認元件庫可用於 Angular SSR 專案（伺服器輸出元件標籤、瀏覽器載入後升級），讓原定的業務專案可以導入。
  2. 由 Custom Elements Manifest 產生框架的模板型別宣告，屬性值與事件 `detail` 寫錯時編譯期即可發現。
  3. 依實際版面需求擴充既有元件（Accordion 無外框變體、Card 圖示 slot）。
  4. 新增 Popover 與 Dropdown Menu，取代以 Tooltip 承載互動內容的用法；新增 Breadcrumb。
  5. 補上 React 19 的整合範例與冒煙測試，驗證規格書「可在 React 共用」的承諾。

#### 任務拆解 (Task Breakdown)

任務依執行順序編號：先處理影響業務專案導入的 SSR 相容性；再做所有元件都受益的型別宣告；接著是改動小、可先交付的元件擴充；然後是新元件（Dropdown Menu 依賴 Popover）；目前沒有 React 使用端，React 範例放在最後，並沿用 TASK-502 的型別宣告。

| 任務代號     |   類別   | 工作項目                                           | 說明與具體內容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------ | :------: | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **TASK-501** |  跨框架  | SSR 相容性（Angular SSR） [✅]                     | 原定導入的業務專案以 Angular SSR 渲染（見 TASK-407），元件庫在伺服器端的行為尚未驗證。本階段的目標是「伺服器輸出元件標籤，瀏覽器載入後升級」，不在伺服器端渲染 Shadow DOM。<br>1. Node 載入檢查：在 Node 中 import 完整入口與每個單獨入口都不出錯（2026-11-25 手動確認已通過：Lit 3 在 Node 會使用 `@lit-labs/ssr-dom-shim`），納入 CI，防止之後在模組頂層存取 `document` / `window`。<br>2. 新增 `smoke/angular-ssr`：以 `@angular/ssr` 建置並在伺服器端渲染含 `aui-*` 的頁面，驗證 server bundle 能載入元件庫、輸出的 HTML 帶有元件標籤與 attribute；瀏覽器端 hydration 沒有錯誤，元件完成註冊，property 綁定（如 `[options]`）、事件與表單綁定正常。<br>3. 依測試結果修正元件或建置設定。<br>4. 文件：README 補上 Angular SSR 的用法，包括 `setTheme()`、`ToastService`、`AlertService` 只在瀏覽器端呼叫（例如放在 `afterNextRender`），以及元件升級前的版面處理（`:not(:defined)`）。<br>5. 在伺服器端渲染 Shadow DOM（`@lit-labs/ssr` + Declarative Shadow DOM）不在本階段範圍，有首屏內容或 SEO 需求時再評估。<br>實作：`pnpm verify:ssr`（CI build job）在 Node 載入 22 個入口並呼叫命令式 API；`smoke/angular-ssr`（Angular 19 + `@angular/ssr`，CI job `Framework Smoke Test (angular-ssr)`，於 Playwright 映像執行）檢查伺服器輸出的 HTML，並以 Chromium 確認 hydration 沿用伺服器輸出的節點、各種綁定正常、console 無錯誤。測試發現 `ToastService` / `AlertService` 在伺服器端呼叫會拋出 `document is not defined`（頁面回應 500），修正為：`ToastService` 在伺服器端不顯示、回傳不作用的控制器（與 `setTheme()` 一致）；`AlertService` 需要使用者回應，回傳的 Promise 以「只能在瀏覽器端使用」的錯誤 reject（不保持 pending，避免 route guard 中 await 時伺服器端渲染卡住）。 |
| **TASK-502** |   工程   | 框架模板型別宣告 [✅]                              | 目前在 Vue 模板中使用 `aui-*` 沒有屬性與事件的型別檢查或自動完成（`variant` 寫錯值、事件 `detail` 型別都不會提示，處理器需手動標註 `CustomEvent<FileDropDetail>`）。<br>1. 建置時由 `custom-elements.json`（目前只供 Storybook，未發布）產生型別宣告：Vue 的 `GlobalComponents` 擴充與 React 的 `JSX.IntrinsicElements`，以子路徑發布（例如 `@anchor-ui/core/vue`、`@anchor-ui/core/react`）。<br>2. 屬性值使用元件既有的型別（如 `ButtonVariant`），事件型別帶入 `detail`。<br>3. 以 `vue-tsc` 與 `tsc` 在 `examples/` 與 `smoke/` 驗證：正確寫法通過、錯誤的屬性值與事件型別會報錯（React 的型別由 TASK-508 的範例驗證）。<br>實作：`pnpm build` 以 `cem analyze` 產生 manifest 後，由 `scripts/generate-framework-types.mjs` 產生 `dist/frameworks/vue.d.ts`、`react.d.ts`，以型別專用的子路徑 `@anchor-ui/core/vue`、`@anchor-ui/core/react` 發布（使用端以 `/// <reference types>` 引用）。屬性型別取自元件類別（有對應 attribute 的屬性另外接受靜態 attribute 的字串寫法，如 `lines="3"`、`close-on-escape="false"`），事件型別取自 `@fires {CustomEvent<Detail>}`（所有元件補上事件型別，新增 `CopyErrorDetail`、`TagRemoveDetail`）。`examples/vue3` 改以 `vue-tsc` 型別檢查，`src/type-tests/TemplateTypes.vue` 列出正反例（錯誤寫法以 `@vue-expect-error` 標記，型別失效時檢查失敗）；`smoke/vue3` 以 tarball 做相同檢查（`skipLibCheck: false`）。`vue`、`@types/react` 列為選用的 peerDependencies。React 的宣告已以 React 19 的 `@types/react` 試編譯通過（正反例皆符合預期），正式驗證見 TASK-508。                                                                                                                                                                         |
| **TASK-503** | 元件擴充 | `Accordion` 無外框變體 (`variant="plain"`) [✅]    | 以 Accordion 作側欄的可收合選單時，需以 `::part()` 覆寫外框、背景與內距，展開後的虛線分隔線仍在。新增沒有外框、背景與分隔線、內距較緊湊的變體。<br>實作：`variant="plain"` 不畫外框、背景與內容上方的虛線分隔線，內距 `--space-xs` 放在標題列上（點擊範圍至少 24px 高），焦點框畫在內側以免被捲動容器裁切，標題字重同 `faq`；單元測試檢查計算後的樣式，axe 檢測與雙主題視覺回歸基準圖（`accordion-plain`）新增側欄選單情境，Storybook 新增 `PlainSidebarMenu`。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **TASK-504** | 元件擴充 | `Card` 圖示 slot [✅]                              | KPI 卡片需要左側圖示加右側大數字，目前只能把兩者塞進 `heading` slot 並自行排版。新增 `icon`（或 `media`）slot；若統計卡的需求增加（數值、標籤、趨勢），再評估獨立的 `<aui-stat>` 元件。<br>實作：新增 `icon` slot 與 `icon`、`body` 兩個 part；放入圖示時卡片改為左右排版（圖示靠上對齊，名稱、簡介與標籤在右側內容欄），沒有圖示時 DOM 結構不變（既有基準圖不受影響）。連結卡片的名稱與描述仍只取標題與簡介；單元測試涵蓋排版切換，axe 與雙主題視覺回歸（`card-icon`）加入 KPI 卡片，Storybook 新增 `KpiCards`。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **TASK-505** |   元件   | `Popover` 彈出面板 (`<aui-popover>`) [✅]          | 承載可互動內容（清單、連結、按鈕）的非強制回應浮層。Tooltip 的語意是 `role="tooltip"`，不適合放互動內容，鍵盤與焦點管理也不符合彈出面板的預期。<br>1. 沿用 Tooltip 的 Popover API（top layer）與 `@floating-ui/dom` 定位，點擊觸發。<br>2. 觸發元素帶 `aria-expanded` / `aria-controls`；開啟後焦點移入面板，ESC 或點擊外部關閉並把焦點還給觸發元素。<br>3. 使用情境：導覽列的通知清單、使用者資訊面板。<br>實作：面板為非強制回應的 `role="dialog"`（名稱取自 `label` 或觸發元素），`popover="manual"` 進入 Top Layer。開啟時焦點移到第一個可聚焦的內容（`autofocus` 優先，沒有時為面板）；關閉原因 `trigger` / `escape` / `outside` / `focus-out` / `api` 帶在 `aui-hide` 事件中，ESC 與再次點擊把焦點還給觸發元素，點擊外部只在點擊前焦點位於 Popover 內且之後落空時還原。退場動畫中重新開啟會先補上被中斷的 `aui-after-hide`。觸發元素的 `aria-expanded` 等狀態經 `src/internal/popup-trigger.ts` 寫到 `<aui-button>` / `<aui-icon-button>` 的內部按鈕（Button 體積基準因此 +172 B）。單元測試（含以實際轉場時間測試退場中重新開啟與移除）、a11y（axe 雙主題、`getAxNode` 檢查 expanded / hasPopup / controls 與面板角色名稱）、雙主題視覺回歸（通知清單、使用者面板），Storybook 的 `NavbarNotifications` 與 `UserPanel` 含互動情境。                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **TASK-506** |   元件   | `Dropdown Menu` 下拉選單 (`<aui-menu>`) [✅]       | 基於 Popover（TASK-505）的操作選單，依 WAI-ARIA Menu Button 模式實作：`role="menu"` / `menuitem`、方向鍵與 Home / End 移動、首字跳轉、Enter / Space 選取並分派 `aui-select`、ESC 關閉。<br>使用情境：導覽列的使用者選單、表格列的「更多」操作。<br>實作：`AuiMenu` 繼承 `AuiPopover`（面板 `role="menu"`、觸發元素 `aria-haspopup="menu"`）。面板的直接子元素為項目（`role="menuitem"`，`<hr>` 為分隔線），不另外定義項目元素。觸發元素上 ↓ / ↑ 開啟並聚焦第一個／最後一個項目；選取以 `item.click()` 統一處理，連結照常導覽，`aui-select` 可取消、關閉原因為 `select`。`aria-disabled` 的項目可聚焦但不可選取，原生 `disabled` 的項目略過。選單改寫的項目屬性（角色、tabindex、按鈕的 `type="button"`、`aria-disabled`）在項目移出時還原，使用者指定的 `menuitemcheckbox` / `menuitemradio` 保留；滑鼠移到項目上時焦點跟著移動，Tab / Shift+Tab 關閉選單。單元測試涵蓋 APG 的鍵盤操作，a11y（axe 雙主題、`getAxNode` 檢查 menu / menuitem / separator / disabled 與觸發元素），雙主題視覺回歸（使用者選單），Storybook 的 `NavbarUserMenu` 與 `TableRowActions` 含鍵盤互動。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **TASK-507** |   元件   | `Breadcrumb` 麵包屑導覽 (`<aui-breadcrumb>`) [✅]  | 目前以 `<aui-header>` 的 `tags` slot 加多個 `<aui-tag>` 拼湊，缺少導覽語意。<br>1. `<nav aria-label>` landmark、有序清單、目前頁面帶 `aria-current="page"`、分隔符號不進入無障礙樹。<br>2. 連結沿用 `src/internal/safe-href.ts` 的協定白名單。<br>3. 可放進 `<aui-header>`（評估新增 `breadcrumb` slot）。<br>實作：以 `items`（`{ label, href? }` 陣列）傳入各層，在 Shadow DOM 內產生 `<nav aria-label>`、`<ol>`、`<li>`；最後一層為目前頁面（`aria-current="page"`，有 `href` 時仍為連結），不安全或省略的 `href` 為純文字。以行內文字排列，空間不足時在分隔符號前後換行。`<aui-header>` 新增 `breadcrumb` slot（位於分類標籤之上）。單元與 a11y 測試（axe 雙主題、`getAxNode` 檢查 navigation landmark、清單與連結，分隔符號不在無障礙樹中），雙主題視覺回歸（各種長度、放進 Header）與 Storybook。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **TASK-508** |  跨框架  | React 19 整合範例與冒煙測試 [✅]                   | React 19 起原生支援自訂元素（property 直接設定、自訂事件可用 `on` 前綴監聽）；React 18 以前會把物件與陣列當成字串 attribute，也無法以 JSX 監聽 `aui-` 事件。<br>1. 新增 `examples/react`（Vitest + happy-dom）：屬性與陣列綁定（`options`、`columns`）、`aui-` 自訂事件、受控表單值、按需入口的註冊範圍。<br>2. 新增 `smoke/react` 並加入 CI 的 smoke matrix（同步更新 `main` Ruleset 的必要檢查）。<br>3. README 新增 React 設定章節；React 18 的限制與替代方案（`@lit/react` 包裝）寫入文件。<br>實作：`examples/react`（React 19.3 + Vite，`pnpm test:react`，CI test job）以 `react-dom/client` + `act` 測試字串／布林／陣列屬性（`options`、`columns` 以 property 設定並可重新綁定）、`onaui-remove` / `onaui-select` 自訂事件、`value` + `onInput` 受控的 `<aui-input>` / `<aui-segmented>`，以及按需入口的註冊範圍；`src/type-tests/TemplateTypes.tsx` 以 `tsc` 驗證 `@anchor-ui/core/react` 的 JSX 型別正反例，並納入 `typecheck:examples` / `build:examples`。`smoke/react` 加入 CI 的 smoke matrix（`Framework Smoke Test (react)`，需在 `main` Ruleset 加入必要檢查），以 tarball 安裝後 `tsc`（`skipLibCheck: false`）與 `vite build`。README 新增 React 19 設定與 React 18 的替代方案。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **TASK-509** |   導入   | Angular SSR 業務專案導入與整合回饋（ToolBox） [✅] | Phase 5 第一個目標：讓 TASK-407 原定、以 Angular SSR 渲染的業務專案（ToolBox，Angular 21.2 + `@angular/ssr`）導入元件庫。<br>1. 2026-11-27 以 Release 的 tarball 安裝 `1.1.0-beta`，改以元件庫的 design token 為準，並換上 Toast、AlertService、Tooltip、Icon Button、Favorite Button、Code View、Dropzone、Modal、Accordion、Tag、Footer（按需入口，Lit 只出現在 lazy chunk）。表單元件（Input / Field、Segmented、Output）因下列第 2 點延後。<br>2. 整合回饋，於 `1.1.0-beta.1` 修正：jsdom 的 `ElementInternals` 只有無障礙屬性，表單元件在 jsdom 測試中呼叫 `setFormValue` 會拋錯，改走與 happy-dom 相同的退回方案；新增連結色 token `--color-link` / `--color-link-hover`，取代以 `--color-accent-text` 當連結色。<br>3. 2026-12-11 升級至 `1.1.0-beta.1`，以正式建置與 SSR 伺服器做瀏覽器實測及 Lighthouse 無障礙稽核：沒有因升級造成的問題。稽核另外發現一項元件庫的既有問題：`<aui-dropzone>` 內部按鈕以 `aria-labelledby` 只取標題作為名稱，可見的提示文字不在名稱內（`label-content-name-mismatch`，WCAG 2.5.3），於 `1.1.0-beta.2` 修正：名稱改為「標題＋提示」，描述只放錯誤訊息。<br>4. CI 的冒煙測試改用業務專案的 Angular 版本：`smoke/angular-ssr` 升到 Angular 21（zoneless、express 5，與 ToolBox 相同），`smoke/angular` 升到 Angular 21 並保留 zone.js，兩種變更偵測模式都有涵蓋；`examples/angular` 於 2026-12-14 也升到 Angular 21（保留 zone.js），workspace 的 TypeScript 隨之改為 5.9。<br>5. 2026-12-12 ToolBox 升級至 `1.1.0-beta.2`，Lighthouse 不再標出 Dropzone 的名稱問題，以 `Release-As: 1.1.0` 發布正式版。<br>ToolBox 的導入紀錄見該專案 `.docs/frontend_issues.md` Phase 7。                                                                          |

#### 交付成果 (Deliverables)

- Node 載入檢查與 `smoke/angular-ssr` 冒煙測試，納入 CI；README 的 Angular SSR 使用說明。
- Vue 3 與 React 的模板型別宣告（子路徑入口）。
- 既有元件擴充：Accordion `variant="plain"`、Card 圖示 slot。
- 新元件：`<aui-popover>`、`<aui-menu>`、`<aui-breadcrumb>`（各自的入口、體積基準、視覺回歸與 Storybook 頁面）。
- `examples/react` 整合測試與 `smoke/react` 冒煙測試，納入 CI。
- Anchor UI **v1.1.0** 發布至 GitHub Releases（先以 `-beta` 預覽版驗證）。

#### 驗收條件 (Acceptance Criteria)

- [x] 在 Node 中 import 每個入口都不出錯，由 CI 持續檢查。
      （2026-11-26 以 `v1.1.0-beta` Release 的 tarball（SHA-256 與 Release 記錄一致）及與 tag 相同內容的 `develop` 確認：以 npm 安裝 tarball 後，25 個 JS 入口在各自的 Node 24 程序中 import 皆成功、元件皆已註冊，沒有新增瀏覽器全域變數。`pnpm verify:ssr` 在 CI 的 build job（必要檢查 `Build & Package Verification`）執行；tag commit `650c3dc` 的 CI 11 個 job 與發布流程皆通過。）
- [x] Angular SSR 冒煙測試在 CI 通過：伺服器端渲染的 HTML 含元件標籤，瀏覽器端 hydration 沒有錯誤且元件正常運作；`Framework Smoke Test (angular-ssr)` 為 `main` 的必要檢查。
      （2026-11-26 確認：以 Release tarball 執行 `pnpm smoke angular-ssr` 通過，涵蓋伺服器輸出的 HTML、hydration 沿用伺服器輸出的節點、property / `ngModel` / 事件綁定與 console 無錯誤。`main` Ruleset 的 9 項必要檢查包含 `Framework Smoke Test (angular-ssr)`。）
- [x] 在 Vue 與 React 範例中，`variant` 等屬性寫錯值、事件處理器的 `detail` 型別不符時，`vue-tsc` / `tsc` 會報錯；正確寫法通過且有自動完成。
      （2026-11-26 確認：`pnpm typecheck:examples` 通過，其中 Vue 11 個、React 9 個錯誤寫法以 `@vue-expect-error` / `@ts-expect-error` 標記，型別失效時檢查即失敗；以 Release tarball 執行 `pnpm smoke vue3` / `react`（`skipLibCheck: false`）通過。React 的自動完成以 TypeScript Language Service 查詢確認：`variant` 列出 5 個值、`<aui-menu>` 列出 `onaui-select` 等 5 個事件、`e.detail.` 列出 `item` / `value`；Vue 的自動完成與 `vue-tsc` 共用同一份 `GlobalComponents` 型別。）
- [x] Popover 與 Dropdown Menu 的鍵盤操作與焦點管理符合 WAI-ARIA APG（以 `getAxNode` 與鍵盤測試驗證），axe 檢測通過；Storybook 有導覽列使用者選單與通知清單的情境。
      （2026-11-26 確認：Popover、Menu、Breadcrumb 的單元與 a11y 測試共 97 項通過，包含以 `sendKeys` 送出真實按鍵的鍵盤操作、`getAxNode` 檢查角色與 expanded / hasPopup / controls，以及 axe 雙主題檢測。Storybook 的 `NavbarUserMenu`、`NavbarNotifications`、`UserPanel` 互動測試通過。）
- [x] Breadcrumb 在無障礙樹中為 navigation landmark，目前頁面帶 `aria-current="page"`。
      （2026-11-26 確認：a11y 測試以 `getAxNode` 確認 navigation landmark（名稱取自 `label`）、有序清單與連結。Chromium 的 CDP 無障礙樹不提供 `aria-current`，改檢查目前頁面帶有 `aria-current="page"` 屬性。）
- [x] React 19 範例的屬性、陣列、`aui-` 事件與表單綁定測試在 CI 通過，`Framework Smoke Test (react)` 為 `main` 的必要檢查。
      （2026-11-26 確認：`pnpm test:react` 11 項在本機與 CI 的 `Unit, a11y, Coverage & Framework integration` job 通過；以 Release tarball 執行 `pnpm smoke react` 通過；`Framework Smoke Test (react)` 已列入 `main` Ruleset。）
- [x] 新元件符合元件新增檢查（`exports` / `sideEffects`、體積基準、相依白名單、視覺回歸雙主題基準圖），`pnpm verify:package` 與 `pnpm size` 通過。
      （2026-11-26 確認：Popover、Menu、Breadcrumb 皆有 `exports` / `sideEffects`、體積基準（9951 / 11532 / 1669 B）與雙主題視覺基準圖，`menu → popover` 已列入相依白名單；`pnpm verify:package` 與 `pnpm size`（25 項）通過。）

---

### Phase 6：元件通用化與在地化 (Generalization & Localization)

> **狀態：TASK-601 ～ 607 已完成，`v1.2.0` 已於 2026-12-22 發布**。TASK-608 的第二個專案導入目前沒有合適的專案，改在 `1.2.0` 發布後進行，不作為發布條件；既有專案的相容性已由 ToolBox 導入 `v1.2.0-beta.1` 確認。

- **階段定位**：`1.1.0` 之後，讓元件庫不依附單一專案。Phase 3 以「拼裝出完整工具產品頁面」為目標，部分複合元件因此帶有業務專案 ToolBox 的概念（工具頁標頭、HOT 推薦、收藏、工具卡片），內建文字也全是繁體中文且無法整批替換。本階段把這些概念改為由使用端以 slot 放入，補上在地化機制，並以 ToolBox 以外的專案驗證。
- **版本策略**：本階段只新增 API、把舊用法標為 deprecated，以 `1.2.0` 發布，不破壞既有專案；移除舊用法留到 `2.0.0`（見本節最後的「2.0.0 移除清單」）。
- **預估工期**：3.5 ~ 4.5 週
- **主要目標**：
  1. 以通用的 `<aui-page-header>` 取代工具頁導向的 `<aui-header>`，所有附加內容改由 slot 放入。
  2. Card 與 Navbar 的內建業務概念改為可替換的 slot，連結等語意內容可放在 light DOM（SSR 與搜尋引擎可見）。
  3. 內建文字可整批替換為其他語言，並以樣板字串取代字串拼接。
  4. 以屬性傳入內容的元件在升級前不造成版面跳動（CLS）。
  5. 在 ToolBox 以外的專案導入，確認元件庫可通用（改在 `1.2.0` 發布後進行，見 TASK-608）。

#### 任務拆解 (Task Breakdown)

任務依執行順序編號：先做設計已確認、影響最大的 Page Header；接著是同類型的 Card、Navbar 通用化；在地化會改動多數元件的內建文字，放在元件 API 穩定之後；最後整理 `2.0.0` 的移除清單，並在發布後以第二個專案驗證。

| 任務代號     |   類別   | 工作項目                                            | 說明與具體內容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------ | :------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **TASK-601** |   元件   | `Page Header` 頁面標題區 (`<aui-page-header>`) [✅] | 取代 `<aui-header>`。名稱與 slot 配置已確認（2026-12-16）。<br>1. slot：`breadcrumb`（最上方階層導覽）、`tags`（分類標籤）、`prefix`（標題左側，如返回鈕、圖示、頭像）、`heading`（主標題）、`suffix`（緊接標題文字之後，如收藏鈕、狀態徽章）、`actions`（標題列右側操作）、預設 slot（簡述）、`footer`（最下方，如分頁、更新時間）。沿用 `heading` / `description` / `heading-level` 屬性。<br>2. 版面：`prefix` 只對齊標題列，簡述與標題左緣對齊；`suffix` 跟著標題文字排列；`actions` 靠右，空間不足時換到下一行；沒有內容的 slot 不留空白間距。外層仍用 `<div>`（不是 banner landmark）。<br>3. 不依賴其他元件（不再註冊 `<aui-tag>`、`<aui-favorite-btn>`）。<br>4. `<aui-header>` 標為 deprecated：改為繼承 `AuiPageHeader` 的子類別，保留 `hot` / `favoritable` / `favorite` / `aui-favorite-change` 的行為並取得新 slot，既有專案不需修改；`2.0.0` 移除 `header` 入口。<br>5. 升級手冊列出對照：`hot` → 在 `tags` slot 放 `<aui-tag variant="warning">HOT</aui-tag>`；`favoritable` → 在 `suffix` slot 放 `<aui-favorite-btn>`，自行監聽 `aui-change`。<br>6. 入口、體積基準、相依白名單（`header → page-header`）、雙主題視覺基準圖；Storybook 情境不以工具頁為主（返回鈕、頭像、分頁、設定頁等）。 |
| **TASK-602** | 元件擴充 | `Card` 通用化 [✅]                                  | 1. 新增 `badge` slot 取代 `hot` / `hot-label`（標為 deprecated）；琥珀色外框強調改由 `featured` 屬性提供（「精選」，不帶業務語意）；`hot` 暫時等同 `featured` 加上 HOT 徽標。<br>2. 連結可放在 light DOM：在 `heading` slot 直接放入 `<a href>`，讓伺服器輸出與搜尋引擎看得到連結；點擊範圍以 stretched link 延伸到整張卡片（卡片內其他互動元素加上 `position: relative; z-index: 1` 即可單獨點擊）。評估結果：保留既有 `href`（不破壞既有用法），兩者擇一，設定 `href` 時不延伸 slot 中的連結。<br>3. `.card-grid` 的固定欄寬改為 CSS 變數。<br>4. JSDoc 與 Storybook 改為中性的用例（商品、文章、專案等）。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **TASK-603** | 元件擴充 | `Navbar` 可替換區塊與三態主題 [✅]                  | 1. 新增 `search` / `theme` slot，可整塊替換內建的搜尋鈕與主題開關（例如換成指令面板、使用者選單）。<br>2. 快捷鍵與鍵帽文字可設定（目前固定為 ⌘K / Ctrl+K）。<br>3. 主題支援「跟隨系統」：`setTheme` 新增 `system`（依 `prefers-color-scheme`）；`getTheme()` 為了相容仍回傳實際套用的主題，偏好改由新增的 `getThemePreference()` 取得。Navbar 加上 `theme-system` 時主題開關切換三態（改為按鈕，switch 無法表達三態；預設維持雙態 switch）。<br>4. `menu-drawer` 之外也接受元素參照。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **TASK-604** |  在地化  | 內建文字訊息表 [✅]                                 | 1. 新增 `registerLocale(lang, strings)`：註冊某個語言的內建文字（可只提供部分鍵值，缺少的回到預設值），元件依 `<html lang>` 選用，切換 `lang` 時已渲染的元件隨之更新；未註冊的語言使用預設的繁體中文。涵蓋目前無法以屬性覆寫的文字：Toast 的「載入中」「關閉通知」、Alert 的圖示與模式名稱、狀態圖示的狀態文字、Icon Button 的「操作失敗」、Navbar 的鍵帽等。<br>2. 優先順序：元件屬性 > 依 `<html lang>` 註冊的文字 > 預設值（繁體中文，維持現狀）。文字型別（`AuiLocaleStrings`）一併匯出，缺少或拼錯鍵值時編譯期即可發現。<br>3. 以樣板字串取代字串拼接（Field 的「複製 {label}」、Output 的狀態前綴、Footer 的「另開新視窗」），沿用 Code View `fold-label` 的 `{start}` 做法，讓其他語言可以調整語序。<br>4. 提供英文訊息表（以單獨入口或文件範例提供，屆時決定），文件說明多語系網站的用法。<br>決定：英文訊息表以單獨入口 `@anchor-ui/core/locales/en` 提供，`registerLocale()` 也可由 `@anchor-ui/core/locale` 單獨載入（不註冊元件）；各元件入口只帶自己用到的預設文字。用法寫在 README「內建文字與多語系」。                                                                                                                                                                                       |
| **TASK-605** | 元件擴充 | 小幅通用化 [✅]                                     | 1. Output 新增中性狀態（`status="none"`，不顯示圖示、不加狀態前綴）；目前預設的 `success` 會把一般結果讀成「成功：」，`2.0.0` 改以中性狀態為預設值。<br>2. Icon Button 新增 `error-label`（「操作失敗」可覆寫）。<br>3. Tag 新增 `--tag-font-family`（目前強制使用等寬字型）。<br>4. Field 支援的控制項清單（目前固定為 Input、Output、Segmented）是否開放，待評估。<br>結果：1–3 完成；Tag 的變數依元件庫慣例命名為 `--aui-tag-font-family`。第 4 點評估後維持不開放：Field 必須把標題與描述「傳入」控制項，由控制項在自己的 Shadow DOM 內建立關聯（IDREF 與 `ariaLabelledByElements` 都無法指向 Field 的 Shadow DOM），也要讀寫 `value`、`disabled`、`readOnly` 與 `clear()` 才能提供複製與清除鈕；開放給任意元素需要訂出一份公開的控制項介面，原生 `<input>` / `<select>` 則只能由 Field 改寫使用者元素的 `aria-label` / `aria-description`，複製、清除鈕與焦點的行為也各不相同。目前沒有實際需求，等 TASK-608 導入的專案有具體案例時再訂介面（屆時以加入清單或公開介面的方式新增，不影響既有用法）。                                                                                                                                                                                                     |
| **TASK-606** |   SSR    | 元件升級前的版面穩定 [✅]                           | 以屬性傳入內容的元件（Segmented 的 `options`、Breadcrumb 的 `items`、Footer 的 `columns`），伺服器端畫不出內容，元件升級前是空的，載入時會造成版面跳動。<br>1. 量測各元件升級前後的高度差。<br>2. 評估解法：預留高度的 CSS 變數與 `:not(:defined)` 樣式、或支援以 light DOM 子元素宣告內容。<br>3. README 的 SSR 段落補上做法，以 `smoke/angular-ssr` 驗證。<br>結果：升級前三者皆為 0px；升級後 Segmented 40px（固定）、Breadcrumb 一行 21px（窄螢幕可能換行）、Footer 51–384px（依欄數與寬度）。採用預留高度：`styles.css` 加入 `:not(:defined)` 規則（`src/base/_undefined.scss`），Segmented 與 Breadcrumb 預留升級後的高度，Footer 預設不預留但補上 `margin-top: auto`（通常在頁面最後），三者皆可用 `--aui-<元件>-reserved-height` 調整。以 light DOM 子元素宣告內容的做法暫不採用：要為每個元件訂出新的子元素結構與同步規則，而預留高度已能消除版面位移。`src/ssr-layout.test.ts` 比對預留值與實際高度；`smoke/angular-ssr` 延後 JS 載入，確認 Breadcrumb、Segmented 升級前後高度相同。Segmented 的寬度無法預留，README 建議讓它單獨一行。                                                                                                                                                            |
| **TASK-607** |   文件   | 文件與 token 說明中性化 [✅]                        | `design-system.md`、`anchor-ui-components-list.md`、規格書中「工具卡片」「工具標頭列」等描述改為通用說法；元件 JSDoc 與 Storybook 的範例文字一併檢查。token 名稱不變。<br>結果：`design-system.md` 的 5.1 改為「卡片」、5.3 改寫為「頁面標題區 (Page Header)」（slot 結構與版面，舊 Header 標為棄用），token 註解（`--color-surface-plus`、`--radius-lg`、Purple）、元件清單、Favorite Button / Accordion 的 JSDoc 與 Storybook 說明改為通用說法；規格書沒有相關描述。範例資料（如 Breadcrumb 的「工具」、ToolPage 範例頁）是示範內容，保留。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **TASK-608** |   導入   | 第二個專案導入與 `2.0.0` 移除清單                   | 1. 在 ToolBox 以外的專案（待定）以 Release tarball 導入 `1.2.0`，記錄整合回饋（比照 TASK-509）。**發布後進行**：2026-12-22 尚無可導入的專案，決定不延後 `1.2.0`；回饋中屬於新需求的項目排入下一個次要版本。<br>2. 整理 `2.0.0` 移除清單與遷移步驟，寫入升級手冊。[✅]（升級手冊「四、`2.0.0` 預定移除清單」：`<aui-header>`、Card 的 `hot` / `hot-label`、Output 的預設狀態，以及更早棄用的 Tag `preserve-case` 與型別 `CodeFoldRange`。）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

#### 交付成果 (Deliverables)

- 新元件 `<aui-page-header>`（入口、體積基準、視覺回歸與 Storybook 頁面）；`<aui-header>` 標為 deprecated 並在升級手冊列出對照。
- Card 的 `badge` slot 與 light DOM 連結、Navbar 的 `search` / `theme` slot 與三態主題。
- `registerLocale()` 與英文訊息表。
- 以屬性傳入內容的元件的 SSR 版面穩定做法。
- Anchor UI **v1.2.0** 發布至 GitHub Releases（先以 `-beta` 預覽版驗證：`v1.2.0-beta`、`v1.2.0-beta.1`）。

#### 驗收條件 (Acceptance Criteria)

- [✅] 既有專案不修改程式即可升級到 `1.2.0`：`<aui-header>` 的 `hot` / `favoritable` 等舊用法仍可運作，使用時 Storybook 與升級手冊標示為 deprecated。（2026-12-22 確認：ToolBox 安裝 `v1.2.0-beta.1` 測試無問題；`header.test.ts`、`card.test.ts` 的舊用法測試通過；Storybook 的 Header 頁標為「已棄用」，Card 頁與升級手冊列出改寫方式。）
- [✅] `<aui-page-header>` 不依賴其他元件；各 slot 沒有內容時不留空白間距；雙主題視覺基準圖與 axe 檢測通過。（2026-12-22 確認：`pnpm test`（63 個檔案、1268 項，含 a11y）與 `pnpm test:visual:docker`（25 個檔案、114 項，基準圖無差異）通過；相依白名單中 `page-header` 沒有任何相依，由 CI 的 `pnpm verify:package` 檢查。）
- [✅] 以 `registerLocale('en', …)` 註冊並把 `<html lang>` 設為 `en` 後，所有元件的內建文字（含螢幕閱讀器播報）都不再出現中文；改回 `zh-TW` 時恢復中文。（2026-12-22 確認：`src/locale.test.ts` 通過。）
- [✅] 伺服器輸出的 HTML 中看得到 Card 的連結（以 `smoke/angular-ssr` 或單元測試驗證）。（2026-12-22 確認：`pnpm smoke angular-ssr` 通過，`scripts/smoke-ssr.mjs` 檢查伺服器 HTML 中 `heading` slot 的 `<a href>`。）
- [✅] 以屬性傳入內容的元件，在 SSR 頁面上升級前後的版面位移符合 CLS < 0.1。（Breadcrumb、Segmented 升級前後高度相同，本身不造成版面位移；`smoke/angular-ssr` 延後 JS 驗證。同頁的 Input、Card 等元件升級前的高度不同，不在此項範圍）
- [ ] ToolBox 以外的專案導入 `1.2.0` 並通過正式建置。（TASK-608，`1.2.0` 發布後進行，不作為發布條件）

#### 2.0.0 移除清單（預定）

- 移除 `<aui-header>`（`@anchor-ui/core/header` 入口），改用 `<aui-page-header>`。
- 移除 Card 的 `hot` / `hot-label`。
- Output 的 `status` 預設值改為中性狀態。
- 更早版本已標為 deprecated 的項目：Tag 的 `preserve-case`、型別 `CodeFoldRange`。

遷移步驟見升級手冊「四、`2.0.0` 預定移除清單」。

### `1.3.0`：導入回饋的基本元件

> **狀態：已發布。`v1.3.0-beta`（2026-12-23）、`v1.3.0-beta.1`（2026-12-24，業務專案整合測試的修正）、`v1.3.0`（2026-12-24，正式版）**。

- **來源**：新專案導入時提出的需求（TASK-608 所說「屬於新需求的項目排入下一個次要版本」）。依「元件庫只提供基本且常用、無法以現有元件組合出來的元件」的原則篩選，沒有另立 TASK 編號。
- **內容**：`<aui-switch>`、`<aui-checkbox>`、`<aui-select>`（含 Segmented 以 `<option>` 宣告選項）、`<aui-tabs>`、`<aui-spinner>`、`<aui-progress>`；按鈕、輸入框、下拉選單的尺寸變數；`styles.css` 的表格樣式；不需打包工具的單一檔案。規格見元件清單第 7 節，用法與版本差異見 README 與升級手冊。
- **不納入**：npm 發布、`aui-icon`、側邊欄、Tailwind 對應、狀態點 / 數字徽章 / 空狀態、`aui-slider`（複用性低，或可由現有元件組合）。

---

## 三、各階段工期估算與里程碑檢核表 (Timeline & Milestones)

|    階段     | 階段主題                        | 包含核心工程任務                                                      | 預估工期 | 累計工期 |         版本里程碑         | 關鍵檢核條件 (Gate Criteria)                                                                      |
| :---------: | ------------------------------- | --------------------------------------------------------------------- | :------: | :------: | :------------------------: | ------------------------------------------------------------------------------------------------- |
| **Phase 0** | 基礎建設、Tokens 與工程管線     | ESLint/Stylelint、Pre-commit（Husky+Commitlint）、PR 基礎 CI          |  1.5 週  |  1.5 週  |          `v0.0.1`          | Tokens 獨立打包發布、Pre-commit 生效、PR 基礎 CI 通過。                                           |
| **Phase 1** | 技術驗證、最小可用原子與測試    | 單元測試框架、a11y 自動化檢測、Vue 3 / Angular yalc 軟連結            |  2.0 週  |  3.5 週  |       `v0.1.0-alpha`       | 雙框架整合測試通過、單元測試覆蓋率 ≥ 85%、通過 WCAG AA 檢測。                                     |
| **Phase 2** | 高頻互動控制項、回饋與視覺 QA   | Tree-shaking 建置架構、Bundle Size 門禁、視覺回歸、共用浮層模組       |  4.5 週  |  8.0 週  |       `v0.2.0-beta`        | 表單可與 Vue 3 / Angular 雙向綁定、視覺回歸差異 ≤ 0.1%、體積不超出預算、單獨引用不夾帶其他元件。  |
| **Phase 3** | 業務複合元件與自動化預覽        | 跨框架 CI 冒煙測試、Storybook 自動化 PR 預覽部署                      |  2.5 週  | 10.5 週  |          `v0.3.0`          | 組裝出完整工具頁、PR 自動產出 Storybook 預覽連結。                                                |
| **Phase 4** | 進階功能、獨立導覽抽屜與正式 CD | release-please CD 自動發布、Dependabot 安全掃描、業務專案導入、授權檔 |  3.0 週  | 13.5 週  | **`v1.0.0`**<br>_(正式版)_ | GitHub Release 自動發布成功、業務頁面導入並通過正式建置、發布套件 0 漏洞。                        |
| **Phase 5** | 框架整合強化與互動元件擴充      | Angular SSR 冒煙測試、模板型別宣告、React 19 範例與冒煙測試           |  4.0 週  | 17.5 週  |          `v1.1.0`          | Angular SSR 與 React 冒煙測試納入必要檢查、框架模板有型別檢查、Popover / Menu 符合 WAI-ARIA APG。 |
| **Phase 6** | 元件通用化與在地化              | Page Header、Card / Navbar 通用化、內建文字在地化、SSR 版面穩定       |  4.0 週  | 21.5 週  |          `v1.2.0`          | 新 API 不破壞既有用法、內建文字可整批替換、既有專案（ToolBox）不修改即可升級。                    |

> **總工期預估**：約 **13 ~ 14 週**（以 1 位前端工程師全職投入估算；若為 2 人協同開發約可壓縮至 7 ~ 8 週）。Phase 5 為 `1.0.0` 之後的擴充，另需約 4 週；Phase 6（草案）再約 4 週。

---

## 四、工程架構與流水線規範 (Engineering Standards & Pipeline)

### 1. Pre-commit 檢核標準 (Local Git Hooks)

每次執行 `git commit` 時，由 Husky 與 lint-staged 觸發以下檢查：

1. **ESLint (`--fix`)**：檢查 TypeScript 與 Lit 語法、變數作用域、禁止使用未經定義的 CSS properties。
2. **Stylelint (`--fix`)**：檢查 SCSS 命名、巢狀深度、強制使用 Design Tokens 變數，禁止寫死十六進位色彩。
3. **Prettier (`--write`)**：統一檔案縮排（2 spaces）、分號與引號規則。
4. **Typecheck (`tsc --noEmit`)**：針對整體專案執行靜態型別編譯檢驗。
5. **Commitlint**：檢查 Commit 訊息格式，格式必須為：`type(scope): subject`（如 `feat(button): add loading state`）。

---

### 2. CI 流水線標準 (PR Validation Pipeline)

每次發起 Pull Request 或更新分支時，GitHub Actions 自動並行執行：

- **Job 1: Static Analysis**（Lint + Stylelint + Prettier Check + Typecheck）。
- **Job 2: Unit & Component Tests**（執行 Web Test Runner / Vitest，產出測試與覆蓋率報告）。
- **Job 3: Accessibility Tests**（執行 `axe-core`，驗收 WCAG 2.1 AA 標準）。
- **Job 4: Visual Regression Tests**（於固定 Playwright 容器中截圖比對深淺色模式，自帶字型並停用動畫）。
- **Job 5: Build & Size Limit**（編譯生產代碼，驗證 Tree-shaking 與各元件 Bundle Size 不超出預算）。
- **Job 6: Storybook Preview Deploy**（建置 Storybook 並發布 PR 預覽連結）。

---

### 3. CD 發布流水線標準 (Continuous Delivery)

1. **Version & Tag**：由維護者決定發布時機與版號，推送 `v<版號>` tag（預覽版在 `develop` 或 `main`，正式版只在 `main`）。`v1.2.0-beta` 之前由 release-please 依 Conventional Commits 開 release PR 計算版號，之後改為以 tag 發布。
2. **Verify**：CI 檢查 tag 的格式、所在分支與版號順序，並等待該 commit 的必要 CI 通過。
3. **Package Publishing**：以 tag 的版號建置、驗證並打包後，附上 tarball 與依 Conventional Commits 產生的版本說明公開 GitHub Release（不發布至 npm registry）；`main` 的推送同時將最新 Storybook 部署至 GitHub Pages。
4. **Lockstep Deployment**：消費端改用新版的 tarball 網址重新安裝，即鎖定於該版本。
5. 詳細流程與失敗處理見 `doc/anchor-ui-release-guide.md`。

---

### 4. 跨階段風險管理與注意事項 (Risk Management)

1. **跨框架 Custom Element 註冊衝突**
   - _風險_：若多個微前端或獨立專案重複載入相同 Custom Element 標籤（如 `<aui-button>`），會引發瀏覽器拋錯。
   - _對策_：在 Custom Element 定義處加入防禦判斷：`if (!customElements.get('aui-button')) { customElements.define(...); }`。

2. **Shadow DOM 樣式穿透與自訂需求**
   - _風險_：宿主專案有客製化特定間距或局部的需求，但 Shadow DOM 會阻擋外部 CSS。
   - _對策_：所有視覺屬性皆綁定 CSS Custom Properties，並善用 `::part()`（如 `<aui-button part="btn">`）開放指定微調節點。

3. **版本更新與 Breaking Changes 管理**
   - _風險_：元件庫更新導致使用中的專案破版。
   - _對策_：嚴格遵守 **SemVer** 規範，各宿主專案在 `package.json` 中採用精確鎖定版本（例：`"1.0.2"` 而非 `"^1.0.2"`），升級由專案方主動發動並經過回歸測試。
