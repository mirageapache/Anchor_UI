import { css } from 'lit';

export const pageHeaderStyles = css`
  :host {
    display: block;
    min-width: 0;
    /* 標題第一行的行高：prefix、suffix 與 actions 以此高度垂直置中，標題換行時仍對齊第一行 */
    --_title-line: calc(
      var(--aui-page-header-heading-size, var(--text-3xl, 1.875rem)) * var(--leading-tight, 1.25)
    );
  }

  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  .page-header {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm, 8px);
    min-width: 0;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    color: var(--color-text-primary, #0f172a);
  }

  /* ─── 分類標籤 ─── */
  .page-header__tags {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-xs, 4px);
  }

  /* ─── 主體：左側 prefix 與右側內容（標題列 + 簡述）；簡述與標題左緣對齊，不落到 prefix 底下 ─── */
  /* gap 沿用外層：以 ::part(base) 調整 gap 時，標題列與簡述的間距一起改變（與 aui-header 過去的結構相同） */
  .page-header__main {
    display: flex;
    align-items: flex-start;
    gap: inherit;
    min-width: 0;
  }

  .page-header__content {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    gap: inherit;
    min-width: 0;
  }

  /* prefix、suffix 與 actions：高度至少為標題第一行，內容垂直置中 */
  .page-header__prefix,
  .page-header__suffix,
  .page-header__actions {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    gap: var(--space-sm, 8px);
    min-height: var(--_title-line);
  }

  /* ─── 標題列：標題與 suffix 為一組，右側為操作；空間不足時操作換到下一行，不擠壓標題 ─── */
  .page-header__title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: var(--space-sm, 8px);
    min-width: 0;
  }

  /* 標題與 suffix 永遠在同一行；標題至少保留 12rem 才與操作並排 */
  .page-header__title-group {
    display: flex;
    flex: 1 1 12rem;
    align-items: flex-start;
    gap: var(--space-sm, 8px);
    min-width: 0;
  }

  /* suffix 不被長標題擠窄，但最多佔標題組一半寬度：內容過多時在其中換行，不把標題擠成一字一行 */
  .page-header__suffix {
    flex-wrap: wrap;
    max-width: 50%;
  }

  .page-header__title {
    min-width: 0;
    margin: 0;
    font-size: var(--aui-page-header-heading-size, var(--text-3xl, 1.875rem));
    font-weight: var(--weight-black, 900);
    line-height: var(--leading-tight, 1.25);
    letter-spacing: -0.02em;
    color: var(--color-text-primary, #0f172a);
    overflow-wrap: anywhere;
  }

  /* 獨佔一行時可縮到容器寬度，讓按鈕在其中換行而不溢出 */
  .page-header__actions {
    flex-shrink: 1;
    flex-wrap: wrap;
    min-width: 0;
    max-width: 100%;
    margin-inline-start: auto;
  }

  /* ─── 簡述文字 ─── */
  .page-header__desc {
    margin: 0;
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    overflow-wrap: anywhere;
  }
`;
