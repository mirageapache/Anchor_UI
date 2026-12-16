/**
 * Anchor UI — 主題切換（深淺模式）。
 * 透過 <html data-theme="dark"> 驅動 CSS Custom Properties。
 * 獨立成模組（不載入全域樣式），讓測試工具與其他模組可直接使用，不必重寫相同邏輯。
 */

import { sharedState } from './internal/shared-state.js';

export type Theme = 'light' | 'dark';

/** 主題偏好：`system` 代表跟隨作業系統的 `prefers-color-scheme`，實際套用的仍是 `light` 或 `dark` */
export type ThemePreference = Theme | 'system';

/** 跟隨系統時加在 `<html>` 上的屬性（實際套用的主題仍寫在 `data-theme`），讓其他副本與元件得知目前是跟隨系統 */
const PREFERENCE_ATTRIBUTE = 'data-theme-preference';

export interface SetThemeOptions {
  /**
   * 是否短暫套用 .theme-transitioning class，讓所有可視屬性平滑過渡（預設 true）。
   * 頁面初次載入或截圖測試等需要立即生效時可設為 false。
   * 只作用於這一次切換：跟隨系統時，之後因系統設定改變而切換一律平滑過渡。
   */
  transition?: boolean;
}

/**
 * 移除 .theme-transitioning 的計時器：連續切換時以最後一次為準。
 * class 加在整頁共用的 <html> 上，因此計時器也存放在整頁共用的狀態：頁面上有多份元件庫時，
 * 一份的計時器不會在另一份的轉場進行到一半時把 class 移除
 */
const transitionState = sharedState<{
  timer?: ReturnType<typeof setTimeout>;
  /** 跟隨系統時監聽的 media query 與監聽器（整頁只能有一份，否則多份副本會各自改寫 data-theme） */
  media?: MediaQueryList;
  listener?: (event: MediaQueryListEvent) => void;
  /** 跟隨系統時最後套用的主題：data-theme 被改成別的值（舊版副本或直接設定屬性）代表已改為固定主題 */
  applied?: Theme;
}>('theme@1', () => ({}));

/** 停止跟隨系統 */
function stopFollowingSystem(): void {
  if (transitionState.media && transitionState.listener) {
    transitionState.media.removeEventListener('change', transitionState.listener);
  }
  transitionState.media = undefined;
  transitionState.listener = undefined;
}

/** 把實際套用的主題寫入 `<html data-theme>` */
function applyTheme(html: HTMLElement, theme: Theme, transition: boolean): void {
  // 短暫套用 .theme-transitioning 讓所有可視屬性平滑切換
  if (transition) html.classList.add('theme-transitioning');
  if (theme === 'dark') {
    html.setAttribute('data-theme', 'dark');
  } else {
    html.removeAttribute('data-theme');
  }
  // 250ms 後移除過渡 class，避免影響後續一般互動動畫。
  // 先取消前一次的計時器：否則快速連續切換時，較早的計時器會在後一次轉場進行到一半時移除 class，畫面瞬間跳變
  if (transition) {
    clearTimeout(transitionState.timer);
    transitionState.timer = setTimeout(() => html.classList.remove('theme-transitioning'), 250);
  }
}

/**
 * 設定目前頁面之視覺主題 ('light' | 'dark' | 'system')
 * 透過於 document.documentElement 上設置 data-theme 屬性驅動 CSS Custom Properties。
 * 預設於切換前後短暫套用 .theme-transitioning class，確保所有元素平滑過渡（H-03）。
 *
 * `system` 依作業系統的 `prefers-color-scheme` 套用 `light` 或 `dark`，系統設定改變時隨之切換，
 * 直到再次以 `light` / `dark` 呼叫為止；期間 `<html>` 帶有 `data-theme-preference="system"`。
 */
export function setTheme(theme: ThemePreference, options: SetThemeOptions = {}): void {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  const transition = options.transition ?? true;
  stopFollowingSystem();
  if (theme !== 'system') {
    html.removeAttribute(PREFERENCE_ATTRIBUTE);
    applyTheme(html, theme === 'dark' ? 'dark' : 'light', transition);
    return;
  }
  html.setAttribute(PREFERENCE_ATTRIBUTE, 'system');
  const media =
    typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : undefined;
  if (media) {
    const listener = (event: MediaQueryListEvent) => {
      // 其他地方已改為固定主題時不再跟隨：新版副本會移除 data-theme-preference；
      // 舊版副本的 setTheme() 或直接設定 data-theme 不知道這個屬性，只會讓 data-theme 與最後套用的主題不同
      if (
        html.getAttribute(PREFERENCE_ATTRIBUTE) !== 'system' ||
        getTheme() !== transitionState.applied
      ) {
        html.removeAttribute(PREFERENCE_ATTRIBUTE);
        return stopFollowingSystem();
      }
      const next = event.matches ? 'dark' : 'light';
      transitionState.applied = next;
      applyTheme(html, next, true);
    };
    media.addEventListener('change', listener);
    transitionState.media = media;
    transitionState.listener = listener;
  }
  const initial = media?.matches ? 'dark' : 'light';
  transitionState.applied = initial;
  applyTheme(html, initial, transition);
}

/**
 * 取得目前頁面所處之主題狀態（跟隨系統時為實際套用的 `light` 或 `dark`，偏好設定見 `getThemePreference()`）。
 * 只看 `<html>` 的 `data-theme`：在頁面的某個區塊上另外設定 `data-theme="dark"` 雖然會套用深色的 token，
 * 但不是受支援的用法，`getTheme()` / `setTheme()` 與跟隨主題的元件（如 Navbar 的主題切換）都不會反映它
 */
export function getTheme(): Theme {
  if (typeof document !== 'undefined') {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }
  return 'light';
}

/**
 * 取得主題偏好：跟隨系統時為 `system`，否則同 `getTheme()`
 */
export function getThemePreference(): ThemePreference {
  if (
    typeof document !== 'undefined' &&
    document.documentElement.getAttribute(PREFERENCE_ATTRIBUTE) === 'system'
  ) {
    return 'system';
  }
  return getTheme();
}

/**
 * 切換深淺主題狀態（跟隨系統時，改為與目前套用的主題相反的固定主題）
 */
export function toggleTheme(): Theme {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  setTheme(next);
  return next;
}
