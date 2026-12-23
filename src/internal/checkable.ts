import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import { FormControlController } from './form-control.js';
import { LightContentController } from './slot.js';

/** 交給瀏覽器保存的表單狀態（返回上一頁、還原分頁時填回）：與提交的值分開，未勾選也要能還原 */
const STATE_CHECKED = 'checked';
const STATE_UNCHECKED = 'unchecked';

/**
 * 預設 slot 是否有文字或元素。退回方案放在 light DOM 的隱藏 input 不算內容
 * （否則會被當成文字而蓋掉 `label` 提供的無障礙名稱）
 */
function hasText(host: Element): boolean {
  for (const node of host.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.textContent?.trim()) return true;
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const element = node as Element;
      if (!element.hasAttribute('slot') && !element.matches('input[type="hidden"]')) return true;
    }
  }
  return false;
}

/**
 * 勾選類表單控制項的共用基底（`<aui-switch>`、`<aui-checkbox>`）。
 *
 * 內部是一個原生 `<input type="checkbox">`（鍵盤操作、焦點、驗證訊息都交給它），外層以 `<label>` 包住
 * 指示圖形與預設 slot 的文字，點擊文字即可切換。為 form-associated custom element：勾選時以 `value`
 * 提交、未勾選不提交，支援 `required`、`form.reset()` 與 `<fieldset disabled>`；
 * 不支援 ElementInternals 時退回以 light DOM 隱藏 input 提交。
 *
 * `checked` 屬性是預設狀態（`defaultChecked`），`checked` property 是目前狀態，與原生 checkbox 相同：
 * 使用者或程式改動後，屬性的變更不再覆寫目前狀態，`form.reset()` 還原為屬性的值。
 *
 * 子類別提供指示圖形（`renderIndicator()`）與自己的樣式，必要時覆寫 `controlRole`、`mixed`。
 */
