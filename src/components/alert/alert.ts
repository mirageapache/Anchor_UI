import { LitElement, html, nothing, svg, type PropertyValues, type SVGTemplateResult } from 'lit';
import { formatMessage, localeStrings, LocaleController } from '../../internal/locale.js';
import { alertStrings, statusStrings } from '../../locales/zh-tw.js';
import { property, query } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { alertStyles } from './alert.styles.js';
import type {
  AlertCancelDetail,
  AlertCancelReason,
  AlertConfirmDetail,
  AlertIcon,
  AlertMode,
} from './alert.types.js';
import type { AuiInput } from '../input/input.js';
import type { AuiModal } from '../modal/modal.js';
import type { ModalCloseReason, ModalHideDetail } from '../modal/modal.types.js';
import { defaultTrue } from '../../internal/converters.js';
import { PausableTimer } from '../../internal/pausable-timer.js';
import '../button/index.js';
import '../input/index.js';
import '../modal/index.js';

/**
 * 圖示的符號（圓環另外繪製），以 pathLength="1" 支援描繪動畫。
 * 須使用 svg 標籤：以 html 建立的 <path> 屬於 HTML 命名空間，瀏覽器不會繪製。
 */
const GLYPHS: Record<AlertIcon, SVGTemplateResult> = {
  success: svg`<path class="alert__glyph" pathLength="1" d="M15 27 L23 35 L38 19"></path>`,
  error: svg`<path class="alert__glyph" pathLength="1" d="M18 18 L34 34 M34 18 L18 34"></path>`,
  warning: svg`<path class="alert__glyph" pathLength="1" d="M26 14 V30 M26 37 V38"></path>`,
  info: svg`<path class="alert__glyph" pathLength="1" d="M26 14 V15 M26 22 V38"></path>`,
};

/** 沒有標題與圖示時的無障礙名稱（訊息表的鍵） */
const MODE_NAME_KEY = {
  alert: 'alertName',
  confirm: 'confirmName',
  prompt: 'promptName',
} as const satisfies Record<AlertMode, string>;

type Decision =
  { confirmed: true; value: string } | { confirmed: false; reason: AlertCancelReason };

/**
 * Anchor UI — Alert 元件 (`<aui-alert>`)
 *
 * SweetAlert2 風格的提示、確認與輸入對話框，以 `<aui-modal>` 為外框組成：
 * 焦點限制與返還、背景捲動鎖定、ESC 與遮罩關閉皆由 Modal 處理，可於 Modal 內再開啟。
 * 命令式呼叫請使用 `AlertService.alert()` / `confirm()` / `prompt()`。
 *
 * - **鍵盤**：Enter 確認、ESC 取消；焦點在按鈕上時 Enter 啟動該按鈕（輸入法組字中的 Enter 不算）。
 *   預設 slot 內的互動內容（連結、表單控制項…）保有自己的 Enter 行為；`destructive` 時 Enter 只在
 *   prompt 的輸入框內確認，其餘須按下確定鈕。
 * - **初始焦點**：prompt 為輸入框；`destructive` 為取消鈕（避免誤按 Enter 執行破壞性操作）；其餘為確定鈕。
 * - **無障礙**：以 `alertdialog` 呈現，標題（含圖示狀態）為名稱、訊息為描述；圖示遵循減少動畫設定。
 * - **自動關閉**：設定 `timer`（毫秒）後時間到即以取消關閉（原因 `timer`）。依 WCAG 2.2.1，
 *   滑鼠停在對話框上時暫停計時，使用者以鍵盤操作或點擊對話框內容後不再自動關閉；
 *   螢幕閱讀器使用者可能來不及讀完，重要訊息請勿使用。
 *
 * @element aui-alert
 *
 * @slot - 訊息下方的額外內容
 *
 * @csspart icon - 狀態圖示
 * @csspart title - 標題
 * @csspart message - 訊息
 * @csspart input - prompt 模式的 `<aui-input>`
 * @csspart actions - 按鈕列
 * @csspart confirm-button - 確定鈕（`<aui-button>`）
 * @csspart cancel-button - 取消鈕（`<aui-button>`）
 *
 * @fires {CustomEvent<null>} aui-show - 開始開啟前觸發（可被 preventDefault 取消；來自內部 `<aui-modal>`）
 * @fires {CustomEvent<null>} aui-after-show - 完全開啟後觸發（來自內部 `<aui-modal>`）
 * @fires {CustomEvent<ModalHideDetail>} aui-hide - 開始關閉前觸發（可被 preventDefault 取消；來自內部 `<aui-modal>`）
 * @fires {CustomEvent<ModalHideDetail>} aui-after-hide - 完全關閉後觸發（來自內部 `<aui-modal>`）
 * @fires {CustomEvent<AlertConfirmDetail>} aui-confirm - 以確定關閉後觸發，`detail.value` 為 prompt 的輸入值
 * @fires {CustomEvent<AlertCancelDetail>} aui-cancel - 以取消關閉後觸發，`detail.reason` 為取消原因
 */
