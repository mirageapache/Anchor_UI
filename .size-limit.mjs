// TASK-202: Bundle 體積門禁。逐一量測各元件入口「消費端實際要付出」的體積。
//
// - 以 gzip 計算（size-limit v14 預設為 brotli，須明確指定），不含消費端自備的 lit。
// - @floating-ui/dom 雖為 external，但會隨套件相依安裝並由消費端打包，故計入使用它的元件。
// - 預算 = 基準 × (1 + 10%)：允許合理成長、擋下異常膨脹。
//
// 更新基準：刻意的體積變化（例如新增功能）請在 PR 中說明理由，
// 並以 `pnpm size --json` 的實測值更新下方 BASELINES。新元件首次合併時須補上基準。
import { listComponents } from './scripts/components.mjs';

/** 各入口的體積基準（bytes，gzip；TASK-202 建立於 2026-10-09） */
const BASELINES = {
  index: 79757, // Spinner、Progress（原 77989）；按鈕、輸入框、下拉選單的尺寸變數（原 77624）；Tabs（原 73628）；Select 與 Segmented 的宣告式選項（原 71153）；Switch、Checkbox 與 1.2.0 之後的字型清單、Input 數字型別（實測；原 65270）；Phase 6 Page Header（實測；61866 為 Phase 5 結束時，其間 1.1.0 的修正一併計入）；Phase 5 Popover、Menu、Breadcrumb（Menu 後為 61213；Popover 後為 59752；之前為 56004：Phase 4 Drawer、Navbar、Footer、Code View；Footer 後為 53238；Navbar 後為 51400；Drawer 後為 47682；Phase 3 的 6 款元件與 Toast 位置設定後為 45950；Phase 2 結束時 35507，Phase 1 為 20838）
  button: 4148, // 尺寸變數 --aui-button-*（先前累積到 +10% 上限邊緣；原 3634）；作為 Popover 等彈出式元件的觸發元素（內部按鈕的 aria-expanded 等，實測 3462 → 3634；原基準 3189）
  'icon-button': 16933, // 含相依的 Tooltip 與 @floating-ui/dom；作為彈出式元件的觸發元素（原 16704）
  tag: 4121, // TASK-604 訊息表與 LocaleController（原 3390）
  tooltip: 10807, // 含 @floating-ui/dom（約 6 KB）
  input: 4561, // 尺寸變數 --aui-input-*（原 4538）；type="number"（min / max / step / valueAsNumber）、inputmode、--aui-input-font-family 與含中日韓字型的字型清單（原 4087）；驗證被擋下後的錯誤狀態、密碼不保存狀態（先前累積到 +10% 上限邊緣；原 3622）
  field: 19600, // 含相依的 Icon Button、Tooltip 與 @floating-ui/dom；TASK-604 訊息表與 LocaleController（原 18058）
  output: 3547, // 字型清單加入中日韓字型與各平台等寬字型（internal/fonts，先前累積到 +10% 上限邊緣）（原 3173）；TASK-604 訊息表與 LocaleController（原 2501）
  segmented: 5292, // 宣告式選項：讀取 <option> 子元素並觀察其變動（原 4689）；強制色彩樣式與修飾鍵判斷（先前累積到 +10% 上限邊緣；原 3722）；TASK-604 訊息表與 LocaleController（原 4097）
  modal: 5802, // 範本與樣式改由 internal/modal-dialog 產生（單一入口 +228，全量入口因共用而 -527；原 5021）；TASK-604 訊息表與 LocaleController（原 5276）
  alert: 14054, // 含相依的 Modal、Button 與 Input（Modal 範本共用後 +309；Input 的 Enter 送出、Button 的表單動作與 fieldset 停用後 +1124；原 11141）；TASK-604 訊息表與 LocaleController（原 12574）
  toast: 7111, // 新增 placement（六種位置與對應的堆疊、動畫方向；原 5750）；TASK-604 訊息表與 LocaleController（原 6437）
  card: 4037, // TASK-602 featured、badge slot、stretched link（實測；TASK-301 時為 3384）
  accordion: 2665, // TASK-302
  dropzone: 5305, // TASK-303；TASK-604 訊息表與 LocaleController（原 4616）
  'favorite-btn': 13662, // 提示改用內建的 Tooltip，含相依的 Tooltip 與 @floating-ui/dom（原 2423）；TASK-604 訊息表與 LocaleController（原 12693）
  header: 18043, // 已棄用；Page Header 的子類別，含相依的 Page Header、Favorite Btn（連同 Tooltip 與 @floating-ui/dom）與 Tag（原 17034）
  kbd: 1645, // 字型清單加入中日韓字型與各平台等寬字型（internal/fonts，先前累積到 +10% 上限邊緣）（原 1494）；TASK-306
  drawer: 5948, // TASK-402（與 Modal 共用 internal/modal-dialog 的範本與樣式；原 5150）；TASK-604 訊息表與 LocaleController（原 5376）
  navbar: 8258, // TASK-603 slot、快捷鍵設定、三態主題（實測；TASK-403 時為 6096，含相依的 Kbd）；TASK-604 訊息表與 LocaleController（原 7688）
  footer: 4310, // TASK-404；TASK-604 訊息表與 LocaleController（原 3575）
  'code-view': 5084, // 複製時以原始文字為準（含摺疊中的行）、fold-label（原 3934）；TASK-604 訊息表與 LocaleController（原 4541）
  popover: 9951, // TASK-505（含 @floating-ui/dom）
  menu: 11532, // TASK-506（含相依的 Popover 與 @floating-ui/dom）
  breadcrumb: 2308, // TASK-507；TASK-604 訊息表與 LocaleController（原 1669）
  'page-header': 2693, // TASK-601（不依賴其他元件）
  switch: 4477, // 驗證改由共用的 NativeValidityController 處理（實測；原 4107）；表單開關（含共用的 internal/checkable 與 form-control）
  checkbox: 4677, // 驗證改由共用的 NativeValidityController 處理（實測；原 4249）；核取方塊（含共用的 internal/checkable 與 form-control）
  select: 5397, // 尺寸變數 --aui-select-*（原 4944）；下拉選單（原生 <select> 加自訂面板樣式；含共用的 form-control）
  spinner: 1974, // 載入指示（共用 internal/spinner 的圖形）
  progress: 2642, // 進度條（原生 <progress>）
  tabs: 5105, // 分頁（不依賴其他元件；含屬性還原與分頁列捲動）
};

