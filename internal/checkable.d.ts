import { LitElement, PropertyValues, TemplateResult } from 'lit';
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
export declare abstract class CheckableElement extends LitElement {
    static shadowRootOptions: ShadowRootInit;
    /** 宣告為 form-associated custom element，透過 ElementInternals 參與表單 */
    static formAssociated: boolean;
    /** 表單參與（ElementInternals 或隱藏 input 退回方案） */
    private readonly formControl;
    /** 驗證以內部的原生控制項為準，鏡像至 ElementInternals */
    private readonly validation;
    constructor();
    private currentChecked;
    /** 對應原生的 dirty checkedness：改動後 `checked` 屬性的變更不再覆寫目前狀態；`form.reset()` 時清除 */
    private dirty;
    private control?;
    /** 由所屬 `<fieldset disabled>` 或自身 disabled 屬性決定的表單停用狀態 */
    private formDisabled;
    /**
     * 目前是否勾選。以程式設定後，`checked` 屬性的變更不再覆寫（與原生 checkbox 相同）
     */
    get checked(): boolean;
    set checked(next: boolean);
    /**
     * 預設是否勾選，對應 HTML 的 `checked` 屬性；`form.reset()` 時還原為此值
     */
    defaultChecked: boolean;
    /**
     * 表單欄位名稱（提交時的鍵）
     */
    name: string;
    /**
     * 勾選時隨表單提交的值（未勾選時不提交）
     */
    value: string;
    /**
     * 無障礙名稱（僅供螢幕閱讀器，不顯示）：沒有以預設 slot 放入文字時使用；有文字時名稱來自文字，
     * 此值改為無障礙描述的一部分。置於 `<aui-field>` 內時由 field 的標題自動帶入
     */
    label: string;
    /**
     * 無障礙描述（僅供螢幕閱讀器，不顯示）；置於 `<aui-field>` 內時由 field 的描述自動帶入
     */
    description: string;
    /**
     * 是否處於停用狀態（不可聚焦、不隨表單提交）
     */
    disabled: boolean;
    /**
     * 是否必須勾選（未勾選時阻擋表單提交）
     */
    required: boolean;
    /**
     * 是否以錯誤狀態呈現（紅色邊框並輸出 aria-invalid），用於伺服器端或自訂驗證結果
     */
    invalid: boolean;
    /**
     * 所屬的表單（包含以 `form` 屬性指定的外部表單）
     */
    get form(): HTMLFormElement | null;
    /**
     * 驗證狀態（首次渲染前，於不支援 ElementInternals 的環境為 undefined）
     */
    get validity(): ValidityState | undefined;
    /**
     * 驗證失敗時的提示訊息
     */
    get validationMessage(): string;
    /**
     * 是否參與表單驗證（停用時為 false）
     */
    get willValidate(): boolean;
    /**
     * 檢查是否通過驗證（失敗時分派 invalid 事件）
     */
    checkValidity(): boolean;
    /**
     * 檢查是否通過驗證，失敗時於控制項旁顯示瀏覽器原生提示
     */
    reportValidity(): boolean;
    /**
     * 設定自訂驗證錯誤訊息；傳入空字串即清除
     */
    setCustomValidity(message: string): void;
    /** @internal 表單 reset 時還原為預設狀態 */
    formResetCallback(): void;
    /** @internal 自身 disabled 屬性或所屬 `<fieldset disabled>` 改變時由瀏覽器呼叫 */
    formDisabledCallback(disabled: boolean): void;
    /** @internal 瀏覽器還原表單狀態（返回上一頁）時呼叫 */
    formStateRestoreCallback(restored: string | File | FormData | null): void;
    /** 內部 `<input>` 的 role；未指定時為原生的 checkbox */
    protected readonly controlRole?: string;
    /** 是否為「部分選取」狀態（`<aui-checkbox indeterminate>`） */
    protected get mixed(): boolean;
    /** 使用者操作後呼叫：子類別清除只屬於自己的狀態（如 indeterminate） */
    protected userToggled(): void;
    /** 指示圖形（開關軌道、核取方塊），畫在內部 `<input>` 的下方 */
    protected abstract renderIndicator(): TemplateResult;
    protected get isDisabled(): boolean;
    /** 更新目前狀態並同步表單值（同步執行，事件監聽者讀取 FormData 時即為最新值） */
    private applyChecked;
    /** 勾選時提交 `value`，未勾選不提交；保存的狀態另外記錄是否勾選 */
    private syncFormValue;
    /** 來自 Shadow DOM 內部的點擊（文字、指示圖形、控制項）已由 <label> 處理，只轉送目標是 host 本身的點擊 */
    private handleHostClick;
    /** 原生 input 具 composed、會穿出 Shadow DOM：只需在外部監聽者執行前更新狀態 */
    private handleInput;
    /** 原生 change 不具 composed、不會穿出 Shadow DOM，須於 host 重新分派 */
    private handleChange;
    willUpdate(changed: PropertyValues<this>): void;
    render(): TemplateResult<1>;
}
//# sourceMappingURL=checkable.d.ts.map