export class AuiAlert extends LitElement {
  static override styles = alertStyles;

  @query('aui-modal')
  private modal!: AuiModal;

  @query('aui-input')
  private input?: AuiInput;

  @query('slot:not([name])')
  private contentSlot?: HTMLSlotElement;

  /**
   * 是否開啟
   */
  @property({ type: Boolean, reflect: true })
  open = false;

  /**
   * 對話框模式
   */
  @property({ type: String, reflect: true })
  mode: AlertMode = 'alert';

  /**
   * 狀態圖示（未設定則不顯示）
   */
  @property({ type: String, reflect: true })
  icon?: AlertIcon;

  /**
   * 標題
   */
  @property({ type: String })
  heading = '';

  /**
   * 訊息內容（保留換行）
   */
  @property({ type: String })
  message = '';

  /**
   * 確定鈕文字；未設定時使用訊息表（預設「確定」）
   */
  @property({ type: String, attribute: 'confirm-text' })
  confirmText?: string;

  /**
   * 取消鈕文字（confirm 與 prompt 模式）；未設定時使用訊息表（預設「取消」）
   */
  @property({ type: String, attribute: 'cancel-text' })
  cancelText?: string;

  /**
   * 破壞性操作：確定鈕改為危險樣式，初始焦點落在取消鈕
   */
  @property({ type: Boolean, reflect: true })
  destructive = false;

  /**
   * prompt 模式的輸入框預設值
   */
  @property({ type: String, attribute: 'input-value' })
  inputValue = '';

  /**
   * prompt 模式的輸入框佔位提示
   */
  @property({ type: String, attribute: 'input-placeholder' })
  inputPlaceholder = '';

  /**
   * prompt 模式輸入框的無障礙名稱（預設為標題）
   */
  @property({ type: String, attribute: 'input-label' })
  inputLabel = '';

  /**
   * 是否允許點擊遮罩關閉（視同取消；HTML 中以 `close-on-backdrop="false"` 停用）
   */
  @property({ attribute: 'close-on-backdrop', converter: defaultTrue })
  closeOnBackdrop = true;

  /**
   * 自動關閉的等待時間（毫秒，例如 3000 為 3 秒）；0 為不自動關閉。開啟時開始計時，時間到視同取消
   */
  @property({ type: Number })
  timer = 0;

  /** 本次開啟的結果；由按鈕、Enter、自動關閉或 Modal 的關閉原因決定 */
  private decision: Decision | null = null;

  /** 內部 Modal 正在關閉（aui-hide 已分派、aui-after-hide 尚未）時的關閉原因；否則為 null */
  private closingReason: ModalCloseReason | null = null;

  /** 自動關閉計時（可暫停：滑鼠停在對話框上時） */
  private readonly autoClose = new PausableTimer(() => this.closeByTimer());

  constructor() {
    super();
    // 依 <html lang> 與 registerLocale() 更新內建文字
    new LocaleController(this);
    this.addEventListener('aui-hide', this.handleModalHide);
    this.addEventListener('aui-after-hide', this.handleModalAfterHide);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.autoClose.stop();
  }

