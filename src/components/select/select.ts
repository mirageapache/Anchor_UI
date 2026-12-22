import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { FormControlController } from '../../internal/form-control.js';
import { selectStyles } from './select.styles.js';

/** 會被複製進內部 `<select>` 的 light DOM 子元素 */
const OPTION_SELECTOR = ':scope > option, :scope > optgroup, :scope > hr';

/**
 * Anchor UI — Select 元件 (`<aui-select>`)
 *
 * 下拉選單：從多個選項中選一個。選項直接寫原生的 `<option>`（可用 `<optgroup>` 分組、`<hr>` 分隔）：
 *
 * ```html
 * <aui-select name="model" value="b" placeholder="請選擇模型">
 *   <option value="a">Model A</option>
 *   <option value="b">Model B</option>
 * </aui-select>
 * ```
 *
 * 內部是一個原生 `<select>`（選項會複製進去，之後的增減與文字變更自動同步），鍵盤操作、輸入字元跳到選項、
 * 行動裝置的選單與驗證訊息都是瀏覽器的行為。支援 `appearance: base-select` 的瀏覽器（Chrome / Edge 135、
 * Safari 27 起）下拉面板套用元件庫的樣式，其餘瀏覽器顯示系統原生的下拉選單。
 *
 * 為 form-associated custom element：以 `name` / `value` 參與表單提交，支援 `required`、`form.reset()` 與
 * `<fieldset disabled>`；不支援 ElementInternals 時退回以 light DOM 隱藏 input 提交。
 * 使用者選擇時於 host 分派 `input` 與 `change`，觸發時 `value` 已更新，可直接使用 `v-model`、
 * `ngModel`（加 `ngDefaultControl`）等雙向綁定。
 *
 * `value` 屬性是預設值（`defaultValue`），`value` property 是目前的值，與原生表單控制項相同。
 * 沒有設定值時與原生 `<select>` 相同：選取帶有 `selected` 的選項，否則第一個選項（有 `placeholder` 時為提示文字）。
 *
 * @element aui-select
 *
 * @csspart control - 內部的 `<select>`
 * @csspart icon - 右側的箭頭圖示
 *
 * @cssprop [--aui-select-padding-block=12px] - 上下內距（決定選單的高度）
 * @cssprop [--aui-select-padding-inline=14px] - 左右內距（箭頭一側另外保留圖示的空間）
 * @cssprop [--aui-select-font-size=var(--text-sm)] - 文字大小（自訂面板裡的選項也套用）
 * @cssprop [--aui-select-radius=var(--radius-md)] - 選單本體的圓角（下拉面板維持 `--radius-md`）
 * @cssprop [--aui-select-font-family=var(--font-ui)] - 字型
 * @cssprop [--aui-select-picker-max-height=320px] - 下拉面板的最大高度（僅自訂面板）
 * @cssprop [--aui-select-reserved-height] - 元件升級前（SSR）預留的高度，預設為升級後的高度；設定在元件或其祖先上，需載入 `styles.css`
 *
 * @fires {Event} input - 使用者選擇時觸發（原生事件），此時 `value` 已更新
 * @fires {Event} change - 使用者選擇時觸發，此時 `value` 已更新
 */
