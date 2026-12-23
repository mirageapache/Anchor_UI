import { css } from 'lit';

/*
 * 原生 <progress> 的完整自訂樣式：appearance: none 之後，軌道畫在元素本身，
 * 填滿的部分是瀏覽器各自的虛擬元素（WebKit / Blink 的 ::-webkit-progress-value、Firefox 的 ::-moz-progress-bar）。
 * 這兩個選擇器不能寫在同一條規則裡（不認得其中一個的瀏覽器會整條捨棄），因此各寫一次，
 * 狀態造成的差異（不確定狀態的動畫、強制色彩）都透過元素上的自訂屬性傳進去。
 */
export const progressStyles = css`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  .progress {
    --_fill: var(--aui-progress-color, var(--color-brand-500, #1b6ca8));
    --_radius: var(--aui-progress-radius, var(--radius-pill, 9999px));
    --_duration: 1.5s;

    /* 明確設定，避免從祖先繼承到同名的自訂屬性 */
    --_animation: none;
    --_direction: normal;

    display: block;
    box-sizing: border-box;
    width: 100%;
    height: var(--aui-progress-height, 8px);
    margin: 0;
    overflow: clip;
    appearance: none;
    background: var(--aui-progress-track-color, var(--color-border, #e2e8f0));
    border: 0 solid;
    border-radius: var(--_radius);

    /*
     * 不確定狀態的區段以軌道寬度（cqi）為單位移動。inline-size 的 containment 讓元素沒有內在寬度：
     * 補上 160px（原生 <progress> 的預設寬度），放在 flex 列等依內容決定寬度的位置才不會縮成 0
     */
    container-type: inline-size;
    contain-intrinsic-inline-size: 160px;
  }

  /* 不確定狀態：填滿的部分變成一小段，沿著軌道滑過（RTL 時反向） */
  .progress:indeterminate {
    --_animation: aui-progress-indeterminate var(--_duration) infinite linear var(--_direction);
  }

  .progress:dir(rtl) {
    --_direction: reverse;
  }

  .progress::-webkit-progress-bar {
    background: transparent;
  }

  .progress::-webkit-progress-value {
    background: var(--_fill);
    border-radius: var(--_radius);
    transition: inline-size var(--transition-base, 150ms ease);
    animation: var(--_animation);
  }

  .progress::-moz-progress-bar {
    background: var(--_fill);
    border-radius: var(--_radius);
    transition: inline-size var(--transition-base, 150ms ease);
    animation: var(--_animation);
  }

  /*
   * 區段的長度用 inline-size（蓋過 Chromium 寫在虛擬元素上的寬度），位置用 translate（不影響版面，RTL 也正確）。
   * margin-right: auto 讓 Chromium 在 RTL 時仍從實體左側排起。
   */
  @keyframes aui-progress-indeterminate {
    from,
    to {
      inline-size: 30%;
      margin-right: auto;
    }

    from {
      translate: -100%;
    }

    to {
      translate: 100cqi;
    }
  }

  /* 減少動畫：放慢而不是停止（停止後 Chromium 的區段寬度為 0，看不出還在進行） */
  @media (prefers-reduced-motion: reduce) {
    .progress {
      --_duration: 10s;
    }

    .progress::-webkit-progress-value {
      transition: none;
    }

    .progress::-moz-progress-bar {
      transition: none;
    }
  }

  /* 強制色彩（Windows 高對比）：底色會被統一，改以外框標出軌道（不佔用高度，細的進度條仍看得到進度）、系統強調色標出進度 */
  @media (forced-colors: active) {
    .progress {
      --_fill: Highlight;

      background: Canvas;
      outline: 1px solid CanvasText;
    }
  }
`;
