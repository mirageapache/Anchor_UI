# Anchor UI — 共用元件清單與規格說明 (Components Catalog)

> **文件定位**：本文件依據 [`design-system.md`] 的樣式規範與 [`anchor-ui-planning.md`] 的架構規劃，整理出 Anchor UI 共用元件庫所有預計實作之元件項目、分類、功能與狀態能力說明。
>
> 📌 **相關文件**：
>
> - 實際開發排程與 Phase 階段劃分，請參閱：[`anchor-ui-development-schedule.md`]
> - 樣式規範與 Design Tokens 字典，請參閱：[`design-system.md`]

---

## 一、元件總覽與詳細規格說明

共計盤點出 **20 項** 可共用之 UI 元件與系統模組（Phase 0–4，已於 `1.0.0` 完成），依據原子設計理念（Atomic Design）與功能角色劃分如下；`1.0.0` 之後新增的元件見第 6 節（Phase 5，已於 `1.1.0-beta` 完成）與第 7 節（`1.3.0-beta`），共 29 項。

### 1. 基礎設施 (Foundation)

_非獨立 UI 元件，但為所有元件實作之外觀基礎與依賴單一事實來源。_

- **Design Tokens & Base System**：
  - **說明**：包含 CSS Custom Properties 變數字典（色彩、字級、間距、圓角、動態過渡）。
  - **核心規範**：Minimal Reset、無障礙雙層焦點環（Focus Ring：`:focus-visible`）、輔助 Utilities（`.sr-only`、`.section-label`、`.container`）與執行期深淺雙主題（`data-theme="dark"`）切換。

---

### 2. 原子級元件 (Atoms & Primitives)

1. **Button（通用按鈕）**
   - **自訂標籤**：`<aui-button>`
   - **說明**：系統中最核心的互動元件，支援 4 種語意層級：Primary（品牌主色）、Accent（琥珀金強調）、Ghost（次要邊框）、Danger（破壞性危險操作）。
   - **狀態與能力**：支援 Hover、Active（縮放反饋）、Disabled、鍵盤 Focus 高亮；預設 `md` 尺寸符合 40px 最低觸控規範，`sm`（32px）供高密度介面使用（仍高於 WCAG 2.5.8 AA 的 24px 目標尺寸下限）。

2. **Icon Button（圖示操作按鈕）**
   - **自訂標籤**：`<aui-icon-button>`
   - **說明**：專為複製（Copy）、下載（Download）、關閉等動作設計的 32×32px 方形微型操作鈕。
   - **狀態與能力**：具備 Active 成功回饋狀態（背景與圖示變換為 Success 翠綠色），內建無障礙 aria-label 提示；成功與失敗的播報文字可以 `success-tooltip`、`error-label` 覆寫。

3. **Tag / Badge（標籤與徽章）**
   - **自訂標籤**：`<aui-tag>`
   - **說明**：採用 JetBrains Mono 等寬字體呈現的專業標籤，用於技術分類、版本、格式與狀態標記。
   - **狀態與能力**：支援 7 種語意色彩變體（Brand/Blue、Success/Green、Warning/Amber、Purple、Danger/Red、Info、Neutral），具備半透明低飽和背景（Dim）與對應邊框。文字照原樣顯示，不轉換大小寫；字型可以 `--aui-tag-font-family` 改為一般字型。

4. **Segmented Control（分段控制器 / 模式切換）**
   - **自訂標籤**：`<aui-segmented>`
   - **說明**：膠囊軌道造型的二選一或多選一切換器，常用於編碼/解碼切換、格式選擇或檢視模式切換。
   - **狀態與能力**：滑塊或按鈕高亮過渡、完整的鍵盤左右方向鍵切換支援。

5. **Kbd（鍵盤鍵帽）**
   - **自訂標籤**：`<aui-kbd>`
   - **說明**：內嵌於介面中標註快捷鍵的鍵帽微元件（如 `⌘K`、`Ctrl+C`、`Enter`），具備等寬微立體邊框風格。
   - **狀態與能力**：純展示型微元件，常用於搜尋觸發列、指令面板或按鈕提示中。

