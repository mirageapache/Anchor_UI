import { LitElement, html, nothing, type PropertyValues } from 'lit';
import {
  formatMessage,
  localeStrings,
  legacyTemplate,
  LocaleController,
} from '../../internal/locale.js';
import { fieldStrings } from '../../locales/zh-tw.js';
import { property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { fieldStyles } from './field.styles.js';
import type { AuiIconButton } from '../icon-button/icon-button.js';
import type { AuiInput } from '../input/input.js';
import type { AuiOutput } from '../output/output.js';
import type { AuiSegmented } from '../segmented/segmented.js';
import type { AuiSwitch } from '../switch/switch.js';
import type { AuiCheckbox } from '../checkbox/checkbox.js';
import type { AuiSelect } from '../select/select.js';
import '../icon-button/index.js';

/** 可置於欄位內、接收標題與描述的控制項 */
type FieldControl = AuiInput | AuiOutput | AuiSegmented | AuiSwitch | AuiCheckbox | AuiSelect;

const CONTROL_TAGS = new Set([
  'aui-input',
  'aui-output',
  'aui-segmented',
  'aui-switch',
  'aui-checkbox',
  'aui-select',
]);

const CHECKABLE_TAGS = new Set(['aui-switch', 'aui-checkbox']);

/** 自訂元素是否已定義（不使用 :defined：happy-dom 等環境不支援這個選擇器） */
const isUpgraded = (element: Element): boolean =>
  customElements.get(element.localName) !== undefined;

/**
 * 是否被外層的 `<fieldset disabled>` 停用（第一個 `<legend>` 內的控制項不受影響，與原生規則相同）。
 * 不使用 `:disabled`：不支援表單關聯自訂元素的環境中它不會符合
 */
function inDisabledFieldset(control: Element): boolean {
  for (
    let fieldset = control.closest('fieldset');
    fieldset;
    fieldset = fieldset.parentElement?.closest('fieldset') ?? null
  ) {
    if (!fieldset.disabled) continue;
    const legend = fieldset.querySelector(':scope > legend');
    if (!legend?.contains(control)) return true;
  }
  return false;
}

const isInput = (control: FieldControl | null): control is AuiInput =>
  control?.localName === 'aui-input';

/**
 * Anchor UI — Field 元件 (`<aui-field>`)
 *
 * 表單欄位容器：上方標題列（左側標題、右側快捷複製／清除按鈕），下方為控制項與次要描述。
 * 控制項為直接子層的 `<aui-input>`、`<aui-output>`、`<aui-segmented>`、`<aui-select>`、`<aui-switch>` 或 `<aui-checkbox>`：標題與描述會傳入控制項，
 * 由其在自身 Shadow DOM 內完成無障礙關聯（IDREF 無法跨 Shadow DOM 邊界）；
 * 畫面上的標題與描述因此對輔助科技隱藏，避免重複朗讀。點擊標題會聚焦控制項。
 *
 * 欄位只註冊自己渲染的 `<aui-icon-button>`；控制項請另行載入（`@anchor-ui/core/input`、`@anchor-ui/core/output`、`@anchor-ui/core/segmented`、
 * `@anchor-ui/core/select`、`@anchor-ui/core/switch`、`@anchor-ui/core/checkbox`）。
 *
 * @element aui-field
 *
 * @slot - 欄位控制項，須為直接子層的 `<aui-input>`、`<aui-output>`、`<aui-segmented>`、`<aui-select>`、`<aui-switch>` 或 `<aui-checkbox>`
 * @slot actions - 標題列右側的自訂操作鈕（排在內建複製／清除鈕之前）
 *
 * @csspart head - 標題列容器
 * @csspart label - 標題文字
 * @csspart actions - 操作鈕容器
 * @csspart copy-button - 內建複製鈕（`<aui-icon-button>`）
 * @csspart clear-button - 內建清除鈕（`<aui-icon-button>`）
 * @csspart description - 次要描述文字
 *
 * @cssprop [--aui-field-label-text-transform=uppercase] - 標題的大小寫轉換；中文或中英混排的介面可設為 `none`（設在 `:root` 即整站套用）
 * @cssprop [--aui-field-label-letter-spacing=0.04em] - 標題的字距；中文標題可設為 `normal`
 *
 * @fires {CustomEvent<CopyDetail>} aui-copy - 複製鈕成功複製控制項內容時觸發（來自內建 `<aui-icon-button>`）
 * @fires {CustomEvent<CopyErrorDetail>} aui-copy-error - 複製失敗或控制項為空時觸發（來自內建 `<aui-icon-button>`）
 */
export class AuiField extends LitElement {
  static override styles = fieldStyles;

  constructor() {
    super();
    // 依 <html lang> 與 registerLocale() 更新內建文字
    new LocaleController(this);
  }

  /**
   * 欄位標題（同時作為控制項的無障礙名稱）
   */
  @property({ type: String })
  label = '';

  /**
   * 次要描述（同時作為控制項的無障礙描述）
   */
  @property({ type: String })
  description = '';

  /**
   * 是否顯示複製鈕（複製控制項目前的值）。控制項是 `<aui-switch>` / `<aui-checkbox>` 時沒有可複製的內容，不顯示
   */
  @property({ type: Boolean, reflect: true })
  copyable = false;

  /**
   * 是否顯示清除鈕（清空輸入框並分派 input / change）；
   * 輸入框停用、唯讀，或控制項不是 `<aui-input>` 時停用
   */
  @property({ type: Boolean, reflect: true })
  clearable = false;

  /**
   * 複製鈕的名稱；可含 `{label}`（欄位標題）調整語序，不含時接在標題之前（如「複製 輸出」）。
   * 未設定時使用訊息表（預設「複製 {label}」）
   */
  @property({ type: String, attribute: 'copy-label' })
  copyLabel?: string;

  /**
   * 複製成功後短暫顯示的提示文字；未設定時使用訊息表（預設「已複製！」）
   */
  @property({ type: String, attribute: 'copied-label' })
  copiedLabel?: string;

  /**
   * 清除鈕的提示文字，名稱為它接上欄位的標題（如「清除 關鍵字」）。
   * 未設定時使用訊息表（提示「清除」、名稱「清除 {label}」）
   */
  @property({ type: String, attribute: 'clear-label' })
  clearLabel?: string;

  /** 目前關聯的控制項 */
  @state()
  private control: FieldControl | null = null;

  /** 清除鈕是否停用 */
  @state()
  private clearDisabled = true;

  @state()
  private hasSlottedActions = false;

  /** 觀察輸入框的 disabled / readonly 屬性，同步清除鈕狀態 */
  private readonly controlObserver = new MutationObserver(() => this.syncClearDisabled());

  override connectedCallback(): void {
    super.connectedCallback();
    if (this.control) {
      this.observeControl(this.control);
      // 斷開期間的屬性變化不會被觀察到，重新連接時補同步一次
      this.syncClearDisabled();
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.controlObserver.disconnect();
  }

  private observeControl(control: FieldControl): void {
    const options = { attributes: true, attributeFilter: ['disabled', 'readonly'] };
    this.controlObserver.observe(control, options);
    // 外層的 <fieldset disabled> 也會停用輸入框，但輸入框本身的屬性不會變：一併觀察各層 fieldset
    for (
      let fieldset = control.closest('fieldset');
      fieldset;
      fieldset = fieldset.parentElement?.closest('fieldset') ?? null
    ) {
      this.controlObserver.observe(fieldset, options);
    }
    // 控制項比欄位晚定義（元件分開載入）：升級前讀不到 disabled / readOnly，升級後再同步一次
    if (!isUpgraded(control)) {
      void customElements.whenDefined(control.localName).then(() => {
        if (this.control === control) this.syncClearDisabled();
      });
    }
  }

  private syncClearDisabled(): void {
    const control = this.control;
    this.clearDisabled =
      !isInput(control) ||
      !isUpgraded(control) ||
      control.disabled ||
      inDisabledFieldset(control) ||
      control.readOnly;
  }

  /** 從預設 slot 的元素中找出控制項並建立關聯 */
  private linkControl(candidates: Element[]): void {
    const next =
      candidates.find((el): el is FieldControl => CONTROL_TAGS.has(el.localName)) ?? null;
    if (next === this.control) return;

    // 控制項移出欄位時，撤回由欄位帶入的標題與描述
    const previous = this.control;
    if (previous) {
      if (this.label && previous.label === this.label) previous.label = '';
      if (this.description && previous.description === this.description) {
        previous.description = '';
      }
    }

    this.controlObserver.disconnect();
    this.control = next;
    if (next) this.observeControl(next);
    this.syncClearDisabled();
  }

  private handleDefaultSlotChange = (event: Event) => {
    this.linkControl((event.target as HTMLSlotElement).assignedElements({ flatten: true }));
  };

  private handleActionsSlotChange = (event: Event) => {
    this.hasSlottedActions = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  };

  override willUpdate(): void {
    // 首次渲染前直接由子元素建立關聯：不依賴首次 slotchange（部分環境如 happy-dom 不會分派），
    // 也避免渲染後才改變狀態而多一次更新
    if (!this.hasUpdated) {
      const children = [...this.children];
      this.hasSlottedActions = children.some((el) => el.slot === 'actions');
      this.linkControl(children.filter((el) => !el.slot));
    }
  }

  private handleLabelClick = () => {
    this.control?.focus();
  };

  /** 於點擊當下讀取控制項的值，避免以程式設定 value 後複製到舊內容 */
  private handleCopy = (event: Event) => {
    const button = event.currentTarget as AuiIconButton;
    button.copyValue = this.control?.value ?? '';
    void button.copy();
  };

  private handleClear = () => {
    const control = this.control;
    if (!isInput(control)) return;
    control.clear();
    control.focus();
  };

  override updated(changed: PropertyValues): void {
    const control = this.control;
    if (!control) return;
    this.pushText(control, 'label', changed);
    this.pushText(control, 'description', changed);
  }

  /**
   * 把欄位的標題或描述傳入控制項。欄位沒有設定時不覆寫控制項自己的值（例如 `<aui-input label="…">`）；
   * 欄位的值被清空時，只撤回先前由欄位帶入、且未被改動的值
   */
  private pushText(
    control: FieldControl,
    key: 'label' | 'description',
    changed: PropertyValues,
  ): void {
    if (!changed.has('control') && !changed.has(key)) return;
    const value = this[key];
    const previous = changed.get(key) as string | undefined;
    if (value) control[key] = value;
    else if (previous && control[key] === previous) control[key] = '';
  }

  override render() {
    // 只有在標題與描述確實已傳入控制項時，才對輔助科技隱藏畫面上的文字
    const hiddenFromAt = this.control ? 'true' : undefined;
    // 開關、核取方塊的值是提交用的 value（預設 on），不是畫面上的內容：不提供複製。
    // 直接看 light DOM：控制項要等 slotchange 才會建立關聯，第一次渲染時還沒有
    const copyable =
      this.copyable && ![...this.children].some((child) => CHECKABLE_TAGS.has(child.localName));
    const hasHead = Boolean(this.label) || copyable || this.clearable || this.hasSlottedActions;
    const strings = localeStrings('field', fieldStrings);
    // 名稱以樣板組成（{label} 為欄位標題），讓其他語言可以調整語序；沒有標題時去掉多餘的空白
    const named = (template: string) => formatMessage(template, { label: this.label ?? '' }).trim();
    const copyName = named(legacyTemplate(this.copyLabel || strings.copy, 'label', 'prefix', ' '));
    const clearName = named(
      legacyTemplate(this.clearLabel || strings.clearName, 'label', 'prefix', ' '),
    );

    return html`
      <div part="head" class=${classMap({ field__head: true, 'field__head--empty': !hasHead })}>
        ${
          this.label
            ? html`
                <span
                  part="label"
                  class="field__label"
                  aria-hidden=${ifDefined(hiddenFromAt)}
                  @click=${this.handleLabelClick}
                  >${this.label}</span
                >
              `
            : nothing
        }
        <div part="actions" class="field__actions">
          <slot name="actions" @slotchange=${this.handleActionsSlotChange}></slot>
          ${
            copyable
              ? html`
                  <aui-icon-button
                    part="copy-button"
                    preset="copy"
                    action="custom"
                    label=${copyName}
                    success-tooltip=${this.copiedLabel || strings.copied}
                    @click=${this.handleCopy}
                  ></aui-icon-button>
                `
              : nothing
          }
          ${
            this.clearable
              ? html`
                  <aui-icon-button
                    part="clear-button"
                    preset="close"
                    tooltip=${this.clearLabel || strings.clear}
                    label=${clearName}
                    ?disabled=${this.clearDisabled}
                    @click=${this.handleClear}
                  ></aui-icon-button>
                `
              : nothing
          }
        </div>
      </div>
      <slot @slotchange=${this.handleDefaultSlotChange}></slot>
      ${
        this.description
          ? html`
              <div
                part="description"
                class="field__description"
                aria-hidden=${ifDefined(hiddenFromAt)}
              >
                ${this.description}
              </div>
            `
          : nothing
      }
    `;
  }
}

// 跨微前端 / 多重載入防禦註冊
if (!customElements.get('aui-field')) {
  customElements.define('aui-field', AuiField);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-field': AuiField;
  }
}
