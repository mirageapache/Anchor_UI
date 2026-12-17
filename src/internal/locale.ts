/**
 * 內建文字訊息表的內部實作：整頁共用的註冊狀態、依 `<html lang>` 解析文字、變更通知。
 * 公開的型別、預設值與 `registerLocale()` 在 src/locale.ts。
 */

import type { ReactiveController, ReactiveControllerHost } from 'lit';
import type { AuiLocalePartial, AuiLocaleStrings } from '../locale.js';
import { sharedState } from './shared-state.js';

/**
 * 整頁共用的狀態（頁面上有多份元件庫時，一份註冊的文字另一份也看得到）：
 * 已註冊的訊息表、訂閱變更的回呼，以及觀察 `<html lang>` 的 MutationObserver（整頁只需要一個）
 */
export const localeState = sharedState<{
  tables: Record<string, AuiLocalePartial>;
  /** 每次註冊遞增：各副本的快取以此判斷是否過期 */
  version: number;
  listeners: Set<() => void>;
  observer?: MutationObserver;
}>('locale@1', () => ({
  // 沒有原型的物件：語言標籤來自使用端與 <html lang>，`__proto__`、`constructor` 等名稱不會查到或改到 Object.prototype
  tables: Object.create(null) as Record<string, AuiLocalePartial>,
  version: 0,
  listeners: new Set(),
}));

/** 語言標籤以小寫比對（BCP 47 不分大小寫），底線視同連字號 */
export function normalizeLang(lang: string): string {
  return lang.trim().toLowerCase().replaceAll('_', '-');
}

/** 通知所有訂閱者（註冊新文字或 `<html lang>` 變更時） */
export function notifyLocaleChange(): void {
  for (const listener of [...localeState.listeners]) listener();
}

/** 目前頁面的語言（`<html lang>`）；伺服器端為空字串 */
function pageLang(): string {
  return typeof document === 'undefined' ? '' : normalizeLang(document.documentElement.lang);
}

/** 目前的語言與註冊版本，任一改變時文字可能不同 */
function localeKey(): string {
  return `${pageLang()}|${localeState.version}`;
}

let cache: { lang: string; version: number; groups: Map<string, unknown> } | undefined;

/**
 * 依 `<html lang>` 取得某個群組的文字（預設值 ← 主要語言 ← 完全相符的語言）。
 * 預設值由元件傳入（只引用自己用到的群組），個別入口不必帶著整份訊息表
 */
export function localeStrings<G extends keyof AuiLocaleStrings>(
  group: G,
  defaults: AuiLocaleStrings[G],
): AuiLocaleStrings[G] {
  const lang = pageLang();
  if (!cache || cache.lang !== lang || cache.version !== localeState.version) {
    cache = { lang, version: localeState.version, groups: new Map() };
  }
  const cached = cache.groups.get(group) as AuiLocaleStrings[G] | undefined;
  if (cached) return cached;
  const primary = lang.split('-')[0];
  const strings = {
    ...defaults,
    ...(primary !== lang ? localeState.tables[primary]?.[group] : undefined),
    ...localeState.tables[lang]?.[group],
  } as AuiLocaleStrings[G];
  cache.groups.set(group, strings);
  return strings;
}

/** 以 `values` 代入樣板中的 `{name}`；不認得的名稱原樣保留 */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : match,
  );
}

/**
 * 螢幕閱讀器在狀態內容之前讀到的前綴（Output、Toast、Alert 共用），例如「成功：」。
 * 訊息表的 `status.prefix` 不含 `{status}` 時視為接在狀態文字之後（如 `: `），狀態文字不會消失
 */
export function statusPrefix(
  strings: AuiLocaleStrings['status'],
  status: Exclude<keyof AuiLocaleStrings['status'], 'prefix'>,
): string {
  return formatMessage(legacyTemplate(strings.prefix, 'status', 'suffix'), {
    status: strings[status],
  });
}

/** 開始觀察 `<html lang>`（整頁一個 observer） */
function observeLang(): void {
  if (
    localeState.observer ||
    typeof MutationObserver === 'undefined' ||
    typeof document === 'undefined'
  )
    return;
  localeState.observer = new MutationObserver(notifyLocaleChange);
  localeState.observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang'],
  });
}

/**
 * 訂閱文字變更（Lit 元件以外使用，例如 Toast 的 viewport），回傳取消訂閱的函式
 */
export function subscribeLocale(listener: () => void): () => void {
  localeState.listeners.add(listener);
  observeLang();
  return () => localeState.listeners.delete(listener);
}

/**
 * 在 `<html lang>` 變更或註冊新文字時要求 host 重新渲染。
 * 元件在 render() 中以 `localeStrings()` 取得文字。
 */
export class LocaleController implements ReactiveController {
  private readonly listener = () => this.host.requestUpdate();

  constructor(private readonly host: ReactiveControllerHost) {
    host.addController(this);
  }

  private unsubscribe?: () => void;

  /** 脫離頁面時的語言與註冊版本：重新連接時只有變了才需要重新渲染 */
  private seen?: string;

  hostConnected(): void {
    this.unsubscribe = subscribeLocale(this.listener);
    // 脫離頁面期間的變更不會通知：重新連接時若語言或註冊的文字已改變，補一次渲染
    if (this.seen !== undefined && this.seen !== localeKey()) this.host.requestUpdate();
  }

  hostDisconnected(): void {
    this.unsubscribe?.();
    this.seen = localeKey();
  }
}

/**
 * 相容舊版的文字屬性：值含 `{name}` 時當作樣板；否則沿用舊版把屬性值接在內容之前（`prefix`）
 * 或之後（`suffix`）的寫法，讓既有的設定（如 `copy-label="Copy"`）結果不變。
 * 訊息表的值也經過這裡，忘了寫 `{name}` 時內容不會消失
 */
export function legacyTemplate(
  value: string,
  name: string,
  position: 'prefix' | 'suffix',
  joiner = '',
): string {
  if (value.includes(`{${name}}`)) return value;
  return position === 'prefix' ? `${value}${joiner}{${name}}` : `{${name}}${joiner}${value}`;
}

/**
 * 只取以 registerLocale() 為目前語言註冊的文字（不含預設值），沒有註冊時回傳 undefined。
 * 供有其他後備來源的文字使用（例如 Segmented 的驗證訊息先用瀏覽器的原生訊息）
 */
export function getRegisteredString<G extends keyof AuiLocaleStrings>(
  group: G,
  key: keyof AuiLocaleStrings[G],
): string | undefined {
  const lang = pageLang();
  const primary = lang.split('-')[0];
  for (const table of [localeState.tables[lang], localeState.tables[primary]]) {
    const value = (table?.[group] as Record<string, string> | undefined)?.[key as string];
    if (value !== undefined) return value;
  }
  return undefined;
}