6. **Input & Form Field（表單欄位與輸入框）**
   - **自訂標籤**：`<aui-input>`, `<aui-field>`
   - **說明**：包含單行/多行等寬文字輸入框（`input`），以及由標題、次要描述、右側快速動作鈕（如複製、清除）組成的欄位容器（`field` 與 `field-head`）。
   - **狀態與能力**：支援 Focus 品牌雙層光環、Placeholder 淺色提示、Disabled、唯讀模式與高度自動/手動調整。

7. **Output（結果輸出框）**
   - **自訂標籤**：`<aui-output>`
   - **說明**：用於展示運算或轉換結果的單行/區塊文字框，左側帶有 4px 語意垂直指示條。
   - **狀態與能力**：支援成功態（翠綠底綠字）、警告態（淺琥珀底褐字）、錯誤態（淺紅底紅字）與中性態（`status="none"`，灰底、不顯示圖示與狀態前綴），文字採等寬且具備安全折行與溢位處理。

---

### 3. 浮層與回饋元件 (Overlays & Feedback)

8. **Tooltip（懸浮氣泡提示）**
   - **自訂標籤**：`<aui-tooltip>`
   - **說明**：全域浮層氣泡，當滑鼠懸停或鍵盤聚焦於小按鈕/圖示時，提供微型說明文字（Shadcn/ui 風格深色冷黑外觀）。
   - **狀態與能力**：微縮放進出場動畫（0.95 -> 1.0）、動態邊界碰撞檢測、掛載於 Body 避免父容器 overflow 裁切。

9. **Toast Notification System（吐司通知系統）**
   - **自訂標籤 / 服務**：`<aui-toast>`, `ToastService`
   - **說明**：堆疊式全域通知元件，支援單一實例廣播呼叫。位置可設定為左上、中間上方、右上、左下、中間下方、右下（預設）；手機（寬度 480px 以下，或橫放時高度 480px 以下）一律顯示在中間上方。
   - **狀態與能力**：支援 5 種狀態（Success、Error、Warning、Info、Loading），平滑滑入滑出動畫、自動定時關閉、手動關閉。

10. **Modal（通用彈窗外框容器）**
    - **自訂標籤**：`<aui-modal>`
    - **說明**：彈窗的外層對話框框架（類似 Bootstrap Modal），負責彈窗的遮罩、外框、尺寸規格、層級與開闔動畫。內部預留 Header、Body、Footer 插槽，開發者可在內部自由置入客製業務表單、資料明細或複雜互動功能。
    - **狀態與能力**：支援大中小三種尺寸規格（`size="sm" | "md" | "lg"`）、背景半透明模糊遮罩（Backdrop Blur）、點擊遮罩關閉（可配置開關）、鍵盤 ESC 鍵退出、焦點鎖定（Focus Trap）、開啟時鎖定背景頁面捲動，以及自訂內容 Slot 插槽與開關狀態事件監聽。

11. **Alert（提示與確認對話框）**
    - **自訂標籤 / 服務**：`<aui-alert>`, `AlertService`
    - **說明**：專門負責反饋提示與二次確認的輕量對話框（功能外觀類似 SweetAlert2），嚴格限定於 Alert / Confirm / Prompt 提示使用，不作為複雜業務頁面的承載容器。
    - **狀態與能力**：支援彈跳向量圖示（成功打勾 Success、失敗打叉 Error、警告驚嘆號 Warning、資訊 Info）、可自訂提示標題、內容說明文字、確認與取消按鈕文字與色彩樣式；提供命令式 TypeScript 單例呼叫（如 `AlertService.confirm(...)`、`AlertService.alert(...)`）與宣告式標籤元件；內建 ESC 鍵取消、Enter 鍵快速確認與無障礙焦點管理。

---

### 4. 複合型元件 (Molecules & Organisms)

12. **Card（卡片）**
    - **自訂標籤**：`<aui-card>`
    - **說明**：用於首頁、列表或分類導覽的內容卡片（文章、產品、工具等），展示標題、簡介描述、標籤群與連結。
    - **狀態與能力**：支援 Hover 微抬升（`translateY(-2px)`）與外框品牌色高亮、精選外框（`featured`）與徽章 slot、文字行數裁切（Line Clamp）。

