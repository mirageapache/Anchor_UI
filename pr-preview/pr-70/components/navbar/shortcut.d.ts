/**
 * Navbar 搜尋快捷鍵的解析、比對與顯示文字。
 *
 * 格式為以 `+` 連接的修飾鍵與一個按鍵，不分大小寫，例如 `mod+k`、`ctrl+shift+f`、`/`：
 * - `mod`：Apple 平台為 ⌘（Meta），其他平台為 Ctrl
 * - `ctrl`、`meta`、`alt`、`shift`
 * - 按鍵為單一字元（字母、數字或符號，如 `/`）；`+` 本身寫成 `plus`
 * - 符號鍵不比對 Shift 與用來輸入符號的 AltGr / Option（各鍵盤配置輸入符號的方式不同），
 *   因此 `shift+/` 等同 `/`；要用 `?` 時直接寫 `?`
 */
export interface Shortcut {
    ctrl: boolean;
    meta: boolean;
    alt: boolean;
    shift: boolean;
    /** 小寫的按鍵字元 */
    key: string;
}
/** 解析快捷鍵字串；格式不正確時回傳 null（視為沒有快捷鍵） */
export declare function parseShortcut(value: string | null | undefined, apple: boolean): Shortcut | null;
/** 沒有 Ctrl / Meta / Alt 的快捷鍵（如 `/`）會與一般輸入衝突 */
export declare function isPlainShortcut(shortcut: Shortcut): boolean;
/** 鍵盤事件是否符合快捷鍵 */
export declare function matchShortcut(event: KeyboardEvent, shortcut: Shortcut): boolean;
/** `aria-keyshortcuts` 的值，例如 `Meta+K`、`Control+Shift+F`、`/` */
export declare function ariaKeyShortcut(shortcut: Shortcut): string;
/** 非 Apple 平台的修飾鍵名稱 */
export interface ModifierNames {
    ctrl: string;
    meta: string;
    alt: string;
    shift: string;
}
/** 鍵帽文字：Apple 平台以符號連寫（`⌘K`），其他平台以空白分隔（`Ctrl K`） */
export declare function shortcutLabel(shortcut: Shortcut, apple: boolean, names?: ModifierNames): string;
//# sourceMappingURL=shortcut.d.ts.map