/** 不需打包工具的單一檔案（含 lit 與 @floating-ui/dom），全量入口成長時一併更新 */
const BUNDLE_BASELINE = 87998;

const TOLERANCE = 0.1;

const components = listComponents(import.meta.dirname);

const missing = components.filter((name) => !(name in BASELINES));
if (missing.length) {
  throw new Error(
    `.size-limit.mjs：元件 ${missing.join(', ')} 尚未設定體積基準，請以 pnpm size --json 的實測值補上 BASELINES`,
  );
}

/** 產生一筆 size-limit 檢查設定 */
const sizeEntry = (name, path, baseline) => ({
  name,
  path,
  gzip: true,
  ignore: ['lit'],
  limit: `${Math.ceil(baseline * (1 + TOLERANCE))} B`,
});

export default [
  sizeEntry('@anchor-ui/core（全量入口）', 'dist/index.js', BASELINES.index),
  ...components.map((name) =>
    sizeEntry(`@anchor-ui/core/${name}`, `dist/components/${name}/index.js`, BASELINES[name]),
  ),
  // 已自行打包並壓縮的檔案：量測檔案本身（lit 也在裡面，不排除）
  {
    name: '@anchor-ui/core/bundle.js（單一檔案，含 lit）',
    path: 'dist/anchor-ui.bundle.js',
    gzip: true,
    limit: `${Math.ceil(BUNDLE_BASELINE * (1 + TOLERANCE))} B`,
  },
];
