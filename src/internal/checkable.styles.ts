import { css } from 'lit';
import { fontUi } from './fonts.js';

/** `CheckableElement` 子類別共用的樣式：外層 label、隱形的原生 input、文字與停用／焦點狀態 */
export const checkableStyles = css`
  :host {
    /* inline-flex：inline-block 會多出一行以繼承的行高計算的行框，高度隨外層字級改變 */
    display: inline-flex;
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none !important;
  }

  .base {
    display: inline-flex;
    align-items: flex-start;
    gap: var(--space-sm, 8px);
    /* 點擊目標高度至少 24px（WCAG 2.5.8），文字換行時指示圖形對齊第一行 */
    min-height: 24px;
    font-family: ${fontUi};
    font-size: var(--text-sm, 0.875rem);
    line-height: 24px;
    color: var(--color-text-primary, #0f172a);
    cursor: pointer;
    transition: color var(--transition-theme, 200ms ease);
  }

  .base--disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* 指示圖形的外框：原生 input 透明地蓋在圖形上，點擊、焦點與驗證提示的位置都落在圖形上 */
  .box {
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    height: 24px;
  }

  .control {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: inherit;
  }

  .indicator {
    box-sizing: border-box;
    transition:
      background-color var(--transition-base, 150ms ease),
      border-color var(--transition-base, 150ms ease);
  }

  .control:focus-visible + .indicator {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  .label {
    min-width: 0;
    overflow-wrap: break-word;
  }

  .label[hidden] {
    display: none;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .base,
    .indicator {
      transition: none;
    }
  }

  @media (forced-colors: active) {
    .control:focus-visible + .indicator {
      outline-color: CanvasText;
    }

    .base--disabled {
      opacity: 1;
      color: GrayText;
    }
  }
`;
