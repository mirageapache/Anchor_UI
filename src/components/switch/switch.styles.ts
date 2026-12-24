import { css } from 'lit';

export const switchStyles = css`
  /* ─── 軌道：關閉為中性灰、開啟為品牌色（兩者與頁面背景的對比皆達 3:1，狀態另由白色滑塊的位置表示） ─── */
  .track {
    display: inline-flex;
    align-items: center;
    width: 40px;
    height: 24px;
    padding: 3px;
    /*
     * 關閉時的軌道：白色滑塊須與它達 3:1（WCAG 1.4.11）。--color-neutral 在深色主題是較亮的 Slate-400（2.56:1），
     * 改用兩個主題都夠深的 --color-text-muted（淺色同為 #64748b，深色 #8494ab：滑塊 3.09:1、對底色 4.74:1）
     */
    background: var(--color-text-muted, #64748b);
    border: 1px solid transparent;
    border-radius: var(--radius-pill, 9999px);
  }

  .thumb {
    width: 16px;
    height: 16px;
    background: var(--color-on-solid, #ffffff);
    border-radius: 50%;
    transition: transform var(--transition-base, 150ms ease);
  }

  .base--checked .track {
    background: var(--color-brand-600, #0f4c81);
  }

  .base--checked .thumb {
    transform: translateX(16px);
  }

  :host(:dir(rtl)) .base--checked .thumb {
    transform: translateX(-16px);
  }

  .base--invalid .track {
    border-color: var(--color-danger, #ef4444);
    box-shadow: 0 0 0 1px var(--color-danger, #ef4444);
  }

  @media (prefers-reduced-motion: reduce) {
    .thumb {
      transition: none;
    }
  }

  /* 強制色彩模式：背景色會被移除，改以邊框與系統色區分開關狀態 */
  @media (forced-colors: active) {
    .track {
      background: Canvas;
      border-color: CanvasText;
    }

    .thumb {
      background: CanvasText;
    }

    .base--checked .track {
      background: Highlight;
      border-color: Highlight;
    }

    .base--checked .thumb {
      background: HighlightText;
    }

    .base--disabled .track {
      border-color: GrayText;
    }

    .base--disabled .thumb {
      background: GrayText;
    }
  }
`;
