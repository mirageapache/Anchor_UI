import { css } from 'lit';
import { srOnlyStyles } from '../../internal/sr-only.js';
import { fontMono } from '../../internal/fonts.js';

export const inputStyles = css`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 輸入框本體（單行 input 與多行 textarea 共用） ─── */
  .control {
    display: block;
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: var(--aui-input-padding-block, 12px) var(--aui-input-padding-inline, 14px);
    font-family: var(--aui-input-font-family, ${fontMono});
    font-size: var(--aui-input-font-size, var(--text-sm, 0.875rem));
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-primary, #0f172a);
    background: var(--color-base, #ffffff);
    /* 邊框是輸入範圍唯一的視覺線索：用對比 3:1 以上的控制項邊框色，不用分隔線的 --color-border */
    border: 1px solid var(--color-control-border, #7c8ca2);
    border-radius: var(--aui-input-radius, var(--radius-md, 8px));
    outline: none;
    overflow-wrap: break-word;
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-base, 150ms ease),
      box-shadow var(--transition-base, 150ms ease),
      color var(--transition-theme, 200ms ease);
  }

  textarea.control {
    /* 至少一行文字 + 上下內距與邊框 */
    min-height: calc(1.5em + 2 * var(--aui-input-padding-block, 12px) + 2px);
    resize: vertical;
  }

  .control::placeholder {
    color: var(--color-text-muted, #64748b);
    opacity: 1;
  }

  /* ─── Focus 雙層光環：品牌色邊框 + 3px 淡色光暈 ─── */
  .control:focus {
    border-color: var(--color-brand-600, #0f4c81);
    box-shadow: 0 0 0 3px var(--color-brand-dim, color-mix(in srgb, #0f4c81 12%, transparent));
  }

  /* ─── 錯誤狀態：明確設定 invalid，或使用者操作後未通過驗證 ─── */
  .control--invalid,
  .control:user-invalid {
    border-color: var(--color-danger, #ef4444);
  }

  .control--invalid:focus,
  .control:user-invalid:focus {
    border-color: var(--color-danger, #ef4444);
    box-shadow: 0 0 0 3px var(--color-danger-dim, color-mix(in srgb, #ef4444 10%, transparent));
  }

  /* ─── 唯讀與停用 ─── */
  .control:read-only:not(:disabled) {
    background: var(--color-surface, #f1f5f9);
  }

  .control:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    resize: none;
  }

  ${srOnlyStyles}

  /* ─── 無障礙動態降級：減少動畫 ─── */
  @media (prefers-reduced-motion: reduce) {
    .control {
      transition: none;
    }
  }

  /*
   * 強制色彩（Windows 高對比）：box-shadow 會被移除、邊框顏色被統一成系統色，
   * 焦點光環因此消失，改以 outline 呈現（WCAG 2.4.7）
   */
  @media (forced-colors: active) {
    .control:focus {
      outline: 2px solid Highlight;
      outline-offset: 1px;
    }
  }
`;