13. **Accordion（手風琴說明與 FAQ）**
    - **自訂標籤**：`<aui-accordion>`
    - **說明**：基於語意 `<details>` 與 `<summary>` 的內容收折區塊，用於頁面中展示操作說明、限制規範或常見問題。
    - **狀態與能力**：展開時外框平滑高亮、標題旋轉箭頭指示、支援多區塊手風琴聯動或獨立開闔；排版有 `doc`、`faq` 與無外框的 `plain`（側欄的可收合選單）。

14. **FileUpload Dropzone（拖放檔案上傳區）**
    - **自訂標籤**：`<aui-dropzone>`
    - **說明**：虛線框外觀的拖放式檔案上傳區，提示使用者拖入檔案或點擊瀏覽選檔。
    - **狀態與能力**：拖曳懸浮（Dragover）整塊染上 Accent 琥珀色與邊框加亮、點擊（或 Enter / Space）開啟原生 input[type=file] 檔案選取器、支援檔案格式限制提示與過濾；取得的檔案由 `aui-file-drop` 事件送出（元件不保留已選的檔案，也不參與表單送出）。

15. **Favorite Toggle Button（收藏星號按鈕）**
    - **自訂標籤**：`<aui-favorite-btn>`
    - **說明**：星號形狀的開關切換按鈕，用於將常用項目加入我的最愛。
    - **狀態與能力**：點擊放大微動態、已收藏時實心琥珀色高亮、未收藏時灰階線條；語意為切換按鈕（`aria-pressed`），使用者切換後觸發 `aui-change` 事件；懸停或聚焦時以內建的 Tooltip 顯示提示。

16. **Code View（IDE 風格程式碼檢視區）**
    - **自訂標籤**：`<aui-code-view>`
    - **說明**：專為展示轉換結果（JSON、代碼、格式化文本）設計的進階檢視區。
    - **狀態與能力**：支援左側 Sticky 黏性行號列（水平捲動時行號不位移）、語法區塊折疊（Fold/Unfold）。

17. **Page Header（頁面標題區）**
    - **自訂標籤**：`<aui-page-header>`（取代 1.2.0 起棄用的 `<aui-header>`）
    - **說明**：頁面頂部的標題區，負責主標題（預設 H1）與簡述的版面與字級節奏；階層導覽、標籤、返回鈕、徽章、操作與分頁等附加內容一律以 slot 放入，不依賴其他元件。
    - **狀態與能力**：slot 有 `breadcrumb`、`tags`、`prefix`、`heading`、`suffix`、`actions`、預設（簡述）與 `footer`，沒有內容的 slot 不佔空間；舊的 `<aui-header>` 為其子類別，保留 HOT 徽標與收藏鈕至 2.0.0。

---

### 5. 導覽與抽屜側欄 (Navigation & Drawer)

18. **Drawer（可收合抽屜側邊欄）**
    - **自訂標籤**：`<aui-drawer>`
    - **說明**：獨立的可收合側邊欄元件（Off-canvas Drawer），不綁死特定的頁面整體版型 Layout，各專案可自由嵌入。常用於行動端滑入選單、側邊過濾面板或操作設定欄。
    - **狀態與能力**：支援左右滑出方向（`placement="left" | "right"`）、展開與收合平滑過渡動態、半透明背景遮罩、點擊遮罩或 ESC 鍵關閉、抽屜開啟時鎖定背景捲動。

19. **Navbar（頂部導覽列）**
    - **自訂標籤**：`<aui-navbar>`
    - **說明**：獨立的站台頂部導覽列元件（Site Header），固定或吸頂於視窗上方（高度 64px）。整合品牌 Logo（含 Accent 亮點圓點）、自訂導覽選單插槽、快捷搜尋觸發鈕（內嵌 `⌘K` 鍵帽）與深淺主題切換開關。
    - **狀態與能力**：隨滾動 Sticky/Fixed 吸頂樣式、深淺主題切換事件驅動、響應式漢堡選單觸發按鈕（可與 Drawer 連動開關）。

