import { css } from 'lit';
import { fontUi } from '../../internal/fonts.js';

/** 分頁列兩端漸層的長度（px）：把分頁捲進可視範圍時也要避開它（tabs.ts 的 reveal） */
export const TAB_FADE_SIZE = 32;

export const tabsStyles = css`
  :host {
    display: block;
    /* 分頁列不參與尺寸計算（見 .tablist）：在 flex / inline-block 容器裡要自己撐滿，否則只剩面板內容的寬度 */
    box-sizing: border-box;
    width: 100%;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 分頁列：單行，放不下時水平捲動（不換行，換行後分頁順序與選取的分頁難以辨認） ─── */
  .tablist {
    --_fade-size: ${TAB_FADE_SIZE}px;
    --_fade-dir: right;
    --_fade-start-pos: 0;
    --_fade-end-pos: 100%;

    display: flex;
    /*
     * 分頁列的寬度不參與外層的尺寸計算：否則放在 grid（1fr 欄）或 flex 容器裡時，
     * 所有分頁的總寬會把元件撐開而溢出容器，而不是在容器的寬度內捲動
     */
    contain: inline-size;
    overflow-x: auto;
    /* 焦點在漸層範圍內的分頁要捲到漸層之外 */
    scroll-padding-inline: var(--_fade-size);
    scrollbar-width: none;
    border-block-end: 1px solid var(--color-border, #e2e8f0);
  }

  :host(:dir(rtl)) .tablist {
    --_fade-dir: left;
    --_fade-start-pos: 100%;
    --_fade-end-pos: 0;
  }

  /*
   * 兩端的漸層：還有分頁在可視範圍外時淡出該端。以分頁列自己的捲動位置驅動動畫（內容放得下時時間軸不啟動，沒有漸層）；
   * 不支援 scroll-driven animations 的瀏覽器沒有漸層，被切掉一半的分頁本身就是提示
   */
  @supports (animation-timeline: scroll()) {
    .tablist {
      mask:
        linear-gradient(black, black) no-clip subtract,
        linear-gradient(to var(--_fade-dir), black, transparent) var(--_fade-start-pos) 0 /
          var(--_aui-tabs-fade-start) 100% no-repeat no-clip,
        linear-gradient(to var(--_fade-dir), transparent, black) var(--_fade-end-pos) 0 /
          var(--_aui-tabs-fade-end) 100% no-repeat no-clip;
      animation:
        aui-tabs-fade-start linear both,
        aui-tabs-fade-end linear both;
      animation-timeline: scroll(self inline);
      animation-range:
        0 var(--_fade-size),
        calc(100% - var(--_fade-size)) 100%;
    }
  }

  @keyframes aui-tabs-fade-start {
    to {
      --_aui-tabs-fade-start: var(--_fade-size);
    }
  }

  @keyframes aui-tabs-fade-end {
    from {
      --_aui-tabs-fade-end: var(--_fade-size);
    }
  }

  /* ─── 分頁按鈕（light DOM）：頁面自己的樣式仍可覆寫 ─── */
  ::slotted([slot='tab']) {
    position: relative;
    flex: none;
    padding: var(--aui-tabs-tab-padding, 10px 14px);
    margin: 0;
    font-family: ${fontUi};
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-medium, 500);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-muted, #64748b);
    white-space: nowrap;
    cursor: pointer;
    background: none;
    border: 0;
    border-radius: var(--radius-sm, 6px) var(--radius-sm, 6px) 0 0;
    outline: none;
    transition: color var(--transition-base, 150ms ease);
  }

  ::slotted([slot='tab']:hover) {
    color: var(--color-text-primary, #0f172a);
  }

  /* 選取狀態取自 aria-selected：外觀不會與無障礙狀態不一致 */
  ::slotted([slot='tab'][aria-selected='true']) {
    color: var(--color-brand-text, #0f4c81);
  }

  /* 不只靠顏色（WCAG 1.4.1）：加上底線。以邊框畫出，強制色彩模式下仍然存在；不佔空間，選取時尺寸不變 */
  ::slotted([slot='tab'][aria-selected='true'])::after {
    position: absolute;
    inset: auto 0 0;
    content: '';
    border-block-end: 2px solid var(--color-brand-text, #0f4c81);
  }

  /* 頁面常見的 :focus { outline: 0 } 重設會蓋過 ::slotted()：焦點環必須保住（WCAG 2.4.7） */
  ::slotted([slot='tab']:focus-visible) {
    outline: 2px solid var(--color-brand-500, #1b6ca8) !important;
    outline-offset: -2px !important;
  }

  ::slotted([slot='tab']:is([disabled], [aria-disabled='true'])) {
    color: var(--color-text-muted, #64748b);
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* ─── 面板 ─── */
  .panels {
    padding-block-start: var(--aui-tabs-gap, var(--space-md, 16px));
  }

  /* 不含 [hidden]：這條規則會蓋過瀏覽器預設的 [hidden] { display: none } */
  ::slotted(:not([slot], [hidden])) {
    display: block;
  }

  ::slotted([role='tabpanel']:focus-visible) {
    outline: 2px solid var(--color-brand-500, #1b6ca8) !important;
    outline-offset: 2px !important;
  }

  /*
   * hidden="until-found" 只隱藏面板的內容（content-visibility: hidden），面板本身仍是一個盒子：
   * 它的內距、邊框、高度與陰影都要歸零，否則會留下一條空白。頁面的樣式優先於 ::slotted()，所以用 !important；
   * display 也要保住——頁面若有 [hidden] { display: none }（normalize.css 等），「在頁面中尋找」就找不到了。
   * 只有支援 until-found 的瀏覽器會寫入這個值，其餘是一般的 hidden（display: none）
   */
  ::slotted(:not([slot])[hidden='until-found']) {
    display: block !important;
    block-size: 0 !important;
    min-block-size: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
    overflow: hidden !important;
    content-visibility: hidden !important;
    border: 0 !important;
    outline: 0 !important;
    box-shadow: none !important;
  }

  @media (prefers-reduced-motion: reduce) {
    ::slotted([slot='tab']) {
      transition: none;
    }
  }

  @media (forced-colors: active) {
    ::slotted([slot='tab'][aria-selected='true'])::after {
      border-color: Highlight;
    }

    ::slotted([slot='tab']:focus-visible) {
      outline-color: Highlight;
    }
  }
`;
