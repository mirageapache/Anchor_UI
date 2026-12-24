import { css } from 'lit';

export const spinnerHostStyles = css`
  /* flex 容器：host 的大小就是圖形的大小，不受繼承的行高影響 */
  :host {
    --_size: 24px;

    display: inline-flex;
    flex: none;
    width: var(--aui-spinner-size, var(--_size, 24px));
    height: var(--aui-spinner-size, var(--_size, 24px));
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none !important;
  }

  :host([size='sm']) {
    --_size: 16px;
  }

  :host([size='lg']) {
    --_size: 40px;
  }

  /* 顏色跟著文字色（currentColor），可用 color 或 --aui-spinner-color 指定 */
  .spinner {
    display: flex;
    width: 100%;
    height: 100%;
    color: var(--aui-spinner-color, currentColor);
  }

  /* 旋轉動畫與減少動畫時的放慢由共用的 spinnerStyles（src/internal/spinner.ts）提供 */
  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`;