20. **Footer（通用頁尾）**
    - **自訂標籤**：`<aui-footer>`
    - **說明**：獨立的站台通用頁尾元件，置於專案頁面最底層。提供統一風格的版權宣告（Copyright）、專案版本資訊、社群/GitHub 快速連結與次要選單插槽。
    - **狀態與能力**：支援簡潔單列（Minimal）與多欄導覽（Columns）版型插槽、自適應響應式排列、雙主題色彩自動適配。

---

### 6. Phase 5 新增 (Added after 1.0.0)

_來源為 `1.0.0-beta` 的整合測試回饋；排程與驗收條件見 [`anchor-ui-development-schedule.md`] Phase 5。_

21. **Popover（彈出面板）**
    - **自訂標籤**：`<aui-popover>`
    - **說明**：點擊觸發、承載可互動內容（清單、連結、按鈕）的非強制回應浮層，例如導覽列的通知清單。Tooltip 只用於說明文字，不放互動內容。
    - **狀態與能力**：沿用 Tooltip 的 top layer 與動態定位；觸發元素帶 `aria-expanded`，開啟後焦點移入面板，ESC 或點擊外部關閉並還原焦點。（已完成，TASK-505）

22. **Dropdown Menu（下拉選單）**
    - **自訂標籤**：`<aui-menu>`
    - **說明**：基於 Popover 的操作選單，例如導覽列的使用者選單、表格列的「更多」操作。
    - **狀態與能力**：依 WAI-ARIA Menu Button 模式實作，方向鍵與 Home / End 移動、首字跳轉、Enter / Space 選取並分派 `aui-select`。（已完成，TASK-506）

23. **Breadcrumb（麵包屑導覽）**
    - **自訂標籤**：`<aui-breadcrumb>`
    - **說明**：頁首的階層導覽，可放進 `<aui-header>`。
    - **狀態與能力**：navigation landmark、目前頁面帶 `aria-current="page"`、分隔符號不進入無障礙樹，連結只接受安全的協定。（已完成，TASK-507：以 `items` 傳入各層；`<aui-header>` 新增 `breadcrumb` slot）

既有元件的擴充：

- **Accordion**：新增無外框變體（`variant="plain"`），用於側欄的可收合選單。（已完成，TASK-503）
- **Card**：新增圖示 slot，用於左側圖示加右側數值的 KPI 卡片。（已完成，TASK-504：`icon` slot）

### 7. `1.3.0-beta` 新增 (Added after 1.2.0)

_來源為導入新專案時的回饋。收錄原則：基本且常用、無法以現有元件組合出來的元件；複用性低或專為單一專案設計的不收錄。
使用方式見 README，版本間的差異見 [`anchor-ui-upgrade-guide.md`](anchor-ui-upgrade-guide.md)。_

24. **Switch（開關）**
    - **自訂標籤**：`<aui-switch>`
    - **說明**：立即生效的開／關設定，例如「自動同步」。文字寫在標籤內，點擊文字也會切換。
    - **狀態與能力**：內部是帶 `role="switch"` 的原生 checkbox；表單元件，勾選時以 `value`（預設 `on`）提交，支援 `required`、`form.reset()`、`<fieldset disabled>` 與狀態還原；`checked` 屬性為預設值（`defaultChecked`）。

25. **Checkbox（核取方塊）**
    - **自訂標籤**：`<aui-checkbox>`
    - **說明**：隨表單送出的勾選項目，例如同意條款、多選清單。
    - **狀態與能力**：與 Switch 共用表單行為；另有 `indeterminate`（部分選取），只由使用者切換清除。

26. **Select（下拉選單）**
    - **自訂標籤**：`<aui-select>`
    - **說明**：從固定清單中選擇一項。選項直接寫原生的 `<option>` / `<optgroup>` / `<hr>`，可由框架渲染。
    - **狀態與能力**：內部是原生 `<select>`（鍵盤、首字跳轉、行動裝置的選擇器與驗證都由瀏覽器提供），支援的瀏覽器以 `appearance: base-select` 套用面板樣式；`placeholder`、`required`、之後才出現的選項自動選取；表單元件，可用 `v-model` / `ngModel`。Segmented 也可用 `<option>` 子元素宣告選項。

