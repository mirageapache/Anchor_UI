import { LitElement, PropertyValues } from 'lit';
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
export declare class AuiSelect extends LitElement {
    static styles: import('lit').CSSResult;
    static shadowRootOptions: ShadowRootInit;
    /** 宣告為 form-associated custom element，透過 ElementInternals 參與表單 */
    static formAssociated: boolean;
    /** 表單參與（ElementInternals 或隱藏 input 退回方案） */
    private readonly formControl;
    /** 驗證以內部的原生控制項為準，鏡像至 ElementInternals */
    private readonly validation;
    /** 指定的值；null 代表沒有指定，由內部 `<select>` 依原生規則決定（selected 屬性或第一個選項） */
    private desired;
    /** 對應原生的 dirty value：改動後 `value` 屬性的變更不再覆寫目前的值；`form.reset()` 時清除 */
    private dirty;
    /** 是否已複製過選項（第一次複製時由內部控制項決定預設的選取） */
    private hasSynced;
    /** 選項在 light DOM：增減、文字與屬性變更時重新複製 */
    private readonly optionObserver;
    private control?;
    /** 由所屬 `<fieldset disabled>` 或自身 disabled 屬性決定的表單停用狀態 */
    private formDisabled;
    /**
     * 目前的值（選取選項的 `value`）。設定的值沒有對應的選項時不選取任何選項（也不提交），
     * 之後加入對應的選項即自動選取（選項由框架稍後才渲染時也能正確顯示）。
     * 這段期間 `value` 仍是設定的值（原生 `<select>` 為空字串），是否真的選取了選項請看 `selectedIndex`
     */
    get value(): string;
    set value(next: string);
    /**
     * 預設值，對應 HTML 的 `value` 屬性；`form.reset()` 時還原為此值
     */
    defaultValue?: string;
    /**
     * 表單欄位名稱（提交時的鍵）
     */
    name: string;
    /**
     * 尚未選擇時顯示的提示文字：以一個值為空字串、不可選取的選項呈現，搭配 `required` 即為「必須選一個」
     */
    placeholder: string;
    /**
     * 無障礙名稱（僅供螢幕閱讀器，不顯示）；置於 `<aui-field>` 內時由 field 的標題自動帶入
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
     * 是否必須選擇（值為空字串時阻擋表單提交）
     */
    required: boolean;
    /**
     * 是否以錯誤狀態呈現（紅色邊框並輸出 aria-invalid），用於伺服器端或自訂驗證結果
     */
    invalid: boolean;
    /** 所屬的表單（包含以 `form` 屬性指定的外部表單） */
    get form(): HTMLFormElement | null;
    /** 目前選取選項的索引；沒有選取時為 -1（有 `placeholder` 時不計入提示選項） */
    get selectedIndex(): number;
    /** 驗證狀態（與內部 `<select>` 相同，含 `setCustomValidity()` 的自訂錯誤） */
    get validity(): ValidityState | undefined;
    /** 驗證訊息（瀏覽器的原生訊息，或 `setCustomValidity()` 設定的訊息） */
    get validationMessage(): string;
    /** 是否會參與驗證（停用時不會） */
    get willValidate(): boolean;
    /** 檢查是否通過驗證；未通過時分派 `invalid` 事件並以錯誤狀態呈現 */
    checkValidity(): boolean;
    /** 檢查是否通過驗證；未通過時另外顯示瀏覽器的驗證提示 */
    reportValidity(): boolean;
    /**
     * 設定自訂驗證訊息；空字串代表清除
     */
    setCustomValidity(message: string): void;
    /** 開啟下拉選單（須由使用者操作觸發，同原生 `showPicker()`） */
    showPicker(): void;
    /** @internal 表單 reset 時還原為預設值 */
    formResetCallback(): void;
    /** @internal 自身 disabled 屬性或所屬 `<fieldset disabled>` 改變時由瀏覽器呼叫 */
    formDisabledCallback(disabled: boolean): void;
    /** @internal 瀏覽器還原表單狀態（返回上一頁）時呼叫 */
    formStateRestoreCallback(restored: string | File | FormData | null): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private get isDisabled();
    /** 設定指定的值並同步內部控制項、表單值與驗證（同步執行） */
    private applyValue;
    /** 把指定的值寫入內部 `<select>`；沒有對應的選項時不選取任何選項（有提示文字時顯示提示文字） */
    private applyToControl;
    /** 把 light DOM 的選項複製進內部 `<select>`，再套用指定的值 */
    private syncOptions;
    /**
     * 有選取的選項時提交它的值；沒有選取、或選取的是停用的選項（含提示文字）時不提交，與原生 select 相同。
     * 尚未渲染時先以指定的值提交
     */
    private syncFormValue;
    /** 原生 input 具 composed、會穿出 Shadow DOM：只需在外部監聽者執行前更新值 */
    private handleInput;
    /** 原生 change 不具 composed、不會穿出 Shadow DOM，須於 host 重新分派 */
    private handleChange;
    willUpdate(changed: PropertyValues<this>): void;
    firstUpdated(): void;
    updated(changed: PropertyValues<this>): void;
    render(): import('lit').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'aui-select': AuiSelect;
    }
}
//# sourceMappingURL=select.d.ts.map