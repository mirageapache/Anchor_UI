import { LitElement, html, nothing } from 'lit';
import { formatMessage, localeStrings, LocaleController } from '../../internal/locale.js';
import { statusStrings } from '../../locales/zh-tw.js';
import { property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { outputStyles } from './output.styles.js';
import type { OutputStatus } from './output.types.js';
import { STATUS_ICONS } from '../../internal/status-icons.js';

/** 有效的狀態；其他值（例如 HTML 屬性寫錯）視為 success */
const OUTPUT_STATUSES = new Set<OutputStatus>(['success', 'warning', 'error', 'none']);

/**
 * Anchor UI — Output 元件 (`<aui-output>`)
 *
 * 展示運算或轉換結果的等寬文字框，左側帶 4px 語意邊條（翠綠成功／琥珀警告／珊瑚紅錯誤／灰色中性）。
 * 長文字保留換行並可於任意位置斷行，不產生橫向溢位。
 * 狀態除顏色外，另以圖示與螢幕閱讀器前綴文字（「成功：」／「警告：」／「錯誤：」）傳達；
 * 一般的結果（不是成功或失敗）請用 `status="none"`，不顯示圖示、不念狀態前綴；
 * 預設值目前為 `success`（相容既有用法），`2.0.0` 將改為 `none`。
 * 結果框為 `role="status"` 的 live region，結果更新時以禮貌模式播報，不打斷使用者輸入。
 * 沒有內容時顯示 `placeholder`，不套用狀態（`none` 維持中性外觀）。
 *
 * 可置於 `<aui-field>` 內，由 field 帶入標題與描述並提供複製鈕。
 *
 * @element aui-output
 *
 * @csspart base - 結果框容器（live region）
 * @csspart icon - 狀態圖示
 * @csspart text - 結果文字（或 placeholder）
 */
export class AuiOutput extends LitElement {
  static override styles = outputStyles;

  constructor() {
    super();
    // 依 <html lang> 與 registerLocale() 更新內建文字
    new LocaleController(this);
  }

  /**
   * 結果文字（保留換行與空白）
   */
  @property({ type: String })
  value = '';

  /**
   * 結果狀態。`none` 為中性結果：灰色邊條、不顯示圖示、不念狀態前綴（設定 `status-label` 時仍會念出）。
   * 預設值 `success` 會讓一般結果被讀成「成功：…」，`2.0.0` 將改為 `none`
   */
  @property({ type: String, reflect: true })
  status: OutputStatus = 'success';

  /**
   * 狀態的文字（僅供螢幕閱讀器，念在結果之前，讓狀態不只依賴圖示與顏色）。
   * 未設定時依 `status` 使用預設的「成功：」「警告：」「錯誤：」（`none` 沒有預設前綴）；設定後原樣使用，請自行包含標點（如 `Error:`）
   */
  @property({ type: String, attribute: 'status-label' })
  statusLabel = '';

  /**
   * 沒有結果時顯示的提示文字
   */
  @property({ type: String })
  placeholder = '';

  /**
   * 無障礙名稱（僅供螢幕閱讀器，不顯示）；置於 `<aui-field>` 內時由 field 的標題自動帶入
   */
  @property({ type: String })
  label = '';

  /**
   * 無障礙描述（僅供螢幕閱讀器，不顯示）；置於 `<aui-field>` 內時由 field 的描述自動帶入
   */
  @property({ type: String })
  description = '';

  /** 螢幕閱讀器讀到的狀態前綴（訊息表的樣板，例如「成功：」）；中性狀態沒有前綴 */
  private statusPrefix(status: OutputStatus): string {
    if (this.statusLabel) return `${this.statusLabel} `;
    if (status === 'none') return '';
    const strings = { status: localeStrings('status', statusStrings) };
    return formatMessage(strings.status.prefix, { status: strings.status[status] });
  }

  private renderPrefix(status: OutputStatus) {
    const prefix = this.statusPrefix(status);
    return prefix ? html`<span class="sr-only">${prefix}</span>` : nothing;
  }

  override render() {
    const hasValue = this.value !== '';
    const status: OutputStatus = OUTPUT_STATUSES.has(this.status) ? this.status : 'success';

    return html`
      <div
        part="base"
        class=${classMap({
          output: true,
          [`output--${status}`]: (hasValue || status === 'none') && status !== 'success',
          'output--empty': !hasValue,
        })}
        role="status"
        aria-label=${ifDefined(this.label || undefined)}
        aria-describedby=${ifDefined(this.description ? 'description' : undefined)}
      >
        <div class="output__body">
          ${
            hasValue
              ? html`
                  ${
                    status === 'none'
                      ? nothing
                      : html`<span part="icon" class="output__icon" aria-hidden="true">
                          ${STATUS_ICONS[status]}
                        </span>`
                  }
                  ${this.renderPrefix(status)}
                `
              : nothing
          }
          <span part="text" class="output__text">${hasValue ? this.value : this.placeholder}</span>
        </div>
      </div>
      ${
        this.description
          ? html`<span id="description" class="sr-only">${this.description}</span>`
          : nothing
      }
    `;
  }
}

// 跨微前端 / 多重載入防禦註冊
if (!customElements.get('aui-output')) {
  customElements.define('aui-output', AuiOutput);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-output': AuiOutput;
  }
}