27. **Tabs（分頁）**
    - **自訂標籤**：`<aui-tabs>`
    - **說明**：在同一個位置切換多組內容。`slot="tab"` 的子元素是分頁，其餘的直接子元素依序是面板。
    - **狀態與能力**：WAI-ARIA Tabs 的角色、狀態與鍵盤操作（← → Home End、`activation="manual"`）；未選取的面板以 `hidden="until-found"` 隱藏，「在頁面中尋找」找得到並自動切換；分頁放不下時分頁列水平捲動；`aui-change` 只在使用者切換時觸發。

28. **Spinner（載入指示）**
    - **自訂標籤**：`<aui-spinner>`
    - **說明**：進度未知的載入狀態，與按鈕載入中相同的圖形。
    - **狀態與能力**：`role="progressbar"`，名稱預設為訊息表的「載入中」，`label=""` 時為純裝飾；三種尺寸或 `--aui-spinner-size`；減少動畫時放慢而不停止。

29. **Progress（進度條）**
    - **自訂標籤**：`<aui-progress>`
    - **說明**：已知進度的工作，例如上傳；也可顯示為不確定狀態。
    - **狀態與能力**：內部是原生 `<progress>`；`value` / `max`（數值夾在範圍內、無效的 `max` 為 100），沒有 `value` 或設定 `indeterminate` 時為不確定狀態；名稱預設為訊息表的「進度」。

既有元件與樣式的擴充：

- **Button / Input / Select**：高度、內距、字級與圓角的 CSS 變數（`--aui-button-*`、`--aui-input-*`、`--aui-select-*`）。
- **表格樣式**：`styles.css` 的 `.aui-table` 與 `.aui-table-scroll`，加在原生 `<table>` 上（不是元件），見 [`design-system.md`](design-system.md) 3.4。
- **單一檔案**：`dist/anchor-ui.bundle.js`，供不使用打包工具的頁面以 `<script type="module">` 載入。

---

## 二、元件清單總覽對照表 (Component Inventory)

