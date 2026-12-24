import { css } from 'lit';

/** 只給螢幕閱讀器的文字：視覺上隱藏，仍留在無障礙樹中（於元件樣式中以 `${srOnlyStyles}` 插入） */
export const srOnlyStyles = css`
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
`;
