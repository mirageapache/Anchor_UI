import { LitElement, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { buttonStyles } from './button.styles.js';
import {
  attachFormInternals,
  findFormOwner,
  renderFormDisabledChange,
} from '../../internal/form-owner.js';
import { afterDispatch } from '../../internal/implicit-submit.js';
import { interceptInactiveClick } from '../../internal/inactive-click.js';
import {
  POPUP_TRIGGER,
  popupTriggerAttributes,
  type PopupTrigger,
  type PopupTriggerState,
} from '../../internal/popup-trigger.js';
import { spinnerIcon, spinnerStyles } from '../../internal/spinner.js';
import type { ButtonSize, ButtonType, ButtonVariant } from './button.types.js';

/**
 * Anchor UI — Button 元件 (`<aui-button>`)
 *
 * 系統核心互動元件，支援 5 種語意層級變體、3 種尺寸規格、鍵盤可聚焦性、
 * 點擊微縮放動態、載入中 Spinner 以及與宿主表單（form）的原生提交互動。
 * `type="submit"` / `"reset"` 的表單動作與原生按鈕相同，是點擊的預設行為：在 `click` 監聽器中
 * `preventDefault()` 可取消（因此在事件分派完畢後才執行）；所屬的 `<fieldset disabled>` 也會停用按鈕。
 * host 上的 `aria-describedby`（例如被 `<aui-tooltip>` 包住時的提示描述）會轉交給內部的 `<button>`；
 * 作為 `<aui-popover>` 的觸發元素時，展開狀態（`aria-expanded` 等）也會寫在內部的 `<button>` 上。
 *
 * @element aui-button
 *
 * @slot - 按鈕主體文字內容
 * @slot prefix - 按鈕前綴圖示或標籤
 * @slot suffix - 按鈕後綴圖示
 *
 * @csspart button - 內部原生 `<button>` 元素容器
 * @csspart spinner - 載入中動畫指示器
 * @csspart prefix - 前綴內容包裝容器
 * @csspart label - 主內容包裝容器
 * @csspart suffix - 後綴內容包裝容器
 *
 * @cssprop [--aui-button-min-height] - 按鈕的最小高度，預設依 `size` 為 32px / 40px / 48px
 * @cssprop [--aui-button-padding-inline] - 左右內距，預設依 `size` 為 12px / 24px / 40px
 * @cssprop [--aui-button-font-size] - 文字大小，預設依 `size` 為 `--text-xs` / `--text-sm` / `--text-base`
 * @cssprop [--aui-button-radius] - 圓角，預設依 `size` 為 `--radius-sm` / `--radius-md` / `--radius-lg`
 */
export class AuiButton extends LitElement implements PopupTrigger {
  static override styles = [spinnerStyles, buttonStyles];

  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };

  /**
   * 宣告為 form-associated custom element：透過 ElementInternals 取得表單擁有者，
   * 支援 `form="id"` 屬性指向外部表單（closest('form') 無法做到）
   */
  static formAssociated = true;

  /** 不支援 ElementInternals 表單參與的環境（happy-dom、jsdom、舊版瀏覽器）為 null，改以 DOM 查找表單 */
  private readonly internals: ElementInternals | null;

  /**
   * 語意層級變體
   */
  @property({ type: String, reflect: true })
  variant: ButtonVariant = 'primary';

  /**
   * 尺寸規格
   */
  @property({ type: String, reflect: true })
  size: ButtonSize = 'md';

  /**
   * 按鈕原生行為類型
   */
  @property({ type: String, reflect: true })
  type: ButtonType = 'button';

  /**
   * 是否處於停用狀態
   */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /**
   * 是否處於載入中狀態（阻止點擊並顯示 Spinner）
   */
  @property({ type: Boolean, reflect: true })
  loading = false;

  /**
   * 是否撐滿父層容器寬度
   */
  @property({ type: Boolean, reflect: true, attribute: 'full-width' })
  fullWidth = false;

  /**
   * host 上的 aria-describedby（例如 `<aui-tooltip>` 開啟時寫入的提示描述）。
   * 實際取得焦點的是 Shadow DOM 內的 `<button>`，而 IDREF 無法跨越 Shadow DOM，
   * 因此在 host 所在的 tree 中解析為元素，再以 ariaDescribedByElements 交給內部按鈕
   */
  @property({ attribute: 'aria-describedby' })
  private hostDescribedBy: string | null = null;

  /** 由所屬 `<fieldset disabled>` 或自身 disabled 屬性決定的表單停用狀態 */
  @state()
  private formDisabled = false;

  /** 作為彈出式元件（如 `<aui-popover>`）的觸發元素時的展開狀態，寫在內部的 `<button>` 上 */
  @state()
  private popupTrigger: PopupTriggerState | null = null;

  /** @internal 由彈出式元件呼叫（見 src/internal/popup-trigger.ts） */
  [POPUP_TRIGGER](state: PopupTriggerState | null): void {
    this.popupTrigger = state;
  }

  constructor() {
    super();
    this.internals = attachFormInternals(this);
    // 捕獲階段攔截點擊：當處於 disabled 或 loading 時徹底中斷冒泡與監聽
    this.addEventListener('click', this.handleHostClick, { capture: true });
  }

  /**
   * 所屬的表單（包含以 `form` 屬性指定的外部表單）
   */
  get form(): HTMLFormElement | null {
    return this.internals ? this.internals.form : findFormOwner(this);
  }

  /** @internal 自身 disabled 屬性或所屬 `<fieldset disabled>` 改變時由瀏覽器呼叫 */
  formDisabledCallback(disabled: boolean): void {
    this.formDisabled = disabled;
    renderFormDisabledChange(this);
  }

  private get isDisabled(): boolean {
    return this.disabled || this.formDisabled;
  }

  private handleHostClick = (event: MouseEvent) => {
    if (interceptInactiveClick(event, this.isDisabled || this.loading)) return;
    if (this.type !== 'submit' && this.type !== 'reset') return;

    // 與所屬表單連動。表單動作是點擊的預設行為：等事件分派完畢、確認沒有被 preventDefault() 才執行，
    // 並重新確認狀態（期間可能已被停用、移出頁面或換了表單）
    afterDispatch(event, () => {
      const form = this.form;
      if (!form || !this.isConnected || this.isDisabled || this.loading) return;
      // 以 HTMLFormElement.prototype 呼叫：表單內 id／name 為 "reset"、"submit" 的控制項（包含這顆按鈕本身）
      // 會以同名屬性蓋過 form.reset 等方法（DOM clobbering）
      if (this.type === 'submit') HTMLFormElement.prototype.requestSubmit.call(form);
      else if (this.type === 'reset') HTMLFormElement.prototype.reset.call(form);
    });
  };

  /** host 的 aria-describedby 所指向的元素；指向的元素須在設定屬性前已存在 */
  private get describedByElements(): Element[] | null {
    const ids = (this.hostDescribedBy ?? '').split(/\s+/).filter(Boolean);
    const root = this.getRootNode();
    if (!ids.length || !(root instanceof Document || root instanceof ShadowRoot)) return null;
    const elements = ids
      .map((id) => root.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    return elements.length ? elements : null;
  }

  override render() {
    // loading 只以 aria-disabled 標示並由 handleHostClick 攔截點擊，不設原生 disabled：
    // 否則聚焦中的按鈕進入 loading 時會失去焦點（焦點掉回 body）
    const isDisabled = this.isDisabled;
    const isInactive = isDisabled || this.loading;
    const popup = popupTriggerAttributes(this.popupTrigger);

    return html`
      <button
        part="button"
        class=${classMap({
          btn: true,
          [`btn--${this.variant}`]: true,
          [`btn--${this.size}`]: true,
          'btn--disabled': isDisabled,
          'btn--loading': this.loading,
        })}
        type=${this.type}
        ?disabled=${isDisabled}
        aria-busy=${this.loading ? 'true' : 'false'}
        aria-disabled=${isInactive ? 'true' : 'false'}
        aria-haspopup=${ifDefined(popup.hasPopup)}
        aria-expanded=${ifDefined(popup.expanded)}
        .ariaDescribedByElements=${this.describedByElements}
        .ariaControlsElements=${popup.controls}
      >
        ${
          this.loading
            ? html`
                <span class="btn__spinner" part="spinner" aria-hidden="true">${spinnerIcon}</span>
              `
            : html`
                <span class="btn__prefix" part="prefix">
                  <slot name="prefix"></slot>
                </span>
              `
        }

        <span class="btn__label" part="label">
          <slot></slot>
        </span>

        ${
          !this.loading
            ? html`
                <span class="btn__suffix" part="suffix">
                  <slot name="suffix"></slot>
                </span>
              `
            : nothing
        }
      </button>
    `;
  }
}

// 跨微前端 / 多重載入防禦註冊
if (!customElements.get('aui-button')) {
  customElements.define('aui-button', AuiButton);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-button': AuiButton;
  }
}