| 序號 | 元件名稱                 | 建議自訂標籤                  | 分類 (Category) | 核心職責與特性簡述                                                                                 |
| :--: | ------------------------ | ----------------------------- | :-------------: | -------------------------------------------------------------------------------------------------- |
|  -   | **Design Tokens & Base** | _(CSS / SCSS)_                |   Foundation    | 樣式系統基石，包含色彩、字型、間距、Reset 與雙主題切換。                                           |
|  1   | **Button**               | `<aui-button>`                |      Atom       | 4 種語意層級按鈕，支援 Hover/Active/Disabled/Loading 狀態。                                        |
|  2   | **Icon Button**          | `<aui-icon-button>`           |      Atom       | 32×32px 微型圖示操作鈕，複製/下載狀態微動態回饋。                                                  |
|  3   | **Tag / Badge**          | `<aui-tag>`                   |      Atom       | JetBrains Mono 等寬標籤，7 種語意色彩多態變體。                                                    |
|  4   | **Segmented Control**    | `<aui-segmented>`             |      Atom       | 膠囊軌道單選切換器，具備平滑選中過渡與鍵盤無障礙。                                                 |
|  5   | **Kbd**                  | `<aui-kbd>`                   |      Atom       | 鍵盤按鍵鍵帽微元件，等寬字體微立體邊框風格。                                                       |
|  6   | **Input & Form Field**   | `<aui-input>`, `<aui-field>`  |      Atom       | 單行/多行等寬輸入框，整合標籤與右側快捷操作鈕。                                                    |
|  7   | **Output**               | `<aui-output>`                |      Atom       | 結果輸出展示框，4px 左側語意指示條與安全換行防禦。                                                 |
|  8   | **Tooltip**              | `<aui-tooltip>`               |     Overlay     | Shadcn 風格冷黑浮層氣泡，微縮放動態與全域定位。                                                    |
|  9   | **Toast Notification**   | `<aui-toast>`, `ToastService` |     Overlay     | 可設定位置（預設右下角）的堆疊全域通知，5 種語意狀態與 TS 單例調用 API。                           |
|  10  | **Modal**                | `<aui-modal>`                 |     Overlay     | 通用彈窗外框容器（大/中/小尺寸），具備 Header/Body/Footer 插槽供自訂業務功能，似 Bootstrap Modal。 |
|  11  | **Alert**                | `<aui-alert>`, `AlertService` |     Overlay     | 提示與確認彈窗（SweetAlert2 風格），專注於語意圖示、標題、訊息與確認/取消。                        |
|  12  | **Card**                 | `<aui-card>`                  |    Molecule     | 卡片，自適應 Grid、Hover 微浮凸、精選外框與徽章 slot。                                             |
|  13  | **Accordion**            | `<aui-accordion>`             |    Molecule     | 基於 `<details>` 封裝的收折說明與 FAQ 區塊。                                                       |
|  14  | **FileUpload Dropzone**  | `<aui-dropzone>`              |    Molecule     | 虛線框拖放上傳區，Dragover 琥珀金背景與邊框染色提示。                                              |
|  15  | **Favorite Toggle**      | `<aui-favorite-btn>`          |    Molecule     | 星號收藏按鈕，微縮放彈跳動態與實心琥珀金高亮。                                                     |
|  16  | **Code View**            | `<aui-code-view>`             |    Molecule     | IDE 風格代碼檢視區，Sticky 黏性行號列與程式碼摺疊。                                                |
|  17  | **Page Header**          | `<aui-page-header>`           |    Molecule     | 頁面標題區（H1 與簡述），階層導覽、標籤、操作等以 slot 放入；取代已棄用的 `<aui-header>`。         |
|  18  | **Drawer**               | `<aui-drawer>`                |   Navigation    | 可收合抽屜側邊欄，支援側滑展開/收合、遮罩與背景捲動鎖定。                                          |
|  19  | **Navbar**               | `<aui-navbar>`                |   Navigation    | 64px 獨立頂部導覽列，整合 Logo、搜尋按鈕、導覽選單與主題切換。                                     |
|  20  | **Footer**               | `<aui-footer>`                |   Navigation    | 獨立通用頁尾，整合版權宣告、版本資訊、外部連結與次要選單。                                         |
|  21  | **Popover**              | `<aui-popover>`               |     Overlay     | 點擊觸發、承載互動內容的彈出面板，焦點移入與還原。                                                 |
|  22  | **Dropdown Menu**        | `<aui-menu>`                  |     Overlay     | 基於 Popover 的操作選單，WAI-ARIA Menu Button 鍵盤操作。                                           |
|  23  | **Breadcrumb**           | `<aui-breadcrumb>`            |   Navigation    | 麵包屑導覽，navigation landmark 與 `aria-current`。                                                |
|  24  | **Switch**               | `<aui-switch>`                |      Atom       | 立即生效的開／關設定，`role="switch"` 的表單元件。                                                 |
|  25  | **Checkbox**             | `<aui-checkbox>`              |      Atom       | 隨表單送出的核取方塊，支援部分選取（indeterminate）。                                              |
|  26  | **Select**               | `<aui-select>`                |      Atom       | 下拉選單：原生 `<option>` 為選項，原生 `<select>` 加自訂面板樣式。                                 |
|  27  | **Tabs**                 | `<aui-tabs>`                  |   Navigation    | 分頁：`slot="tab"` 的按鈕與依序對應的面板，WAI-ARIA Tabs 鍵盤操作。                                |
|  28  | **Spinner**              | `<aui-spinner>`               |      Atom       | 載入指示：不確定進度的 progressbar，名稱走訊息表，三種尺寸。                                       |
|  29  | **Progress**             | `<aui-progress>`              |      Atom       | 進度條：原生 `<progress>`，`value` / `max`，沒有 `value` 時為不確定狀態。                          |
