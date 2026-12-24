# Anchor UI 升級遷移手冊

> 給在專案中使用 `@anchor-ui/core` 的開發者：如何升級到新版本，以及各版本需要注意的變更。
> 安裝與框架設定見 [README 的「在其他專案中導入」](../README.md#在其他專案中導入-installation)。

---

## 一、版本規則

| 版本形式                | 例子         | 意義                                                           |
| ----------------------- | ------------ | -------------------------------------------------------------- |
| `x.y.z-beta`、`-beta.n` | `1.1.0-beta` | 預覽版：功能已完成、仍在測試，供先行驗證。正式專案請等正式版。 |
| `x.y.z`                 | `1.1.0`      | 正式版。                                                       |

- 版號遵循 [SemVer](https://semver.org/lang/zh-TW/)。`1.0.0` 起：
  - **修補版**（`1.0.0` → `1.0.1`）只有錯誤修正，可直接升級。
  - **次要版**（`1.0.x` → `1.1.0`）新增功能，保持相容。
  - **主要版**（`1.x` → `2.0.0`）含不相容的變更，本手冊會列出遷移步驟。
- `1.0.0` 以前的 `0.x` 版本任何一版都可能有不相容的變更。
- 每一版的變更列在 [GitHub Releases](https://github.com/mirageapache/Anchor_UI/releases) 與 [`CHANGELOG.md`](../CHANGELOG.md)。

---

## 二、升級步驟

1. 到 [GitHub Releases](https://github.com/mirageapache/Anchor_UI/releases) 找到要升級的版本，閱讀變更說明與本手冊對應的段落。
2. 以新版本的 tarball 網址重新安裝（把兩處版號換成新版本）：

   ```bash
   npm install https://github.com/mirageapache/Anchor_UI/releases/download/v1.3.0/anchor-ui-core-1.3.0.tgz
   # 或
   pnpm add https://github.com/mirageapache/Anchor_UI/releases/download/v1.3.0/anchor-ui-core-1.3.0.tgz
   ```

   以網址安裝的相依不會被 `npm update` 自動升級，版本完全由網址決定。

3. 確認 `package.json` 與 lockfile 都已更新，並一起提交。
4. 重新建置並檢查：

   - [ ] 型別檢查與正式建置通過（`vue-tsc` / `ng build` 等）。
   - [ ] 用到的元件畫面正常，深淺兩種主題都看過。
   - [ ] 表單元件（`<aui-input>`、`<aui-select>`、`<aui-segmented>`、`<aui-switch>`、`<aui-checkbox>`）的雙向綁定與送出仍正常。
   - [ ] 有監聽 `aui-` 事件的地方行為不變。

若要回到舊版，以舊版本的網址重新安裝即可。

---

## 三、各版本注意事項

### `1.3.0`

正式版。元件程式碼與 `1.3.0-beta.1` 相同，只多了下面兩項文件補充；從 `1.2.0` 升級時，
請一併閱讀下方 `1.3.0-beta.1` 與 `1.3.0-beta` 兩個段落（新增的功能與行為變更都列在那裡），沒有不相容的變更。

- `@anchor-ui/core/undefined` 與 `/table` 是全域樣式，請放在全域的樣式檔，不要放在 Angular 的元件樣式或 Vue 的 `<style scoped>`
  （選擇器會被限定在該元件的範本，兩者合計約 7 kB 也會超過 Angular 單一元件樣式的預設預算）。
- `<aui-segmented>` / `<aui-select>` 選取中的選項被移除時，`value` 保留原值、沒有選取任何項目、表單不送出值，
  之後再加入該選項會自動選回（既有的行為，先前沒有寫進文件）。

### `1.3.0-beta.1`

錯誤修正，沒有不相容的變更。從 `1.3.0-beta` 升級不需要改動程式，但請檢查下列行為是否影響專案的測試：

- **以 property 把 `disabled` 設回 `false` 後，內部控制項恢復可用**（`<aui-input>`、`<aui-select>`、`<aui-segmented>`、
  `<aui-switch>`、`<aui-checkbox>`、`<aui-button>`）：先前元件外觀與 `disabled` 都顯示可用，內部的控制項卻停在停用狀態，
  要等下一次重新渲染才恢復。Angular 的 `control.enable()` / `form.enable()` 走的就是 property，表單停用再啟用後整組欄位無法輸入。
  這是 `1.3.0-beta` 之前就有的問題；jsdom / happy-dom 沒有 `formDisabledCallback`，在那裡測不出來。
- **輸入框與下拉選單的邊框變深**（WCAG 1.4.11 非文字對比）：`<aui-input>`、`<aui-select>` 的邊框改用新的 token
  `--color-control-border`（淺色 `#7c8ca2`、深色 `#8494ab`），與相鄰底色達 3:1 以上（原本的 `--color-border` 只有 1.18:1 / 1.72:1）。
  `--color-border` 本身沒有變，卡片、分隔線等維持原樣。想維持舊外觀可在 `:root` 設定 `--color-control-border: var(--color-border)`；
  有畫面截圖比對的專案需要更新基準圖。專案自己的 `tokens` 覆寫檔若逐一列出色彩 token，請補上這一個。
- **深色主題下 `<aui-switch>` 關閉時的軌道略暗**（`#94a3b8` → `#8494ab`）：白色滑塊對軌道的對比由 2.56:1 提高到 3.09:1；淺色主題不變。
- **元件升級前（SSR、延後載入）的版面不再跳動**，需載入 `styles.css`（或 `@use '@anchor-ui/core/undefined'`）：
  `<aui-input>` 預留升級後的高度（原為 0；多行以 3 列預留，可用 `--aui-input-reserved-height` 調整）；
  `<aui-field>` 的 `label` / `description` 先以 `::before` / `::after` 顯示；`<aui-tabs>` 先排成升級後的版面（原本升級時高度會增加約 35px）。
  專案若自己寫過這些元件的 `:not(:defined)` 規則，請確認沒有重複預留。
- **`<aui-select>` 還沒有選項時維持一行的高度**（原本塌成 26px，選項載入後把下方內容推開）。
- **`--font-cjk` 在 `'Microsoft JhengHei'` 之前加上 `'Microsoft JhengHei UI'`**：繁體中文 Windows 上沒有設定 `line-height` 的中文
  行高與 `1.2.0`（由 `system-ui` 解析成 UI 版本）相同，不會變高。自行覆寫 `--font-cjk` 的專案不受影響。
- 新增 SCSS 入口 `@anchor-ui/core/table`（`.aui-table`）與 `@anchor-ui/core/undefined`（元件升級前的版面），
  給已有自己的 reset、只載入 `tokens.css` 的專案使用。
- `<aui-select>` 內部的 `<select>` 加上 `id`，Chrome Issues 面板不再回報「A form field element should have an id or name attribute」。
- **空白的數字屬性視為沒有設定**，與原生屬性相同：`<aui-progress value="">` 改為不確定狀態（原為 0%），`max=""` 時 `el.max` 為 `null`（原為 0，畫面同樣以 100 計算）；
  `<aui-input type="number">` 的 `min=""` / `max=""` 不再限制範圍（原為 0：`min=""` 使負數、`max=""` 使正數被判為超出範圍）。後端範本輸出空值時不必另外判斷。
- **`<aui-segmented>` 的 `options` 設為 `null` / `undefined` 時改由 `<option>` 子元素產生選項**：先前只要指派過 `options`
  （包含框架首幀綁定的 `undefined`），之後就不再讀取 `<option>`。
- **`.aui-table--hover` 的底色變淡**：滑過的列上 `--color-text-secondary` 的文字維持 4.5:1 以上（深色主題原為約 4.3:1）。
  底色可用新的 `--aui-table-hover-color` 指定。`--color-text-muted` 在白底只有約 4.7:1，在條紋列與滑過的列上會低於 4.5:1，
  表格裡的次要文字請用 `--color-text-secondary`。
- **`.aui-table-scroll` 預留的表頭高度**跟著 `.aui-table--compact` 與寫在捲動容器上的 `--aui-table-font-size` 改變
  （以鍵盤移到被固定表頭蓋住的列時，會捲到表頭下方）。內距、字級變數請寫在 `.aui-table-scroll` 上（會繼承到表格）；
  多列的欄標題請自行設定 `scroll-padding-block-start`。
- **`<aui-field copyable>` 的控制項是 `<aui-switch>` / `<aui-checkbox>` 時不顯示複製鈕**：先前複製到的是提交用的 `value`（預設 `on`）。
- **`<aui-tabs>` 選取的面板裡之後才加入、停用或移除可聚焦的內容時，重新判斷面板是否要成為 Tab 停留點**
  （先前只在切換分頁時判斷）。判斷時也把 `<aui-dropzone>`、帶 `href` 的 `<aui-card>`、帶 `removable` / `interactive` 的 `<aui-tag>`、
  `<aui-accordion>`、`<aui-code-view>` 視為可聚焦的內容：只放這些元件的面板不再多一個 `tabindex="0"` 的停留點。
- 分頁列兩端漸層用的內部自訂屬性改名為 `--_aui-tabs-fade-start` / `-end`（`--_` 開頭表示內部用途）。

### `1.3.0-beta`

新增功能，沒有不相容的變更：

- **新 Design Token `--font-cjk`，`--font-ui` / `--font-mono` 加入中日韓字型**：中文不再交給 `system-ui` 依系統語系挑選，
  預設使用各平台內建的繁體中文字型（`'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei'`），不需要載入字型檔。
  簡體中文、日文等網站在 `:root` 覆寫 `--font-cjk`，見 README「載入字型」。
  - 自行覆寫 `--font-ui` / `--font-mono` 的專案不受影響，原本為了中文字型而覆寫的可以移除。
  - 有載入 Inter 與 JetBrains Mono 的頁面，英數字的顯示不變。沒有載入時，退回的拉丁字型順序略有調整：
    `--font-ui` 在 Windows 仍是 Segoe UI、Android 仍是 Roboto，macOS / iOS 改由 PingFang TC 的英數字顯示（原為 San Francisco）；
    `--font-mono` 在 Windows 改為 Cascadia Mono / Consolas（原為瀏覽器預設的等寬字型）。
- **`<aui-field>` 標題的大寫轉換與字距可調整**：`--aui-field-label-text-transform`（預設 `uppercase`）與
  `--aui-field-label-letter-spacing`（預設 `0.04em`）。中文或中英混排的介面可在 `:root` 設為 `none` / `normal`。
- **`<aui-input>` 的字型可調整**：`--aui-input-font-family`（預設為等寬字型 `--font-mono`），名稱、說明等一般文字欄位可設為 `var(--font-ui)`。
- **`<aui-input type="number">`**：數值輸入，新增 `min` / `max` / `step`（數字或 `any`）與 `valueAsNumber`。
  `value` 仍是字串，不是數字的內容視為空字串（與原生 input 相同）；未設定 `step` 時只接受整數。
  先前 `type="number"` 會退回 `text`：已經這樣寫的地方升級後會變成真正的數值輸入，非數字的值會被清空。
- **`<aui-input>` 新增 `inputmode`**：螢幕鍵盤的類型提示（如 `numeric`、`decimal`），會傳給內部的輸入框。
  先前寫在 `<aui-input>` 上的 `inputmode` 沒有作用（留在外層元素上），升級後開始生效。
- **控制項的尺寸與圓角可用 CSS 變數調整**（會繼承，可設定在 `:root` 或任一容器上）：`<aui-button>` 的
  `--aui-button-min-height` / `-padding-inline` / `-font-size` / `-radius`（未設定時維持各 `size` 的預設值），
  `<aui-input>` 的 `--aui-input-padding-block` / `-padding-inline` / `-font-size` / `-radius`，`<aui-select>` 同名的
  `--aui-select-*`。見 README「調整控制項的尺寸與圓角」。
  - `size="sm"` 的 `<aui-button>` 在繼承的字級大於按鈕字級時，外層元素原本比按鈕高 1px（33px），現在是 32px。
- **新元件 `<aui-spinner>`（載入指示）與 `<aui-progress>`（進度條）**：入口 `@anchor-ui/core/spinner`、`@anchor-ui/core/progress`。
  - `<aui-spinner>`：`size`（`sm` 16px / `md` 24px / `lg` 40px）或 `--aui-spinner-size`，顏色跟著文字色（或以 `--aui-spinner-color` 指定）。
    無障礙名稱預設為訊息表的「載入中」（`status.loading`），可用 `label` 指定；旁邊已有文字時設 `label=""`（純裝飾）。
  - `<aui-progress>`：`value`（0 到 `max`，預設 100）；沒有 `value` 或設定 `indeterminate` 時為不確定狀態
    （Vue 請用 `:indeterminate`：`:value` 從數字改回 `null` 時 Vue 會寫入 `0`）。寬度填滿容器，在 flex 列等位置為 160px。內部是原生 `<progress>`，
    名稱用 `label`（預設為訊息表新增的 `progress.label`「進度」）。外觀以 `--aui-progress-height` / `-color` /
    `-track-color` / `-radius` 調整。百分比文字與完成通知由使用端處理。
  - `styles.css` 為兩者預留升級前（SSR）的大小。自訂語言表的專案可補上 `progress.label`（缺少時顯示預設的中文）。
  - 型別：`AuiLocaleStrings` 多了必要的群組 `progress`。把整份語言表宣告為 `AuiLocaleStrings` 的專案升級後會有型別錯誤，
    請補上 `progress: { label: '…' }`，或改用 `AuiLocalePartial`（`registerLocale` 接受的型別）。
- **`styles.css` 新增表格樣式**：`.aui-table`（加在原生 `<table>` 上；修飾類別 `--striped` / `--hover` / `--compact` /
  `--nowrap`，數值欄 `.aui-table__numeric`）與捲動容器 `.aui-table-scroll`（水平捲動；設定 `--aui-table-max-height`
  後欄標題固定在頂端）。只影響加上這些 class 的元素。見 README「表格樣式」。
- **不需打包工具的單一檔案 `dist/anchor-ui.bundle.js`**（`@anchor-ui/core/bundle.js`）：含 Lit 與相依套件、已壓縮，
  可直接以 `<script type="module">` 載入並註冊所有元件，匯出內容與全量入口相同。使用打包工具的專案不需要也不應改用它。
  見 README「不使用打包工具」。
- **新元件 `<aui-tabs>`（分頁）**：入口 `@anchor-ui/core/tabs`。分頁按鈕以 `slot="tab"` 放入，其餘的直接子元素依序是各分頁的面板；
  元件加上 WAI-ARIA Tabs 的角色、狀態與鍵盤操作（← → Home End；`activation="manual"` 時按 Enter / Space 才切換）。
  以 `value` 指定選取的分頁（分頁的 `value` 屬性或順序），使用者切換時觸發 `aui-change`。
  - 未選取的面板以 `hidden="until-found"` 隱藏：內容仍在頁面中，「在頁面中尋找」找得到並自動切換。
    面板的內距、邊框請寫在面板裡面的元素上（寫在面板本身的，隱藏時會被歸零）。
  - 分頁放不下時分頁列水平捲動。元件的寬度是容器的 100%，放在依內容決定寬度的容器（inline-block、彈出面板）裡時請自行指定寬度。
  - SSR 時 `styles.css` 在升級前只顯示第一個面板；選取的不是第一個分頁時，請在未選取的面板上先寫 `hidden`。
  - 分頁列兩端的捲動漸層需要可做動畫的長度，載入時以 `CSS.registerProperty` 向整個頁面註冊兩個內部用的自訂屬性
    （`--aui-tabs-fade-start` / `-end`，不繼承，不影響其他元素）。
- **新元件 `<aui-select>`（下拉選單）**：入口 `@anchor-ui/core/select`。選項直接寫原生的 `<option>`（可用 `<optgroup>`、`<hr>`），
  增減與文字變更自動同步；`placeholder` 為尚未選擇時的提示文字，搭配 `required` 即為必填。表單元件，可用 `v-model` /
  `ngModel`（加 `ngDefaultControl`），也可放進 `<aui-field>`。
  - 內部是原生 `<select>`：下拉面板在 Chrome / Edge 135、Safari 27 起套用元件庫的樣式，其餘瀏覽器顯示系統原生的下拉選單。
  - 設定的 `value` 沒有對應的選項時不選取任何選項（顯示提示文字，也不提交），之後加入對應的選項即自動選取。
    這段期間 `value` 仍是設定的值（原生 `<select>` 為空字串）；要判斷是否真的選取了選項，請看 `selectedIndex` 是否為 `-1`。
  - 另有 `selectedIndex`（不計入提示選項）、`showPicker()`（須由使用者操作觸發），以及 `--aui-select-font-family`、
    `--aui-select-picker-max-height`（下拉面板的最大高度）。
  - 與原生 `<select>` 相同，選取的是停用的選項（含提示文字）時不提交。
- **`<aui-segmented>` 可用 `<option>` 子元素宣告選項**：沒有設定 `options` 時，由直接子層的 `<option>` 產生選項
  （`value`、文字、`disabled`）；設定過 `options` 之後以它為準。既有的 `options` 用法不變。
- **`styles.css` 為 `<aui-select>` 預留升級前（SSR）的高度**，並在升級前隱藏 `<aui-select>` / `<aui-segmented>` 的 `<option>`
  （否則會先以文字顯示）。高度可用 `--aui-select-reserved-height` 調整。
- **新元件 `<aui-switch>`（開關）與 `<aui-checkbox>`（核取方塊）**：入口 `@anchor-ui/core/switch`、`@anchor-ui/core/checkbox`。
  文字寫在標籤內（`<aui-switch>自動同步</aui-switch>`），點擊文字也會切換；兩者都是表單元件，
  勾選時以 `value`（預設 `on`）提交，支援 `required`、`form.reset()`、`<fieldset disabled>`，也可放進 `<aui-field>`。
  `<aui-checkbox>` 另有 `indeterminate`（部分選取）。
  - 狀態是 `checked`，不是 `value`：`v-model` / `ngModel` 不適用，請以 `:checked` 加 `@change` 綁定（見 README「綁定表單元件」）。
  - 與原生 checkbox 相同，HTML 的 `checked` 屬性是預設值（`defaultChecked`），`checked` property 才是目前狀態。
    Vue / React 範本裡寫的 `checked` 設定的是 property（目前狀態），與它們對原生 checkbox 的處理相同；
    要讓 `form.reset()` 還原為勾選時，請另外綁定 `defaultChecked`（Vue：`:defaultChecked="true"`）。
  - 有文字時無障礙名稱來自文字，`label`（或 `<aui-field>` 的標題）改為無障礙描述的一部分。
  - `styles.css` 為兩者預留升級前（SSR）的指示圖形位置，載入時文字不會移動。
- **測試環境（happy-dom、jsdom）的表單退回方案**：以隱藏 `<input>` 提交的元件在值改變時立即增減這個 `<input>`
  （先前等到下一次更新），設定值之後馬上讀取 `FormData` 就是新的值。也適用於 `<aui-input>`、`<aui-segmented>`。

已知限制：

- `<aui-button>` 放在 `align-items: baseline` 的列中時，按鈕文字的基線比旁邊的文字低約 6px（`1.3.0-beta` 之前就是如此），
  請改用 `align-items: center`。
- 以下三項已在下一版修正：`.aui-table--hover` 列上的次要文字對比低於 4.5:1；`<aui-field copyable>` 用在開關 / 核取方塊時複製到 `on`；
  `<aui-tabs>` 選取的面板內容之後才改變時，不會重新判斷面板是否要成為 Tab 停留點。

### `1.2.0`

Phase 6 的正式版，元件程式碼與 `1.2.0-beta`、`1.2.0-beta.1` 相同。相對於 `1.1.0` 只有新增功能，沒有不相容的變更。

- 從 `1.2.0-beta`、`1.2.0-beta.1` 升級：不需要改動。
- 從 `1.1.0` 升級：不需要改動程式。下列標為棄用的寫法仍可使用，`2.0.0` 才會移除；
  要移除的項目與改寫方式彙整在[四、`2.0.0` 預定移除清單](#四200-預定移除清單)。

新增功能：

- **新元件 `<aui-page-header>`（頁面標題區），`<aui-header>` 棄用**：Page Header 只負責標題與簡述的版面，其他內容都以 slot 放入，不依賴其他元件。
  slot 有 `breadcrumb`、`tags`、`prefix`（標題左側，如返回鈕）、`heading`、`suffix`（緊接標題之後，如徽章）、`actions`、預設 slot（簡述）與 `footer`（如分頁）。
  `<aui-header>` 改為 Page Header 的子類別，同樣具備這些 slot，現有寫法不需修改，但 `2.0.0` 將移除（連同 `@anchor-ui/core/header` 入口）。改寫方式：

  ```html
  <!-- 舊寫法 -->
  <aui-header heading="JSON Formatter" hot favoritable @aui-favorite-change="…"></aui-header>

  <!-- 新寫法：自行載入 tag 與 favorite-btn，收藏狀態綁在收藏鈕的 favorite 上，並監聽它的 aui-change -->
  <aui-page-header heading="JSON Formatter">
    <aui-tag slot="tags" variant="warning">HOT</aui-tag>
    <aui-favorite-btn
      slot="suffix"
      size="lg"
      label="我的最愛"
      :favorite="isFavorite"
      @aui-change="…"
    ></aui-favorite-btn>
  </aui-page-header>
  ```

  - `aui-favorite-change` 的 `detail.favorite` 與收藏鈕 `aui-change` 的 `detail.favorite` 相同。
  - `<aui-header>` 會攔下收藏鈕的 `aui-change`、只對外發出 `aui-favorite-change`；改寫後 `aui-change` 會冒泡到 Page Header 之外，
    外層若有監聽 `aui-change` 的程式（例如表單的變更追蹤），請以 `event.target` 區分來源。
  - `<aui-header>` 的子元素若原本就帶有 `slot="prefix"`、`slot="suffix"` 或 `slot="footer"`，過去不會顯示，升級後會出現在對應位置。
  - 型別 `HeaderHeadingLevel` 改名為 `PageHeaderHeadingLevel`（舊名稱保留為別名）。
  - 載入 `@anchor-ui/core/header` 時會一併註冊 `<aui-page-header>`。

- **`<aui-card>` 新增 `featured` 與 `badge` slot，`hot` / `hot-label` 棄用**：`featured` 只提供琥珀色外框，徽章改以 `badge` slot 放入任何內容。
  `hot` 仍可使用（等同 `featured` 加上 HOT 徽標；`badge` slot 有內容時以 slot 為準），`2.0.0` 移除。改寫方式：

  ```html
  <!-- 舊寫法 -->
  <aui-card heading="JWT Decoder" href="/jwt" hot></aui-card>

  <!-- 新寫法 -->
  <aui-card heading="JWT Decoder" href="/jwt" featured>
    <aui-tag slot="badge" variant="warning">HOT</aui-tag>
  </aui-card>
  ```

  - Card 不會註冊 `<aui-tag>`：只載入 `@anchor-ui/core/card` 時請另外載入 `@anchor-ui/core/tag`。徽章外觀改由 Tag 決定，與舊的 HOT 徽標略有不同。
  - `hot-label="熱門"` 改為把文字放進徽章（`<aui-tag slot="badge">熱門</aui-tag>`）。

- **`<aui-card>` 的連結可放在 light DOM**：在 `heading` slot 直接放入 `<a href>`，點擊範圍會延伸到整張卡片（stretched link），
  伺服器輸出與搜尋引擎看得到這個連結，卡片內也可以放按鈕（加上 `position: relative; z-index: 1`）。既有的 `href` 屬性不變；兩種做法請擇一。
  取捨：卡片上的文字無法以滑鼠選取；連結名稱只有連結文字（不含徽章）；頁面的全域連結樣式會套用在名稱上。
  另外卡片外層改為 `position: relative`，放入卡片的絕對定位內容會以卡片為定位基準。

  ```html
  <aui-card description="…">
    <a slot="heading" href="/articles/42">文章標題</a>
  </aui-card>
  ```

- **`.card-grid` 的最小欄寬與間距可調整**：`--aui-card-grid-min-column-width`（預設 `270px`）與 `--aui-card-grid-gap`（預設 `var(--space-md)`）。

- **主題可跟隨系統**：`setTheme('system')` 依 `prefers-color-scheme` 套用淺色或深色，系統設定改變時隨之切換；
  `getTheme()` 仍回傳實際套用的 `light` / `dark`，新增的 `getThemePreference()` 回傳 `system`。型別 `ThemePreference` 一併匯出。
- **`<aui-navbar>` 可替換區塊與設定快捷鍵**：
  - `search` / `theme` slot 可整塊替換內建的搜尋鈕與主題開關（替換搜尋鈕後快捷鍵仍會分派 `aui-search`，不需要時設定 `no-search-shortcut`）。
  - `search-shortcut` 設定快捷鍵（預設 `mod+k`，`mod` 在 Apple 平台為 ⌘、其他平台為 Ctrl；也可以是 `/` 這類單鍵，在輸入框中不作用），
    `search-shortcut-label` 覆寫鍵帽文字。
  - `theme-system` 讓主題開關改為「淺色 → 深色 → 跟隨系統」的三態按鈕（不再是 switch），名稱由 `theme-mode-label`（預設「主題：{mode}」）
    與 `theme-light-label` / `theme-dark-label` / `theme-system-label` 組成。
  - `aui-theme-change` 的 `detail` 新增 `preference`（即將設定的偏好，三態時可能為 `system`）。在監聽器中 preventDefault 後自行切換時，
    請改呼叫 `setTheme(event.detail.preference)`；自行建立 `NavbarThemeChangeDetail`（如測試的假事件）時需補上 `preference`。
  - `menuDrawer` 除了元素 id，也可以直接傳入元素（只能以 property 設定）。

- **內建文字可替換並支援多語系**：新增 `registerLocale(lang, strings)`（`@anchor-ui/core/locale`，全量入口也有匯出）與完整的英文訊息表
  `@anchor-ui/core/locales/en`。元件依 `<html lang>` 選用註冊的文字，切換 `lang` 時已顯示的元件隨之更新；元件屬性設定時仍然優先。
  含 `{name}` 的文字是樣板（例如 `field.copy: 'Copy {label}'`），詳見 README「內建文字與多語系」。

  ```ts
  import { registerLocale } from '@anchor-ui/core/locale';
  import { en } from '@anchor-ui/core/locales/en';

  registerLocale('en', en);
  ```

  - 文字屬性（`close-label`、`search-label`、`confirm-text` 等）的預設值改為未設定（多數為 `undefined`，`<aui-favorite-btn>` 的 `label` 為空字串），
    畫面上的文字改由訊息表提供，沒有註冊時與先前相同；屬性設為空字串時的結果也與先前相同。
    以 JavaScript 讀取這些 property 會得到 `undefined`（`<aui-favorite-btn>` 的 `label` 為 `''`）而不是預設文字，
    TypeScript 型別也從 `string` 變為 `string | undefined`；需要目前顯示的文字時請讀渲染結果。
  - `copy-label`、`clear-label` 等會接上欄位標題的屬性，值不含 `{label}` 時沿用舊的組合方式，既有設定的結果不變。

- **`<aui-output>` 新增中性狀態 `status="none"`**：灰底、不顯示圖示，螢幕閱讀器不念狀態前綴。預設值 `success` 會把一般結果讀成「成功：…」，
  不是成功或失敗的結果請改設 `status="none"`；`2.0.0` 將把預設值改為 `none`，屆時需要成功樣式的地方請明確寫上 `status="success"`。
- **`<aui-icon-button>` 新增 `error-label`**：操作失敗時播報的文字（預設「操作失敗」）。
- **`<aui-tag>` 的字型可調整**：`--aui-tag-font-family`（預設為等寬字型 `--font-mono`），一般文字標籤可設為 `var(--font-ui)`。
- **`styles.css` 為 SSR 預留元件升級前的高度**：`<aui-segmented>`、`<aui-breadcrumb>` 尚未升級（JS 載入前）時先佔住升級後的高度，
  `<aui-footer>` 先貼齊頁面底部，載入時下方內容不會被推開。可用 `--aui-segmented-reserved-height`、`--aui-breadcrumb-reserved-height`、
  `--aui-footer-reserved-height` 調整；只影響升級前的畫面，詳見 README「伺服器端渲染」。

### `1.1.0`

Phase 5 的正式版，程式碼與 `1.1.0-beta.2` 相同。相對於 `1.0.0` 只有新增功能與錯誤修正，沒有不相容的變更。

- 從 `1.1.0-beta.2` 升級：不需要改動。
- 從 `1.1.0-beta.1` 升級：見下方 `1.1.0-beta.2` 段落；從 `1.1.0-beta` 升級：再加上 `1.1.0-beta.1` 段落。
- 從 `1.0.0` 升級：依序看 `1.1.0-beta`、`1.1.0-beta.1`、`1.1.0-beta.2` 三段。不需要改動程式，但請檢查 `1.1.0-beta` 的「行為修正」與 `1.1.0-beta.2` 的 Dropzone 名稱變更是否影響專案的測試。

### `1.1.0-beta.2`

錯誤修正，沒有不相容的變更：

- **`<aui-dropzone>` 的無障礙名稱包含提示文字**：按鈕的名稱改為「標題＋提示」（例如「拖放檔案到此處，或點擊選擇檔案 支援格式：.json」），
  描述只剩被拒絕檔案的錯誤訊息。先前提示文字只在描述中，Lighthouse 會標出 `label-content-name-mismatch`（WCAG 2.5.3）。
  畫面沒有改變；若專案的測試以名稱或描述查詢上傳區（例如 `getByRole('button', { name })`），請改用新的名稱。

### `1.1.0-beta.1`

新增功能，沒有不相容的變更：

- **新 Design Token：連結色 `--color-link` / `--color-link-hover`**：淺色主題為 `#a75e00` / `#92400e`，深色主題為 `#fbbf24` / `#fde68a`。
  連結文字請改用這兩個 token，不要用 `--color-accent-text`（它是琥珀淡底上的文字色，和內文灰字的亮度幾乎相同）。
  內文段落中的連結須加底線，規則見 [design-system.md 的「連結色使用規則」](design-system.md#連結色使用規則)。
  先前自行定義同名變數的專案可以刪除自己的定義；保留的話會覆寫元件庫的值。
- **表單元件可在 jsdom 中使用**：jsdom 的 `ElementInternals` 只有無障礙屬性，先前 `<aui-input>`、`<aui-segmented>`
  設定值時會拋出 `setFormValue is not a function`，`<aui-button type="submit">` / `"reset"` 也沒有作用。
  現在會自動改走與 happy-dom 相同的退回方案（以隱藏 `<input>` 提交）。
  - 先前為此在測試中加上 `delete HTMLElement.prototype.attachInternals` 的專案可以移除這段。
  - 退回方案的限制：表單本身的驗證（`form.checkValidity()`、送出前的檢查）不包含元件，
    `required` 等驗證請以元件的 `checkValidity()` / `validity` 測試。

### `1.1.0-beta`（Phase 5）

新增功能，沒有不相容的變更。從 `1.0.0` 升級不需要改動，但請檢查下方「行為修正」是否影響你的專案。

- **新元件**：`<aui-popover>`（點擊開啟的彈出面板）、`<aui-menu>`（下拉選單）、`<aui-breadcrumb>`（麵包屑導覽），
  按需載入的入口為 `@anchor-ui/core/popover`、`/menu`、`/breadcrumb`。`<aui-header>` 新增 `breadcrumb` slot。
- **既有元件擴充**：`<aui-accordion variant="plain">`（無外框，適合側欄選單）；`<aui-card>` 新增 `icon` slot。
- **框架的範本型別**：以型別專用的子路徑 `@anchor-ui/core/vue`、`@anchor-ui/core/react` 提供屬性與事件的型別檢查及自動完成，
  在專案的型別宣告檔加上 `/// <reference types="@anchor-ui/core/vue" />`（或 `/react`）即可，設定見 README。
  `vue` 與 `@types/react` 列為選用的 peerDependencies，沒有使用的專案不需要安裝。
- **可覆寫的內建文字**：`<aui-field>` 的 `copy-label` / `copied-label` / `clear-label`、`<aui-output>` 的 `status-label`、
  `<aui-code-view>` 的 `fold-label`（可用 `{start}`、`{end}` 代入行號），供多語系頁面使用。
- **伺服器端渲染（SSR）**：在 Node 中 import 任何入口都不會出錯（Angular SSR 已驗證）。
  伺服器端呼叫 `ToastService` 不做任何事；`AlertService` 回傳的 Promise 以「只能在瀏覽器端使用」的錯誤 reject
  （先前兩者都拋出 `document is not defined`）。
- **`package.json` 的 `exports` 補上 `default` 條件**：不送出 `import` 條件的解析器（例如 CommonJS 模式的 Jest）也能找到模組。

行為修正（下列情況請檢查）：

- **`<aui-input>` 驗證被擋下後顯示錯誤狀態**：送出被擋下或呼叫 `checkValidity()` 失敗後，顯示紅框並設定 `aria-invalid`，
  直到值通過驗證或表單重設。`type="password"` 與 `autocomplete="off"` 的值不再由瀏覽器在返回上一頁時還原。
- **`<aui-alert>` 的 Enter 只在對話框本身的內容中確認**：從 default slot 放入的內容按 Enter 不會確認；
  `destructive` 時只有在提示輸入框中按 Enter 才確認。關閉過程中呼叫 `confirm()` / `cancel()` 不再改寫結果。
- **外層 `<aui-modal>` / `<aui-drawer>` 關閉時，一併關閉其中開啟的對話框**：內層會收到不可取消的 `aui-hide` / `aui-after-hide`。
  退場動畫中重新開啟時，會先補上被中斷那次關閉的 `aui-after-hide`，`aui-show` / `aui-after-hide` 仍成對出現。
- **`<aui-tooltip>`**：沒有內容（`content` 為空且沒有 `content` slot）時不開啟；`for` 指向的元素可以晚於 Tooltip 出現。
  `focus` 觸發只在鍵盤聚焦（`:focus-visible`）時開啟，滑鼠點擊造成的聚焦不再開啟提示。
- **`<aui-field>` 的清除鈕**：輸入框被外層 `<fieldset disabled>` 停用時一併停用。
- **`<aui-code-view>` 的複製**：選取範圍內被收合的行會一併複製，空行也會保留。
- **`<aui-dropzone>` 的拒絕訊息**只列出前五個檔名，其餘以「…（+N）」表示。

### `1.0.0`

第一個正式版，程式碼與 `1.0.0-beta.1` 相同，沒有新的變更。

- 從 `1.0.0-beta.1` 升級：不需要改動。
- 從 `1.0.0-beta` 升級：見下方 `1.0.0-beta.1` 段落。
- 從 `0.3.0` 升級：依序看 `1.0.0-beta` 與 `1.0.0-beta.1` 兩段。注意 `1.0.0-beta.1` 有一項不相容的變更：`<aui-tag>` 不再把文字轉成小寫。

### `1.0.0-beta.1`

> 內容為 `1.0.0-beta` 整合測試回饋的修正。

不相容的變更：

- **`<aui-tag>` 不再把文字轉成小寫**：文字照原樣顯示。先前預設套用 `text-transform: lowercase`，
  `<aui-tag>Verified</aui-tag>` 會顯示成 `verified`，需要加上 `preserve-case` 才保留原本的大小寫。
  - 依賴自動轉小寫的標籤（例如傳入 `JSON`、想顯示成 `json`）請改成直接寫小寫，或自行加上
    `aui-tag::part(base) { text-transform: lowercase; }`。
  - `preserve-case` 已無作用，可以移除；保留也不影響顯示，下一個主要版本才會刪除這個屬性。

行為修正（下列情況請檢查）：

- **`<aui-favorite-btn>` 的提示改用 `<aui-tooltip>`**：先前懸停時出現的是瀏覽器原生提示（來自 SVG `<title>`），
  與 `<aui-icon-button>` 不一致；`<aui-header>` 的收藏鈕同樣受影響。新增 `tooltip`（預設沿用 `label`）、
  `tooltip-placement`（預設 `top`）與 `no-tooltip`。載入 favorite-btn（或 header）時會一併註冊 `<aui-tooltip>`，
  兩者的入口體積因此包含 Tooltip 與 `@floating-ui/dom`。自行在外層包 `<aui-tooltip>` 的專案請移除外層，或加上 `no-tooltip`。
- **`<aui-tag>` 的移除鈕不再顯示懸停提示**：先前同樣是瀏覽器原生提示（SVG `<title>`）。× 的意義本身清楚，
  無障礙名稱仍由 `remove-label`（預設「移除標籤」）提供。
- **`<aui-tooltip>` 的文字與目標的名稱相同時，不再作為目標的描述**：例如圖示按鈕的 `aria-label` 與提示同為「刪除」，
  先前螢幕閱讀器會念兩次。比對目標的 `aria-label`（沒有時比對文字內容）；以 `aria-labelledby` 命名的目標不受影響。
- **`<aui-tooltip block>` 的觸發容器高度跟隨 host**：在 host 上設定高度時，`::part(trigger)` 也會撐滿，
  不需要再自行加上 `aui-tooltip::part(trigger) { height: 100%; }`。host 未設定高度時不受影響。

### `1.0.0-beta`（Phase 4）

新增功能，沒有不相容的變更：

- **新元件**：`<aui-drawer>`（側邊抽屜）、`<aui-navbar>`（頂部導覽列）、`<aui-footer>`（頁尾）、`<aui-code-view>`（程式碼檢視區）。
  按需載入時從各自的入口引用，例如 `import '@anchor-ui/core/drawer'`。
- **新 Design Token**：`--shadow-drawer`。自行覆寫 tokens 的專案不需要改動，未覆寫時使用預設值。
- **深色主題的 `--color-text-muted` 提亮**（`#64748b` → `#8494ab`）：原值在深色底上對比只有 3.1:1，
  未達 WCAG AA；影響深色主題下的 placeholder 與使用這個 token 的文字。自行覆寫此 token 的專案不受影響。
- **Modal 的內部重構**：`<aui-modal>` 的開關邏輯移到與 Drawer 共用的基底類別，屬性、事件、slot 與 CSS part 都沒有改變。
  只有一個型別層面的差異：`AuiModal` 的父類別由 `LitElement` 變為 `ModalDialogElement`（仍繼承自 `LitElement`）。
  一般使用不受影響；若專案自行繼承 `AuiModal` 並宣告了與基底同名的成員，需要改名。
- **關閉鈕的名稱可設定**：`<aui-modal>`、`<aui-drawer>` 新增 `close-label`（預設「關閉」），供多語系頁面使用。
- **授權**：套件附上 MIT `LICENSE`。

行為修正（多數專案不需要改動，下列情況請檢查）：

- **`<aui-input>` 按 Enter 會送出表單**：單行輸入框現在與原生 `<input>` 相同，按 Enter 會送出所屬表單
  （有送出按鈕時等同點擊它；沒有時僅在表單只有一個單行欄位時送出）。先前按 Enter 沒有反應。
  若專案自行監聽 `keydown` 在 Enter 時送出，會變成送出兩次：移除自己的處理，或在監聽器中 `preventDefault()`。
- **`<aui-button type="submit">` / `"reset"` 的表單動作改在點擊事件分派完畢後執行**：與原生按鈕相同，
  在 `click` 監聽器中 `preventDefault()` 可以取消送出（先前擋不住）。
  影響：呼叫 `button.click()` 之後，`submit` 事件不再同步觸發，而是在下一個 task；
  測試中點擊後請等待一次（例如 `await new Promise((r) => setTimeout(r))`）再檢查結果。
- **`<fieldset disabled>` 會停用其中的 `<aui-button>`**（先前只對 `<aui-input>`、`<aui-segmented>` 有效）。
- **`<aui-icon-button>` 的 `active` 不再被回饋狀態改寫**：複製 / 下載成功時的高亮改由 `status="success"` 呈現，
  `active` 屬性維持使用端設定的值。先前成功時 `active` 會變成 `true`、回饋結束後一律重設為 `false`；
  以 `[active]` 選取成功狀態的樣式請改用 `[status='success']`。
- **`<aui-icon-button>` 下載同源檔案不再導走頁面**：未設定 `download-filename` 時也一律以下載處理。
- **連結只接受安全的協定**：`<aui-card href>`、`<aui-navbar brand-href>` 與 `<aui-footer>` 的 `columns[].links[].href`
  只接受 http(s)、`mailto:`、`tel:` 與相對路徑。其他協定（`javascript:`、`data:` 等）不會輸出 `href`，
  該元素顯示為沒有連結的內容。
- **`<aui-tag>` 移除鈕不再有 `title` 屬性**：滑鼠懸停的提示改放在圖示的 SVG `<title>`，
  避免螢幕閱讀器把名稱念兩次。以 `[title]` 選取移除鈕的樣式或測試請改用 `::part(remove-button)`。
- **`<aui-tooltip>` 停用中設定 `open` 會被撤回**：先前會停在 `open` 為 true 卻沒有顯示的狀態，
  解除停用後也無法再開啟。
- **全域樣式（`styles.css`）不再清除非鍵盤聚焦元素的 `box-shadow`**：先前滑鼠點擊可聚焦的元素後，
  它自己的陰影會消失到失焦為止。若專案依賴這個行為來移除點擊後的陰影，請自行加上樣式。

### `0.3.0-beta` / `0.3.0`

新增功能，沒有不相容的變更（`0.3.0` 與 `0.3.0-beta` 內容相同）：

- **新元件**：`<aui-card>`（含 `.card-grid` 格線）、`<aui-accordion>`、`<aui-dropzone>`、`<aui-favorite-btn>`、
  `<aui-header>`、`<aui-kbd>`。
- **Toast 位置**：可以用 `ToastService.configure({ placement })` 設定六種位置，預設仍為右下角（`bottom-right`）。
  行為改變：手機（寬度 ≤ 480px，或橫放且高度 ≤ 480px）一律顯示在中間上方，不受設定影響。
- **Kbd**：`size="sm"` 略為放大，避免符號貼到邊框。

### `0.2.0-beta` 以前

- 這些版本的 tarball 帶有元件庫開發用的 `prepare: husky` 腳本，安裝時套件管理器可能提示有腳本待核准
  （npm `install-scripts`、pnpm「Ignored build scripts」）。**不需要核准**，消費端用不到；之後的版本已不含此腳本。

---

## 四、`2.0.0` 預定移除清單

`2.0.0` 尚未排定時程。下列項目在 `1.x` 都還能使用，建議在升級到 `2.0.0` 之前先改寫：改寫後的程式在 `1.2.0` 以上就能運作，
升級 `2.0.0` 時不需要再動。編輯器會在標為 `@deprecated` 的屬性與型別上顯示刪除線。

### 1. 移除 `<aui-header>` 與 `@anchor-ui/core/header` 入口

`1.2.0` 起棄用，改用 `<aui-page-header>`（`@anchor-ui/core/page-header`）。一併移除的有 `AuiHeader` 類別、
`hot` / `hot-label` / `favoritable` / `favorite` / `favorite-label` 屬性、`aui-favorite-change` 事件，
以及型別 `HeaderHeadingLevel`、`HeaderFavoriteChangeDetail`。

1. 標籤改為 `<aui-page-header>`，`heading`、`description`、`heading-level` 與所有 slot 的寫法不變。
2. `hot` → 在 `tags` slot 放入 `<aui-tag variant="warning">HOT</aui-tag>`（`hot-label` 的文字改寫在標籤內）。
3. `favoritable` → 在 `suffix` slot 放入 `<aui-favorite-btn size="lg">`；`favorite` 綁在收藏鈕上，
   `favorite-label` 改為收藏鈕的 `label`，`aui-favorite-change` 改為監聽收藏鈕的 `aui-change`（`detail.favorite` 相同）。
4. Page Header 不會註冊其他元件：按需載入的專案請自行載入 `@anchor-ui/core/tag` 與 `@anchor-ui/core/favorite-btn`。
5. 型別 `HeaderHeadingLevel` 改用 `PageHeaderHeadingLevel`；`HeaderFavoriteChangeDetail` 改用 `FavoriteChangeDetail`。

完整的對照範例與注意事項（`aui-change` 會冒泡到 Page Header 之外）見上方 [`1.2.0`](#120) 段落。

### 2. 移除 `<aui-card>` 的 `hot` / `hot-label`

`1.2.0` 起棄用。CSS part `hot-badge` 隨之移除。

1. `hot` → `featured`（琥珀色外框），徽章改放進 `badge` slot：`<aui-tag slot="badge" variant="warning">HOT</aui-tag>`。
2. `hot-label="熱門"` → 把文字寫在徽章內。
3. 以 `aui-card::part(hot-badge)` 調整徽標的樣式，改為直接設定放進 `badge` slot 的元素。
4. Card 不會註冊 `<aui-tag>`：按需載入的專案請自行載入 `@anchor-ui/core/tag`。

### 3. `<aui-output>` 的 `status` 預設值改為 `none`

目前的預設值是 `success`（綠色、打勾圖示，螢幕閱讀器念出「成功：」）。`2.0.0` 改為中性的 `none`（灰底、沒有圖示與狀態前綴）。

- 需要成功樣式的地方，現在就明確寫上 `status="success"`。
- 一般的結果（不是成功或失敗）現在可以先寫 `status="none"`，`2.0.0` 之後這個屬性可以省略。

沒有寫 `status` 的 `<aui-output>` 是唯一在升級 `2.0.0` 後外觀會改變、卻不會有型別或建置錯誤提醒的項目，請以搜尋找出來逐一確認。

### 4. 更早版本已棄用的項目

- **`<aui-tag>` 的 `preserve-case`**（`1.0.0-beta.1` 起沒有作用）：直接刪除這個屬性，顯示結果不變。
- **型別 `CodeFoldRange`**（`1.1.0` 起棄用）：元件沒有任何屬性、方法或事件使用它；專案若有引用，請改為自行宣告 `{ start: number; end: number }`。
