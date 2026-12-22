import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import { localeStrings, LocaleController } from '../../internal/locale.js';
import { spinnerIcon, spinnerStyles } from '../../internal/spinner.js';
import { statusStrings } from '../../locales/zh-tw.js';
import { spinnerHostStyles } from './spinner.styles.js';
import type { SpinnerSize } from './spinner.types.js';

/**
 * Anchor UI — Spinner 元件 (`<aui-spinner>`)
 *
 * 不知道要等多久時的載入指示（與 `<aui-button loading>` 內的圖形相同）。知道進度時請改用 `<aui-progress>`。
 *
 * 對輔助科技而言是一個沒有數值的進度指示（`role="progressbar"`），名稱預設為訊息表的「載入中」，
 * 可用 `label` 說明正在等什麼（`label="正在儲存"`）。旁邊已經有文字說明時設為 `label=""`，
 * 圖形就只是裝飾，不會被重複讀出。
 *
 * 出現時不會主動被讀出：需要通知使用者時，請把說明狀態的文字放進 `role="status"` 的區域
 * （圖形設為 `label=""`），或在完成時以 `ToastService` 等方式告知。
 *
 * 名稱寫在元件內部，直接寫在 `<aui-spinner>` 上的 `aria-label` 沒有作用，請使用 `label`。
 * 放在按鈕等以內容命名的元素裡時名稱會併入按鈕的名稱：請設為 `label=""`，或改用 `<aui-button loading>`。
 *
 * @element aui-spinner
 *
 * @csspart base - 包住圖形的容器（帶有 `role="progressbar"`）
 *
 * @cssprop [--aui-spinner-size] - 圖形的寬高，預設依 `size` 為 16px / 24px / 40px
 * @cssprop [--aui-spinner-color=currentColor] - 圖形的顏色，預設跟著文字色
 */
export class AuiSpinner extends LitElement {
  static override styles = [spinnerStyles, spinnerHostStyles];

  /** 尺寸規格 */
  @property({ type: String, reflect: true })
  size: SpinnerSize = 'md';

  /** 無障礙名稱，預設為訊息表的「載入中」；設為空字串時圖形只是裝飾（旁邊已有文字說明） */
  @property({ type: String })
  label?: string;

  constructor() {
    super();
    // 依 <html lang> 與 registerLocale() 更新內建文字
    new LocaleController(this);
  }

  override render() {
    // 框架可能傳入非字串的值
    const label = String(this.label ?? localeStrings('status', statusStrings).loading).trim();
    return label
      ? html`<span class="spinner" part="base" role="progressbar" aria-label=${label}
          >${spinnerIcon}</span
        >`
      : html`<span class="spinner" part="base" aria-hidden="true">${spinnerIcon}</span>`;
  }
}

// 跨微前端 / 多重載入防禦註冊
if (!customElements.get('aui-spinner')) {
  customElements.define('aui-spinner', AuiSpinner);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-spinner': AuiSpinner;
  }
}