export abstract class CheckableElement extends LitElement {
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
    // 文字由 slot 放入：框架的文字綁定不會觸發 slotchange，改以觀察 light DOM 決定是否顯示文字區與無障礙名稱
    new LightContentController(this);
    // 驗證未通過時瀏覽器在 host 上分派 invalid（不冒泡）
    this.addEventListener('invalid', this.handleInvalid);
    // 對 host 本身的啟動（外部 <label for>、el.click()）轉給內部控制項，與原生 checkbox 一樣會切換
    this.addEventListener('click', this.handleHostClick);
  }

  private currentChecked = false;

  /** 對應原生的 dirty checkedness：改動後 `checked` 屬性的變更不再覆寫目前狀態；`form.reset()` 時清除 */
  private dirty = false;

  private customValidityMessage = '';

  @query('.control')
  private control?: HTMLInputElement;

  /** 由所屬 `<fieldset disabled>` 或自身 disabled 屬性決定的表單停用狀態 */
  @state()
  private formDisabled = false;

  /** 曾被驗證擋下且尚未通過（見 handleInvalid） */
  @state()
  private userInvalid = false;

  /**
   * 目前是否勾選。以程式設定後，`checked` 屬性的變更不再覆寫（與原生 checkbox 相同）
   */
  @property({ attribute: false })
  get checked(): boolean {
    return this.currentChecked;
  }

  set checked(next: boolean) {
    this.dirty = true;
    this.applyChecked(next);
  }

  /**
   * 預設是否勾選，對應 HTML 的 `checked` 屬性；`form.reset()` 時還原為此值
   */
  @property({ type: Boolean, attribute: 'checked' })
  defaultChecked = false;

  /**
   * 表單欄位名稱（提交時的鍵）
   */
  @property({ type: String, reflect: true })
  name = '';

  /**
   * 勾選時隨表單提交的值（未勾選時不提交）
   */
  @property({ type: String })
  value = 'on';

  /**
   * 無障礙名稱（僅供螢幕閱讀器，不顯示）：沒有以預設 slot 放入文字時使用；有文字時名稱來自文字，
   * 此值改為無障礙描述的一部分。置於 `<aui-field>` 內時由 field 的標題自動帶入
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
   * 是否必須勾選（未勾選時阻擋表單提交）
   */
  @property({ type: Boolean, reflect: true })
  required = false;

  /**
   * 是否以錯誤狀態呈現（紅色邊框並輸出 aria-invalid），用於伺服器端或自訂驗證結果
   */
  @property({ type: Boolean, reflect: true })
  invalid = false;

  /**
   * 所屬的表單（包含以 `form` 屬性指定的外部表單）
   */
  get form(): HTMLFormElement | null {
    return this.formControl.form;
  }

  /**
   * 驗證狀態（首次渲染前，於不支援 ElementInternals 的環境為 undefined）
   */
  get validity(): ValidityState | undefined {
    return this.formControl.internals?.validity ?? this.control?.validity;
  }

  /**
   * 驗證失敗時的提示訊息
   */
  get validationMessage(): string {
    return this.formControl.internals?.validationMessage ?? this.control?.validationMessage ?? '';
  }

  /**
   * 是否參與表單驗證（停用時為 false）
   */
  get willValidate(): boolean {
    return this.formControl.internals?.willValidate ?? this.control?.willValidate ?? false;
  }

  /**
   * 檢查是否通過驗證（失敗時分派 invalid 事件）
   */
  checkValidity(): boolean {
    return this.formControl.internals?.checkValidity() ?? this.control?.checkValidity() ?? true;
  }

  /**
   * 檢查是否通過驗證，失敗時於控制項旁顯示瀏覽器原生提示
   */
  reportValidity(): boolean {
    return this.formControl.internals?.reportValidity() ?? this.control?.reportValidity() ?? true;
  }

  /**
   * 設定自訂驗證錯誤訊息；傳入空字串即清除
   */
  setCustomValidity(message: string): void {
    this.customValidityMessage = message;
    this.syncValidity();
  }

  /** @internal 表單 reset 時還原為預設狀態 */
  formResetCallback(): void {
    this.dirty = false;
    this.userInvalid = false;
    this.applyChecked(this.defaultChecked);
  }

  /** @internal 自身 disabled 屬性或所屬 `<fieldset disabled>` 改變時由瀏覽器呼叫 */
  formDisabledCallback(disabled: boolean): void {
    this.formDisabled = disabled;
  }

  /** @internal 瀏覽器還原表單狀態（返回上一頁）時呼叫 */
  formStateRestoreCallback(restored: string | File | FormData | null): void {
    if (restored === STATE_CHECKED || restored === STATE_UNCHECKED) {
      this.checked = restored === STATE_CHECKED;
    }
  }

  /** 內部 `<input>` 的 role；未指定時為原生的 checkbox */
  protected readonly controlRole?: string;

  /** 是否為「部分選取」狀態（`<aui-checkbox indeterminate>`） */
  protected get mixed(): boolean {
    return false;
  }

  /** 使用者操作後呼叫：子類別清除只屬於自己的狀態（如 indeterminate） */
  protected userToggled(): void {}

  /** 指示圖形（開關軌道、核取方塊），畫在內部 `<input>` 的下方 */
  protected abstract renderIndicator(): TemplateResult;

  protected get isDisabled(): boolean {
    return this.disabled || this.formDisabled;
  }

  /** 更新目前狀態並同步表單值（同步執行，事件監聽者讀取 FormData 時即為最新值） */
  private applyChecked(next: boolean): void {
    const previous = this.currentChecked;
    this.currentChecked = Boolean(next);
    this.syncFormValue();
    // 驗證以內部控制項為準：先把狀態寫入控制項再同步，設定 checked 後立刻 checkValidity() 才是最新結果
    const control = this.control;
    if (control && control.checked !== this.currentChecked) control.checked = this.currentChecked;
    this.syncValidity();
    this.requestUpdate('checked', previous);
  }

  /** 勾選時提交 `value`，未勾選不提交；保存的狀態另外記錄是否勾選 */
  private syncFormValue(): void {
    this.formControl.setValue(
      this.currentChecked ? this.value : null,
      true,
      this.currentChecked ? STATE_CHECKED : STATE_UNCHECKED,
    );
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

  /** 來自 Shadow DOM 內部的點擊（文字、指示圖形、控制項）已由 <label> 處理，只轉送目標是 host 本身的點擊 */
  private handleHostClick = (event: MouseEvent) => {
    if (event.composedPath()[0] !== this || event.defaultPrevented) return;
    this.control?.click();
  };

  /** 原生 input 具 composed、會穿出 Shadow DOM：只需在外部監聽者執行前更新狀態 */
  private handleInput = (event: Event) => {
    this.userToggled();
    this.checked = (event.target as HTMLInputElement).checked;
  };

  /** 原生 change 不具 composed、不會穿出 Shadow DOM，須於 host 重新分派 */
  private handleChange = (event: Event) => {
    this.checked = (event.target as HTMLInputElement).checked;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  };

  override willUpdate(changed: PropertyValues<this>): void {
    // 未被改動前，狀態跟隨預設值（與原生 checkbox 的 checked 屬性相同）
    if (changed.has('defaultChecked') && !this.dirty) {
      this.applyChecked(this.defaultChecked);
    } else if (changed.has('value')) {
      this.syncFormValue();
    }
  }

  override updated(): void {
    this.syncValidity();
  }

  override render() {
    const isDisabled = this.isDisabled;
    const isInvalid = this.invalid || this.userInvalid;
    const labelled = hasText(this);
    // 有文字時名稱來自文字；label（如 <aui-field> 的標題）改為描述的一部分，才不會沒有任何地方播報
    const context = labelled && this.label ? this.label : '';
    const describedBy = [context && 'context', this.description && 'description']
      .filter(Boolean)
      .join(' ');
    const classes = classMap({
      base: true,
      'base--checked': this.checked,
      'base--mixed': this.mixed,
      'base--disabled': isDisabled,
      'base--invalid': isInvalid,
    });

    return html`
      <label part="base" class=${classes}>
        <span class="box">
          <input
            id="control"
            part="control"
            class="control"
            type="checkbox"
            role=${ifDefined(this.controlRole)}
            .checked=${live(this.checked)}
            .indeterminate=${this.mixed}
            aria-label=${ifDefined(!labelled && this.label ? this.label : undefined)}
            aria-describedby=${ifDefined(describedBy || undefined)}
            aria-invalid=${ifDefined(isInvalid ? 'true' : undefined)}
            ?disabled=${isDisabled}
            ?required=${this.required}
            @input=${this.handleInput}
            @change=${this.handleChange}
            @invalid=${this.handleInvalid}
          />
          ${this.renderIndicator()}
        </span>
        <span part="label" class="label" ?hidden=${!labelled}><slot></slot></span>
      </label>
      ${context ? html`<span id="context" class="sr-only">${context}</span>` : nothing}
      ${
        this.description
          ? html`<span id="description" class="sr-only">${this.description}</span>`
          : nothing
      }
    `;
  }
}