export class AuiSelect extends LitElement {
  static override styles = selectStyles;

  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };

  /** 宣告為 form-associated custom element，透過 ElementInternals 參與表單 */
  static formAssociated = true;

  /** 表單參與（ElementInternals 或隱藏 input 退回方案） */
  private readonly formControl = new FormControlController(this, () => this.formResetCallback());

  constructor() {
    super();
    // 驗證未通過時瀏覽器在 host 上分派 invalid（不冒泡）
    this.addEventListener('invalid', this.handleInvalid);
  }

  /** 指定的值；null 代表沒有指定，由內部 `<select>` 依原生規則決定（selected 屬性或第一個選項） */
  private desired: string | null = null;

  /** 對應原生的 dirty value：改動後 `value` 屬性的變更不再覆寫目前的值；`form.reset()` 時清除 */
  private dirty = false;

  private customValidityMessage = '';

  /** 是否已複製過選項（第一次複製時由內部控制項決定預設的選取） */
  private hasSynced = false;

  private observer?: MutationObserver;

  @query('.control')
  private control?: HTMLSelectElement;

  /** 由所屬 `<fieldset disabled>` 或自身 disabled 屬性決定的表單停用狀態 */
  @state()
  private formDisabled = false;

  /** 曾被驗證擋下且尚未通過（見 handleInvalid） */
  @state()
  private userInvalid = false;

  /**
   * 目前的值（選取選項的 `value`）。設定的值沒有對應的選項時不選取任何選項，
   * 之後加入對應的選項即自動選取（選項由框架稍後才渲染時也能正確顯示）
   */
  @property({ attribute: false })
  get value(): string {
    return this.desired ?? this.control?.value ?? '';
  }

  set value(next: string) {
    this.dirty = true;
    this.applyValue(next == null ? '' : String(next));
  }

  /**
   * 預設值，對應 HTML 的 `value` 屬性；`form.reset()` 時還原為此值
   */
  @property({ type: String, attribute: 'value' })
  defaultValue?: string;

  /**
   * 表單欄位名稱（提交時的鍵）
   */
  @property({ type: String, reflect: true })
  name = '';

  /**
   * 尚未選擇時顯示的提示文字：以一個值為空字串、不可選取的選項呈現，搭配 `required` 即為「必須選一個」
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

  /**
   * 是否處於停用狀態（不可聚焦、不隨表單提交）
   */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /**
   * 是否必須選擇（值為空字串時阻擋表單提交）
   */
  @property({ type: Boolean, reflect: true })
  required = false;

  /**
   * 是否以錯誤狀態呈現（紅色邊框並輸出 aria-invalid），用於伺服器端或自訂驗證結果
   */
  @property({ type: Boolean, reflect: true })
  invalid = false;

  /** 所屬的表單（包含以 `form` 屬性指定的外部表單） */
  get form(): HTMLFormElement | null {
    return this.formControl.form;
  }

  /** 目前選取選項的索引；沒有選取時為 -1（有 `placeholder` 時不計入提示選項） */
  get selectedIndex(): number {
    const index = this.control?.selectedIndex ?? -1;
    if (!this.placeholder) return index;
    return index <= 0 ? -1 : index - 1;
  }

  /** 驗證狀態（內部 `<select>` 的 ValidityState） */
  get validity(): ValidityState | undefined {
    return this.control?.validity;
  }

  /** 驗證訊息（瀏覽器的原生訊息，或 `setCustomValidity()` 設定的訊息） */
  get validationMessage(): string {
    return this.control?.validationMessage ?? '';
  }

  /** 是否會參與驗證（停用時不會） */
  get willValidate(): boolean {
    return this.formControl.internals?.willValidate ?? this.control?.willValidate ?? false;
  }

  /** 檢查是否通過驗證；未通過時分派 `invalid` 事件並以錯誤狀態呈現 */
  checkValidity(): boolean {
    this.syncValidity();
    return this.formControl.internals?.checkValidity() ?? this.control?.checkValidity() ?? true;
  }

  /** 檢查是否通過驗證；未通過時另外顯示瀏覽器的驗證提示 */
  reportValidity(): boolean {
    this.syncValidity();
    return this.formControl.internals?.reportValidity() ?? this.control?.reportValidity() ?? true;
  }

  /**
   * 設定自訂驗證訊息；空字串代表清除
   */
  setCustomValidity(message: string): void {
    this.customValidityMessage = message;
    this.syncValidity();
  }

  /** 開啟下拉選單（須由使用者操作觸發，同原生 `showPicker()`） */
  showPicker(): void {
    this.control?.showPicker();
  }

  /** @internal 表單 reset 時還原為預設值 */
  formResetCallback(): void {
    this.dirty = false;
    this.userInvalid = false;
    this.desired = this.defaultValue ?? null;
    // 重新複製選項：沒有指定預設值時回到帶有 selected 的選項
    this.syncOptions(false);
    this.requestUpdate();
  }

  /** @internal 自身 disabled 屬性或所屬 `<fieldset disabled>` 改變時由瀏覽器呼叫 */
  formDisabledCallback(disabled: boolean): void {
    this.formDisabled = disabled;
  }

  /** @internal 瀏覽器還原表單狀態（返回上一頁）時呼叫 */
  formStateRestoreCallback(restored: string | File | FormData | null): void {
    if (typeof restored === 'string') this.value = restored;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // 選項在 light DOM：增減、文字與屬性（value、disabled、label、selected）變更時重新複製
    this.observer ??= new MutationObserver((records) => {
      // 退回方案的隱藏 input 也是子元素（寫入它的值就是屬性變更）：只有它變動時不重建，否則會無限循環
      const isFallback = (node: Node) => node instanceof HTMLInputElement;
      const relevant = records.some((record) =>
        record.type === 'childList'
          ? [...record.addedNodes, ...record.removedNodes].some((node) => !isFallback(node))
          : // host 自己的屬性（disabled、value、label…）不是選項的變動
            record.target !== this && !isFallback(record.target),
      );
      if (relevant) this.syncOptions();
    });
    this.observer.observe(this, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['value', 'disabled', 'label', 'selected', 'hidden'],
    });
    // 分離期間的變動不會被觀察到
    if (this.hasUpdated) this.syncOptions();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.observer?.disconnect();
  }

  private get isDisabled(): boolean {
    return this.disabled || this.formDisabled;
  }

  /** 設定指定的值並同步內部控制項、表單值與驗證（同步執行） */
  private applyValue(next: string | null): void {
    this.desired = next;
    this.applyToControl();
  }

  /** 把指定的值寫入內部 `<select>`；沒有對應的選項時不選取任何選項（有提示文字時顯示提示文字） */
  private applyToControl(): void {
    const control = this.control;
    if (control && this.desired !== null) {
      control.value = this.desired;
      if (control.value !== this.desired) control.selectedIndex = this.placeholder ? 0 : -1;
    }
    // 停在提示選項（或沒有選取任何選項）時以次要文字色顯示。直接切換 class：這個狀態取決於內部控制項，
    // 使用者選擇或選項同步後才知道，不值得為它重新渲染
    control?.classList.toggle(
      'control--placeholder',
      Boolean(this.placeholder) && (control.selectedIndex <= 0 || control.value === ''),
    );
    this.syncFormValue();
    this.syncValidity();
  }

  /** 把 light DOM 的選項複製進內部 `<select>`，再套用指定的值 */
  private syncOptions(keepSelection = true): void {
    const control = this.control;
    if (!control) return;
    // 沒有指定值時，選取由內部控制項決定：重建選項後維持原本的選取（與原生 select 增減選項時相同），
    // 而不是又回到第一個選項。form.reset() 則要回到預設的選取
    const kept =
      keepSelection && this.desired === null && this.hasSynced && control.selectedIndex >= 0
        ? control.value
        : null;
    this.hasSynced = true;
    const nodes: Node[] = [];
    if (this.placeholder) {
      const option = document.createElement('option');
      option.value = '';
      option.textContent = this.placeholder;
      option.disabled = true;
      option.hidden = true;
      // 沒有指定值、也沒有選項帶 selected 時，顯示的是提示文字而不是第一個選項
      option.defaultSelected = !this.querySelector(
        ':scope > option[selected], optgroup > option[selected]',
      );
      option.className = 'placeholder';
      nodes.push(option);
    }
    for (const element of this.querySelectorAll(OPTION_SELECTOR))
      nodes.push(element.cloneNode(true));
    control.replaceChildren(...nodes);
    if (kept !== null && [...control.options].some((option) => option.value === kept)) {
      control.value = kept;
    }
    this.applyToControl();
  }

  /**
   * 有選取的選項時提交它的值；沒有選取、或選取的是停用的選項（含提示文字）時不提交，與原生 select 相同。
   * 尚未渲染時先以指定的值提交
   */
  private syncFormValue(): void {
    const control = this.control;
    if (!control) {
      this.formControl.setValue(this.desired);
      return;
    }
    const selected = control.selectedOptions[0];
    this.formControl.setValue(selected && !selected.disabled ? control.value : null);
  }

  /** 以內部原生控制項為唯一驗證來源，鏡像至 ElementInternals */
  private syncValidity(): void {
    const control = this.control;
    if (!control) return;
    control.setCustomValidity(this.customValidityMessage);
    if (control.validity.valid || !control.willValidate) this.userInvalid = false;
    const internals = this.formControl.internals;
    if (!internals) return;
    if (control.validity.valid || !control.willValidate) {
      internals.setValidity({});
    } else {
      internals.setValidity(control.validity, control.validationMessage, control);
    }
  }

  /**
   * 驗證未通過（表單送出被擋下、checkValidity() / reportValidity()）：以錯誤狀態呈現，直到通過驗證或表單重設。
   * 內部的控制項沒有表單擁有者，送出失敗時不會符合 `:user-invalid`
   */
  private handleInvalid = () => {
    this.userInvalid = true;
  };

  /** 原生 input 具 composed、會穿出 Shadow DOM：只需在外部監聽者執行前更新值 */
  private handleInput = (event: Event) => {
    this.value = (event.target as HTMLSelectElement).value;
  };

  /** 原生 change 不具 composed、不會穿出 Shadow DOM，須於 host 重新分派 */
  private handleChange = (event: Event) => {
    this.value = (event.target as HTMLSelectElement).value;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  };

  override willUpdate(changed: PropertyValues<this>): void {
    // 未被改動前，值跟隨預設值（與原生表單控制項的 value 屬性相同）
    if (changed.has('defaultValue') && !this.dirty) {
      this.desired = this.defaultValue ?? null;
    }
  }

  override firstUpdated(): void {
    this.syncOptions();
  }

  override updated(changed: PropertyValues<this>): void {
    if (changed.has('placeholder') && changed.get('placeholder') !== undefined) this.syncOptions();
    else this.applyToControl();
  }

  override render() {
    const isInvalid = this.invalid || this.userInvalid;
    const classes = classMap({ control: true, 'control--invalid': isInvalid });

    return html`
      <div class="base">
        <select
          part="control"
          class=${classes}
          aria-label=${ifDefined(this.label || undefined)}
          aria-describedby=${ifDefined(this.description ? 'description' : undefined)}
          aria-invalid=${ifDefined(isInvalid ? 'true' : undefined)}
          ?disabled=${this.isDisabled}
          ?required=${this.required}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @invalid=${this.handleInvalid}
        ></select>
        <svg
          part="icon"
          class="icon"
          viewBox="0 0 16 16"
          width="16"
          height="16"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M4 6l4 4 4-4"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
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
if (!customElements.get('aui-select')) {
  customElements.define('aui-select', AuiSelect);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-select': AuiSelect;
  }
}