  /** 本次更新中與內部 Modal 的同步（等待 Modal 決定是否真的開啟 / 關閉）；updateComplete 會一併等待 */
  private syncing: Promise<void> = Promise.resolve();

  /**
   * 開啟對話框。開啟完成（`aui-after-show` 之後）、被取消（`aui-show` 被 preventDefault）
   * 或被之後的關閉取代時 resolve；結果請以 `open` 判斷
   */
  async show(): Promise<void> {
    this.open = true;
    await this.transitionEnd();
  }

  /**
   * 以取消關閉對話框（原因為 `api`）。關閉完成（`aui-cancel` 之後）、被取消（`aui-hide` 被 preventDefault）
   * 或被之後的開啟取代時 resolve；結果請以 `open` 判斷
   */
  async hide(): Promise<void> {
    this.open = false;
    await this.transitionEnd();
  }

  /**
   * 等待 open 與內部 Modal 同步完成，再等待 Modal 目前的轉場結束
   * （Modal 的 show() / hide() 在狀態已相同時只等待轉場）
   */
  private async transitionEnd(): Promise<void> {
    if (!this.isConnected) return;
    let done = false;
    while (!done) done = await this.updateComplete;
    const modal = this.modal;
    if (modal) await (modal.open ? modal.show() : modal.hide());
  }

  /**
   * updateComplete 也等待與內部 Modal 的同步：resolve 時已知 Modal 是否真的開啟 / 關閉
   * （aui-show / aui-hide 是否被取消），同步撤回 open 而有後續更新時回傳 false
   */
  protected override async getUpdateComplete(): Promise<boolean> {
    const result = await super.getUpdateComplete();
    await this.syncing;
    return result && !this.isUpdatePending;
  }

  /**
   * 以確定關閉對話框（與點擊確定鈕相同）
   */
  confirm(): void {
    if (!this.open) return;
    // 內部 Modal 尚未開啟、或已在關閉中（ESC / 遮罩觸發的退場動畫期間）：沒有可以確定的對話框，
    // 結果以當時的關閉原因為準
    if (this.modal?.open) {
      this.decision = {
        confirmed: true,
        value: this.mode === 'prompt' ? (this.input?.value ?? '') : '',
      };
    }
    this.open = false;
  }

  /**
   * 以取消關閉對話框（與點擊取消鈕相同）
   */
  cancel(): void {
    if (!this.open) return;
    // 同 confirm()：已在關閉中時不覆寫當時的關閉原因
    if (this.modal?.open) this.decision = { confirmed: false, reason: 'cancel-button' };
    this.open = false;
  }

  override updated(changed: PropertyValues<this>): void {
    this.syncing = this.syncModal(changed);
  }

  /** 把 open 同步到內部 Modal；Modal 取消開啟或關閉時同步回 Alert */
  private async syncModal(changed: PropertyValues<this>): Promise<void> {
    if (!this.modal) return;
    // 開啟中變更 timer：以新的時間重新計時
    if (changed.has('timer') && !changed.has('open') && this.open && this.modal.open) {
      this.autoClose.start(this.timer);
    }
    if (!changed.has('open')) return;

    if (this.open && this.modal.open) {
      // 關閉要求在同一個 task 內被撤回（confirm() 後又把 open 設回 true）：殘留的結果不可套用到之後的關閉
      this.decision = null;
    } else if (this.open && !this.modal.open) {
      // 不在頁面上（例如開啟前就被移出）時內部 Modal 無法開啟，其 updateComplete 也可能永不 resolve
      if (!this.isConnected) {
        this.open = false;
        return;
      }
      // 退場動畫中重新開啟：Modal 會先以 aui-after-hide 結束被中斷的那次關閉（由 handleModalAfterHide 回報），
      // 其結果須保留到那時；aui-show 被取消時退場照常完成，同樣需要它
      if (this.closingReason === null) this.decision = null;
      if (this.input) this.input.value = this.inputValue;
      this.modal.open = true;
      await this.modal.updateComplete;
      // aui-show 被取消時 Modal 不會開啟，同步回 Alert
      if (!this.modal.open) this.open = false;
      else this.autoClose.start(this.timer);
    } else if (!this.open && this.modal.open) {
      this.autoClose.stop();
      this.decision ??= { confirmed: false, reason: 'api' };
      // 只需等 Modal 處理完 aui-hide（是否被取消），不必等退場動畫（modal.hide() 會等到動畫結束）
      this.modal.open = false;
      await this.modal.updateComplete;
      // aui-hide 被取消時 Modal 保持開啟，撤回這次的結果
      if (this.modal.open) {
        this.decision = null;
        this.open = true;
      }
    }
  }

