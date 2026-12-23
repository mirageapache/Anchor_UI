import type { ReactiveController, ReactiveControllerHost } from 'lit';

/** 以原生驗證為準的內部控制項 */
export type NativeControl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

/**
 * 以 Shadow DOM 內的原生控制項為唯一驗證來源（Input、Select、Switch / Checkbox 共用）：
 *
 * - 內建驗證（`required`、`min`…）與 `setCustomValidity()` 都由原生控制項計算，再鏡像至 ElementInternals；
 *   不支援 ElementInternals 的環境（見 attachFormInternals）直接讀原生控制項。
 * - 驗證未通過（表單送出被擋下、`checkValidity()` / `reportValidity()`）後以錯誤狀態呈現（`shown`），
 *   直到通過驗證或表單重設：內部控制項沒有表單擁有者，送出失敗時不會符合 `:user-invalid`。
 *
 * 每次更新後自動同步；在更新之外改變控制項（同步寫入值、勾選狀態）後須呼叫 `sync()`，
 * 之後立刻讀取的驗證結果才是最新的。內部控制項的 `invalid` 事件要接到 `markInvalid`。
 */
export class NativeValidityController implements ReactiveController {
  private customMessage = '';
  private invalidShown = false;

  constructor(
    private readonly host: ReactiveControllerHost & HTMLElement,
    private readonly internals: ElementInternals | null,
    private readonly getControl: () => NativeControl | null | undefined,
  ) {
    host.addController(this);
    // 驗證未通過時瀏覽器在 host 上分派 invalid（不冒泡）
    host.addEventListener('invalid', this.markInvalid);
  }

  /** 是否以錯誤狀態呈現（曾被驗證擋下且尚未通過） */
  get shown(): boolean {
    return this.invalidShown;
  }

  get validity(): ValidityState | undefined {
    return this.internals?.validity ?? this.getControl()?.validity;
  }

  get validationMessage(): string {
    return this.internals?.validationMessage ?? this.getControl()?.validationMessage ?? '';
  }

  get willValidate(): boolean {
    return this.internals?.willValidate ?? this.getControl()?.willValidate ?? false;
  }

  checkValidity(): boolean {
    this.sync();
    return this.internals?.checkValidity() ?? this.getControl()?.checkValidity() ?? true;
  }

  reportValidity(): boolean {
    this.sync();
    return this.internals?.reportValidity() ?? this.getControl()?.reportValidity() ?? true;
  }

  setCustomValidity(message: string): void {
    this.customMessage = message;
    this.sync();
  }

  /** 表單重設：清除錯誤狀態 */
  reset(): void {
    this.setShown(false);
  }

  /** 驗證未通過（host 或內部控制項的 invalid 事件）：以錯誤狀態呈現 */
  readonly markInvalid = (): void => {
    this.setShown(true);
  };

  /** 把自訂訊息寫入原生控制項，再把它的驗證結果鏡像至 ElementInternals */
  sync(): void {
    const control = this.getControl();
    if (!control) return;
    control.setCustomValidity(this.customMessage);
    const valid = control.validity.valid || !control.willValidate;
    if (valid) this.setShown(false);
    if (!this.internals) return;
    if (valid) this.internals.setValidity({});
    else this.internals.setValidity(control.validity, control.validationMessage, control);
  }

  hostUpdated(): void {
    this.sync();
  }

  private setShown(next: boolean): void {
    if (this.invalidShown === next) return;
    this.invalidShown = next;
    this.host.requestUpdate();
  }
}
