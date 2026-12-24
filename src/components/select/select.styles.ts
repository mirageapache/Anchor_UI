import { css } from 'lit';
import { srOnlyStyles } from '../../internal/sr-only.js';
import { fontUi } from '../../internal/fonts.js';

export const selectStyles = css`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  .base {
    position: relative;
  }

  /* ─── 選單本體：外觀與 <aui-input> 一致（邊框、圓角、內距、焦點光環） ─── */
  .control {
    display: block;
    box-sizing: border-box;
    width: 100%;
    /* 還沒有選項（稍後才載入）時沒有文字可以撐出高度：維持一行文字的高度，選項到了不會把下方內容推開 */
    min-height: calc(
      var(--aui-select-font-size, var(--text-sm, 0.875rem)) * var(--leading-normal, 1.5) +
        var(--aui-select-padding-block, 12px) * 2 + 2px
    );
    margin: 0;
    /* 右側留給箭頭圖示 */
    padding-block: var(--aui-select-padding-block, 12px);
    padding-inline: var(--aui-select-padding-inline, 14px)
      calc(var(--aui-select-padding-inline, 14px) + 26px);
    font-family: var(--aui-select-font-family, ${fontUi});
    font-size: var(--aui-select-font-size, var(--text-sm, 0.875rem));
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-primary, #0f172a);
    text-overflow: ellipsis;
    /* 選取的文字維持單行：過長時在內距的內緣截斷（不蓋到箭頭），高度不變 */
    white-space: nowrap;
    overflow: clip;
    overflow-clip-margin: content-box;
    appearance: none;
    cursor: pointer;
    background: var(--color-base, #ffffff);
    border: 1px solid var(--color-control-border, #7c8ca2);
    border-radius: var(--aui-select-radius, var(--radius-md, 8px));
    outline: none;
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-base, 150ms ease),
      box-shadow var(--transition-base, 150ms ease),
      color var(--transition-theme, 200ms ease);
  }

  .control--placeholder {
    color: var(--color-text-muted, #64748b);
  }

  /* ─── Focus 雙層光環：品牌色邊框 + 3px 淡色光暈 ─── */
  /* :is() 會略過不認得的選擇器：不支援 :open 的瀏覽器仍保有焦點光環 */
  .control:is(:focus-visible, :open) {
    border-color: var(--color-brand-600, #0f4c81);
    box-shadow: 0 0 0 3px var(--color-brand-dim, color-mix(in srgb, #0f4c81 12%, transparent));
  }

  /* ─── 錯誤狀態 ─── */
  .control--invalid {
    border-color: var(--color-danger, #ef4444);
  }

  .control--invalid:is(:focus-visible, :open) {
    border-color: var(--color-danger, #ef4444);
    box-shadow: 0 0 0 3px var(--color-danger-dim, color-mix(in srgb, #ef4444 10%, transparent));
  }

  .control:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* ─── 箭頭圖示：畫在控制項上方、不攔截點擊 ─── */
  .icon {
    position: absolute;
    inset-block-start: 50%;
    inset-inline-end: var(--aui-select-padding-inline, 14px);
    color: var(--color-text-muted, #64748b);
    pointer-events: none;
    translate: 0 -50%;
    transition: rotate var(--transition-base, 150ms ease);
  }

  .control:is(:open) + .icon {
    rotate: 180deg;
  }

  .control:disabled + .icon {
    opacity: 0.5;
  }

  /* 原生下拉選單（不支援 base-select 的瀏覽器）裡的選項：至少跟著主題的底色與文字色 */
  option,
  optgroup {
    color: var(--color-text-primary, #0f172a);
    background: var(--color-base, #ffffff);
  }

  /*
   * ─── 自訂下拉面板（appearance: base-select；Chrome / Edge 135、Safari 27 起） ───
   * 面板在 top layer，由瀏覽器定位在控制項旁並於視窗邊緣翻轉；不支援時以上方的樣式顯示系統原生選單
   */
  @supports (appearance: base-select) {
    .control,
    .control::picker(select) {
      appearance: base-select;
    }

    /* 箭頭改用自己的圖示（與不支援的瀏覽器一致） */
    .control::picker-icon {
      display: none;
    }

    .control::picker(select) {
      box-sizing: border-box;
      min-width: anchor-size(width);
      max-height: var(--aui-select-picker-max-height, 320px);
      padding: var(--space-xs, 4px);
      margin-block: var(--space-xs, 4px);
      overflow-y: auto;
      font-family: var(--aui-select-font-family, ${fontUi});
      font-size: var(--aui-select-font-size, var(--text-sm, 0.875rem));
      color: var(--color-text-primary, #0f172a);
      background: var(--color-base, #ffffff);
      border: 1px solid var(--color-border, #e2e8f0);
      border-radius: var(--radius-md, 8px);
      box-shadow: var(--shadow-popover, 0 4px 12px rgb(0 0 0 / 28%));
    }

    option {
      display: flex;
      white-space: normal;
      gap: var(--space-sm, 8px);
      align-items: center;
      min-height: 24px;
      padding: 6px 10px;
      line-height: var(--leading-normal, 1.5);
      cursor: pointer;
      background: transparent;
      border-radius: var(--radius-sm, 6px);
      outline: none;
    }

    option:hover,
    option:focus-visible {
      background: var(--color-surface, #f1f5f9);
    }

    option:focus-visible {
      outline: 2px solid var(--color-brand-500, #1b6ca8);
      outline-offset: -2px;
    }

    /* 品牌文字色（--color-brand-text）在深色主題是較亮的顏色，--color-brand-600 在深色底上對比不足 */
    option:checked {
      font-weight: var(--weight-medium, 500);
      color: var(--color-brand-text, #0f4c81);
    }

    option:disabled {
      color: var(--color-text-muted, #64748b);
      cursor: not-allowed;
      opacity: 0.6;
    }

    /* 勾號放在文字後方靠右 */
    option::checkmark {
      order: 1;
      margin-inline-start: auto;
      color: var(--color-brand-text, #0f4c81);
    }

    /* 上方的 display: flex 會蓋過瀏覽器預設的 [hidden]：提示選項與使用者標記 hidden 的選項都不顯示 */
    option[hidden] {
      display: none;
    }

    optgroup {
      padding-block: var(--space-xs, 4px);
      font-size: var(--text-xs, 0.75rem);
      font-weight: var(--weight-medium, 500);
      color: var(--color-text-muted, #64748b);
      background: transparent;
    }

    optgroup option {
      font-size: var(--aui-select-font-size, var(--text-sm, 0.875rem));
      font-weight: var(--weight-regular, 400);
      color: var(--color-text-primary, #0f172a);
    }

    hr {
      margin: var(--space-xs, 4px) 0;
      border: 0;
      border-block-start: 1px solid var(--color-border, #e2e8f0);
    }
  }

  ${srOnlyStyles}

  @media (prefers-reduced-motion: reduce) {
    .control,
    .icon {
      transition: none;
    }
  }

  /* 強制色彩（Windows 高對比）：box-shadow 會被移除，焦點改以 outline 呈現（WCAG 2.4.7） */
  @media (forced-colors: active) {
    .control:focus-visible {
      outline: 2px solid Highlight;
      outline-offset: 1px;
    }

    option:checked {
      color: Highlight;
    }
  }
`;
