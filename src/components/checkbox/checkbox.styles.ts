import { css } from 'lit';

export const checkboxStyles = css`
  /* 方塊寬 18px：隱形的原生 input 左右各多出 3px，點擊目標為 24×24（WCAG 2.5.8） */
  .control {
    inset: 0 -3px;
    width: calc(100% + 6px);
  }

  /* ─── 方塊：未勾選為中性灰邊框（與頁面背景的對比達 3:1），勾選或部分選取為品牌色實心加白色勾號 ─── */
  .mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    color: var(--color-on-solid, #ffffff);
    background: var(--color-base, #ffffff);
    border: 1.5px solid var(--color-neutral, #64748b);
    border-radius: 4px;
  }

  .mark svg {
    width: 12px;
    height: 12px;
    visibility: hidden;
  }

  .base--checked .mark,
  .base--mixed .mark {
    background: var(--color-brand-600, #0f4c81);
    border-color: var(--color-brand-600, #0f4c81);
  }

  .base--checked .mark svg,
  .base--mixed .mark svg {
    visibility: visible;
  }

  .base--invalid .mark {
    border-color: var(--color-danger, #ef4444);
    box-shadow: 0 0 0 1px var(--color-danger, #ef4444);
  }

  /* 強制色彩模式：背景色會被移除，改以系統色呈現勾選狀態 */
  @media (forced-colors: active) {
    .mark {
      color: HighlightText;
      background: Canvas;
      border-color: CanvasText;
    }

    .base--checked .mark,
    .base--mixed .mark {
      background: Highlight;
      border-color: Highlight;
    }

    .base--disabled .mark {
      border-color: GrayText;
    }
  }
`;
