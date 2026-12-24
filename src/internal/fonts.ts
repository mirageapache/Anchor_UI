import { css } from 'lit';

/**
 * 字型清單（元件樣式共用）：`var(--font-ui, …)` 形式，退回值與 `src/tokens/_typography.scss` 相同，
 * 在沒有載入 tokens.css 的頁面上元件仍使用同一組字型。`src/internal/fonts.test.ts` 比對兩者，改動時須一併修改。
 *
 * 排列原則：
 * - 拉丁字型在前、中日韓字型（`--font-cjk`）居中、`system-ui` 等會自行處理中日韓字元的系統字型在後；
 *   `system-ui` 若排在 `--font-cjk` 之前，中文會交給系統依語系挑選（可能是簡體或日文字形），`--font-cjk` 就不會被用到。
 * - 等寬字型在 `--font-cjk` 之前列出各平台的等寬字型，否則未載入 JetBrains Mono 時英數字會落到非等寬的中文字型。
 */
export const fontCjk = css`var(--font-cjk, 'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei')`;

export const fontUi = css`var(--font-ui, 'Inter', 'Segoe UI', Roboto, ${fontCjk}, system-ui, -apple-system, sans-serif)`;

export const fontMono = css`var(--font-mono, 'JetBrains Mono', ui-monospace, 'SF Mono', 'Menlo', 'Cascadia Mono', Consolas, 'Liberation Mono', ${fontCjk}, monospace)`;
