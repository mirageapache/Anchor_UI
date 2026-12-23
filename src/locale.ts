/**
 * Anchor UI — 內建文字訊息表（在地化）。
 *
 * 元件依 `<html lang>` 選用以 `registerLocale()` 註冊的文字，缺少的鍵值回到預設的繁體中文；
 * 元件屬性（如 `search-label`）設定時優先於訊息表。切換 `lang` 或註冊新的文字時，已渲染的元件隨之更新。
 * 獨立成模組（不註冊任何元件），可由 `@anchor-ui/core/locale` 單獨載入。
 */

import { localeState, normalizeLang, notifyLocaleChange } from './internal/locale.js';
import { zhTW } from './locales/zh-tw.js';

/**
 * 所有內建文字。含 `{name}` 的值是樣板，元件會代入對應的內容（可調整語序，例如 `Copy {label}`）。
 */
export interface AuiLocaleStrings {
  /** 狀態文字：Output 與 Toast 的狀態前綴、Alert 圖示的無障礙文字 */
  status: {
    success: string;
    warning: string;
    error: string;
    info: string;
    loading: string;
    /** 螢幕閱讀器在 Output、Toast 內容之前讀到的狀態前綴，`{status}` 代入狀態文字 */
    prefix: string;
  };
  toast: {
    /** 關閉鈕的名稱 */
    close: string;
    /** 通知區域（landmark）的名稱 */
    region: string;
  };
  alert: {
    confirm: string;
    cancel: string;
    /** 沒有標題與圖示時的無障礙名稱（依模式） */
    alertName: string;
    confirmName: string;
    promptName: string;
  };
  /** Modal 與 Drawer */
  dialog: {
    close: string;
  };
  breadcrumb: {
    label: string;
  };
  codeView: {
    label: string;
    /** 摺疊鈕的名稱，`{start}`、`{end}` 代入行號 */
    foldLabel: string;
  };
  dropzone: {
    heading: string;
    /** 自動產生的格式提示，`{formats}` 代入 `accept` */
    accept: string;
    /** 格式不符時的錯誤訊息，`{name}` 代入檔名 */
    invalidType: string;
    tooMany: string;
    /** 格式清單、檔名清單的分隔符號 */
    listSeparator: string;
    /** 被拒絕的檔案過多時，列出前幾個之後的附註，`{count}` 代入其餘的數量 */
    more: string;
  };
  favoriteButton: {
    label: string;
  };
  field: {
    /** 複製鈕的名稱，`{label}` 代入欄位標題（沒有標題時為空字串） */
    copy: string;
    copied: string;
    /** 清除鈕的提示文字 */
    clear: string;
    /** 清除鈕的名稱，`{label}` 代入欄位標題（沒有標題時為空字串） */
    clearName: string;
  };
  footer: {
    columnsLabel: string;
    linksLabel: string;
    /** 外部連結的名稱，`{label}` 代入連結文字 */
    external: string;
  };
  iconButton: {
    copy: string;
    download: string;
    confirm: string;
    close: string;
    refresh: string;
    external: string;
    more: string;
    copied: string;
    downloaded: string;
    success: string;
    error: string;
    /** 沒有名稱時的後備名稱 */
    fallbackName: string;
  };
  navbar: {
    search: string;
    navLabel: string;
    menu: string;
    /** 雙態主題開關的名稱（開啟代表深色模式） */
    theme: string;
    /** 三態主題按鈕的名稱，`{mode}` 代入目前模式 */
    themeMode: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
    /** 非 Apple 平台的快捷鍵鍵帽中，修飾鍵的名稱（例如德文鍵盤的 `Strg`）；Apple 平台使用 ⌃ ⌥ ⇧ ⌘ 符號 */
    keyCtrl: string;
    keyMeta: string;
    keyAlt: string;
    keyShift: string;
  };
  progress: {
    /** 進度條沒有設定 `label` 時的名稱 */
    label: string;
  };
  segmented: {
    /** 必填卻未選擇時的驗證訊息 */
    required: string;
  };
  tag: {
    remove: string;
  };
}

/** 註冊時可只提供部分鍵值 */
export type AuiLocalePartial = { [G in keyof AuiLocaleStrings]?: Partial<AuiLocaleStrings[G]> };

/** 預設文字（繁體中文）。唯讀：要改變文字請用 registerLocale()，直接修改不會更新已渲染的元件 */
export const DEFAULT_LOCALE_STRINGS: {
  readonly [G in keyof AuiLocaleStrings]: Readonly<AuiLocaleStrings[G]>;
} = zhTW;

/**
 * 註冊某個語言的內建文字。可只提供部分鍵值，缺少的回到預設的繁體中文；同一語言多次註冊時合併，後者優先。
 * `lang` 比對 `<html lang>`：完全相符優先，其次為主要語言（例如註冊 `en` 也適用於 `en-US`）。
 */
export function registerLocale(lang: string, strings: AuiLocalePartial): void {
  const key = normalizeLang(lang);
  if (!key) return;
  // 沒有原型的物件：來自 JSON 的 `__proto__` 群組名稱成為一般的鍵，不會改掉訊息表的原型
  const table: AuiLocalePartial = Object.assign(Object.create(null), localeState.tables[key]);
  for (const group of Object.keys(strings) as (keyof AuiLocaleStrings)[]) {
    const values = strings[group];
    if (!values) continue;
    // 值為 undefined 的鍵視同未提供（例如來自設定檔的選填值），不覆蓋預設值
    const defined = Object.fromEntries(
      Object.entries(values).filter(([, value]) => value !== undefined),
    );
    table[group] = { ...table[group], ...defined } as never;
  }
  localeState.tables[key] = table;
  localeState.version++;
  notifyLocaleChange();
}