  /** 記下進行中的關閉原因（aui-hide 被取消時 Modal 保持開啟，下一次關閉會覆寫） */
  private handleModalHide = (event: Event) => {
    if (event.composedPath()[0] !== this.modal) return;
    this.closingReason = (event as CustomEvent<ModalHideDetail>).detail.reason;
  };

  /** Modal 完全關閉後（不論原因）決定結果並分派 aui-confirm / aui-cancel */
  private handleModalAfterHide = (event: Event) => {
    if (event.composedPath()[0] !== this.modal) return;
    // 退場動畫中重新開啟時 Modal 仍開著：只回報被中斷的那次關閉
    if (!this.modal.open) this.open = false;
    this.reportResult((event as CustomEvent<ModalHideDetail>).detail.reason);
  };

  /** 結束一次關閉：以按鈕 / Enter / 計時的結果為準，否則依 Modal 的關閉原因視為取消 */
  private reportResult(reason: ModalCloseReason): void {
    const decision: Decision = this.decision ?? {
      confirmed: false,
      reason: reason === 'escape' || reason === 'backdrop' ? reason : 'api',
    };
    this.decision = null;
    this.closingReason = null;

    if (decision.confirmed) {
      this.dispatchEvent(
        new CustomEvent<AlertConfirmDetail>('aui-confirm', {
          detail: { value: decision.value },
          bubbles: true,
          composed: true,
        }),
      );
    } else {
      this.dispatchEvent(
        new CustomEvent<AlertCancelDetail>('aui-cancel', {
          detail: { reason: decision.reason },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  private closeByTimer(): void {
    // Modal 已在關閉中（遮罩或 ESC 觸發的退場動畫期間）：這次關閉的原因以當時的操作為準
    if (!this.open || !this.modal.open) return;
    this.decision = { confirmed: false, reason: 'timer' };
    this.open = false;
  }

  /** 事件是否發生在對話框面板內（而非遮罩） */
  private isInPanel(event: Event): boolean {
    return event
      .composedPath()
      .some((node) => node instanceof HTMLElement && node.getAttribute('part') === 'panel');
  }

  /** 滑鼠停在面板上時暫停自動關閉，移到遮罩上時繼續 */
  private handlePointerOver = (event: PointerEvent) => {
    if (this.isInPanel(event)) this.autoClose.pause();
    else this.autoClose.resume();
  };

  /** 點擊面板內容：使用者正在處理對話框，不再自動關閉 */
  private handlePointerDown = (event: PointerEvent) => {
    if (this.isInPanel(event)) this.autoClose.stop();
  };

  /**
   * 任何鍵盤操作都代表使用者正在處理對話框，不再自動關閉。
   * Enter 確認：焦點在按鈕上、或正在以輸入法組字時，交由原生行為處理。
   *
   * - 來自預設 slot 的內容（連結、select、checkbox、textarea…）或已被處理（defaultPrevented）的 Enter
   *   不屬於對話框：不攔截、不確認。
   * - `destructive` 時只有 prompt 輸入框內的 Enter 會確認：焦點可能因點擊訊息而落在面板上，
   *   此時的 Enter 不可執行破壞性操作。
   * - 長按 Enter 的重複按鍵一律忽略（含按鈕的原生啟動）：以 Enter 開啟對話框時若按住不放，
   *   重複的 keydown 會在使用者看到內容前就確認或取消。
   * - Safari 以 Enter 選字時會先結束組字再分派 keydown（`isComposing` 為 false），
   *   只能從 `keyCode === 229`（輸入法處理中）辨識。
   */
  private handleKeyDown = (event: KeyboardEvent) => {
    this.autoClose.stop();
    if (event.key !== 'Enter' || event.defaultPrevented) return;
    const path = event.composedPath();
    if (this.contentSlot && path.includes(this.contentSlot)) return;
    if (event.repeat) {
      event.preventDefault();
      return;
    }
    if (event.isComposing || event.keyCode === 229) return;
    if (path[0] instanceof HTMLButtonElement) return;
    if (this.destructive && !(this.input && path.includes(this.input))) return;
    event.preventDefault();
    this.confirm();
  };

  private handleConfirmClick = () => {
    this.confirm();
  };

  private handleCancelClick = () => {
    this.cancel();
  };

  /** 無障礙名稱：標題（有圖示時前綴狀態，如「錯誤：刪除失敗」），否則為圖示狀態或模式名稱 */
  private get accessibleName(): string {
    const strings = {
      status: localeStrings('status', statusStrings),
      alert: localeStrings('alert', alertStrings),
    };
    // 圖示狀態的文字讓狀態不只依賴圖示與顏色
    const iconText = this.icon ? strings.status[this.icon] : '';
    if (this.heading) {
      return iconText
        ? formatMessage(strings.status.prefix, { status: iconText }) + this.heading
        : this.heading;
    }
    return iconText || strings.alert[MODE_NAME_KEY[this.mode]];
  }

  private renderIcon() {
    if (!this.icon || !GLYPHS[this.icon]) return nothing;
    return html`
      <span part="icon" class="alert__icon alert__icon--${this.icon}" aria-hidden="true">
        <svg
          viewBox="0 0 52 52"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle class="alert__ring" pathLength="1" cx="26" cy="26" r="24"></circle>
          ${GLYPHS[this.icon]}
        </svg>
      </span>
    `;
  }

  override render() {
    const withCancel = this.mode !== 'alert';
    const confirmFocus = this.mode !== 'prompt' && !this.destructive;
    const cancelFocus = this.mode !== 'prompt' && this.destructive;

    return html`
      <aui-modal
        size="sm"
        dialog-role="alertdialog"
        no-close-button
        .label=${this.accessibleName}
        .description=${this.message}
        .closeOnBackdrop=${this.closeOnBackdrop}
        @keydown=${this.handleKeyDown}
        @pointerover=${this.handlePointerOver}
        @pointerdown=${this.handlePointerDown}
      >
        ${this.renderIcon()}
        ${this.heading ? html`<h2 part="title" class="alert__title">${this.heading}</h2>` : nothing}
        <p
          part="message"
          class=${classMap({ alert__message: true, 'alert__message--empty': !this.message })}
        >
          ${this.message}
        </p>
        <slot></slot>
        ${
          this.mode === 'prompt'
            ? html`
                <aui-input
                  part="input"
                  class="alert__input"
                  .value=${this.inputValue}
                  .placeholder=${this.inputPlaceholder}
                  .label=${this.inputLabel || this.heading || localeStrings('alert', alertStrings).promptName}
                  autofocus
                ></aui-input>
              `
            : nothing
        }
        <div part="actions" class="alert__actions">
          ${
            withCancel
              ? html`
                  <aui-button
                    part="cancel-button"
                    variant="ghost"
                    ?autofocus=${cancelFocus}
                    @click=${this.handleCancelClick}
                    >${this.cancelText ?? localeStrings('alert', alertStrings).cancel}</aui-button
                  >
                `
              : nothing
          }
          <aui-button
            part="confirm-button"
            variant=${this.destructive ? 'danger' : 'primary'}
            ?autofocus=${confirmFocus}
            @click=${this.handleConfirmClick}
            >${this.confirmText ?? localeStrings('alert', alertStrings).confirm}</aui-button
          >
        </div>
      </aui-modal>
    `;
  }
}

// 跨微前端 / 多重載入防禦註冊
if (!customElements.get('aui-alert')) {
  customElements.define('aui-alert', AuiAlert);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-alert': AuiAlert;
  }
}
