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
export function parseShortcut(value: string | null | undefined, apple: boolean): Shortcut | null {
  const parts = (value ?? '')
    .toLowerCase()
    .split('+')
    .map((part) => part.trim());
  const last = parts.pop() ?? '';
  const key = last === 'plus' ? '+' : last;
  // 按鍵限單一字元（以碼位計算，避免把代理對拆開）
  if ([...key].length !== 1) return null;
  const shortcut: Shortcut = { ctrl: false, meta: false, alt: false, shift: false, key };
  for (const modifier of parts) {
    if (modifier === 'mod') shortcut[apple ? 'meta' : 'ctrl'] = true;
    else if (
      modifier === 'ctrl' ||
      modifier === 'meta' ||
      modifier === 'alt' ||
      modifier === 'shift'
    )
      shortcut[modifier] = true;
    else return null;
  }
  return shortcut;
}

/** 字母與數字以外的符號：輸入時往往需要 Shift（如 `?`），比對時不檢查 Shift */
function isSymbol(key: string): boolean {
  return !/^[a-z0-9]$/.test(key);
}

/** 沒有 Ctrl / Meta / Alt 的快捷鍵（如 `/`）會與一般輸入衝突 */
export function isPlainShortcut(shortcut: Shortcut): boolean {
  return !shortcut.ctrl && !shortcut.meta && !shortcut.alt;
}

/** 鍵盤事件是否符合快捷鍵 */
export function matchShortcut(event: KeyboardEvent, shortcut: Shortcut): boolean {
  // 輸入法處理中的按鍵（key 為 Process）不是快捷鍵
  if (event.key === 'Process' || event.keyCode === 229) return false;
  const key = event.key?.toLowerCase() ?? '';
  // Windows 的 AltGr 會同時帶 ctrlKey 與 altKey：那是在輸入字元（如波蘭文 ą），不是 Ctrl+Alt 組合鍵
  const altGraph = event.getModifierState?.('AltGraph') ?? false;
  if (isSymbol(shortcut.key)) {
    // 符號：以 key 比對，忽略用來輸入符號的 Shift、AltGr 與 Option（macOS 以 Option 輸入 @ 等符號）
    if (key !== shortcut.key) return false;
    const typedWithAlt = !shortcut.alt && (altGraph || event.altKey);
    const ctrl = altGraph && !shortcut.ctrl ? false : event.ctrlKey;
    const alt = typedWithAlt ? false : event.altKey;
    return ctrl === shortcut.ctrl && event.metaKey === shortcut.meta && alt === shortcut.alt;
  }
  if (altGraph) return false;
  if (event.ctrlKey !== shortcut.ctrl || event.metaKey !== shortcut.meta) return false;
  if (event.altKey !== shortcut.alt || event.shiftKey !== shortcut.shift) return false;
  if (key === shortcut.key) return true;
  // 以 key 判斷（Dvorak 等配置下字母不在相同的實體鍵位）；非拉丁字母的鍵盤配置（注音、西里爾字母等）
  // 或 macOS 的 Option 組合鍵讓 key 不是英文字母時，才退回以實體鍵位判斷
  if (/^[a-z]$/.test(shortcut.key)) {
    return !/^[a-z]$/.test(key) && event.code === `Key${shortcut.key.toUpperCase()}`;
  }
  if (/^[0-9]$/.test(shortcut.key)) return event.code === `Digit${shortcut.key}`;
  return false;
}

/** `aria-keyshortcuts` 的值，例如 `Meta+K`、`Control+Shift+F`、`/` */
export function ariaKeyShortcut(shortcut: Shortcut): string {
  const parts: string[] = [];
  if (shortcut.ctrl) parts.push('Control');
  if (shortcut.meta) parts.push('Meta');
  if (shortcut.alt) parts.push('Alt');
  if (shortcut.shift && !isSymbol(shortcut.key)) parts.push('Shift');
  // ARIA 規定 + 本身寫成 Plus，避免與分隔符號混淆
  parts.push(shortcut.key === '+' ? 'Plus' : shortcut.key.toUpperCase());
  return parts.join('+');
}

/** 非 Apple 平台的修飾鍵名稱 */
export interface ModifierNames {
  ctrl: string;
  meta: string;
  alt: string;
  shift: string;
}

const MODIFIER_NAMES: ModifierNames = { ctrl: 'Ctrl', meta: 'Win', alt: 'Alt', shift: 'Shift' };

/** 鍵帽文字：Apple 平台以符號連寫（`⌘K`），其他平台以空白分隔（`Ctrl K`） */
export function shortcutLabel(
  shortcut: Shortcut,
  apple: boolean,
  names: ModifierNames = MODIFIER_NAMES,
): string {
  const showShift = shortcut.shift && !isSymbol(shortcut.key);
  const key = shortcut.key.toUpperCase();
  if (apple) {
    return [
      shortcut.ctrl ? '⌃' : '',
      shortcut.alt ? '⌥' : '',
      showShift ? '⇧' : '',
      shortcut.meta ? '⌘' : '',
      key,
    ].join('');
  }
  const parts: string[] = [];
  if (shortcut.ctrl) parts.push(names.ctrl);
  if (shortcut.meta) parts.push(names.meta);
  if (shortcut.alt) parts.push(names.alt);
  if (showShift) parts.push(names.shift);
  parts.push(key);
  return parts.join(' ');
}
