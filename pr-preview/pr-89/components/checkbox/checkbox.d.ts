import { CheckableElement } from '../../internal/checkable.js';
/**
 * Anchor UI — Checkbox 元件 (`<aui-checkbox>`)
 *
 * 核取方塊：隨表單送出的勾選項目（同意條款、多選清單）。立即生效的開／關設定請用 `<aui-switch>`。
 * 內部是原生 checkbox：Space 切換，點擊預設 slot 的文字也會切換。
 * `indeterminate` 為「部分選取」（如全選方塊在只選了部分項目時）：只影響外觀與播報，不影響 `checked` 與提交的值，
 * 使用者點擊後自動清除；與原生 checkbox 相同，`form.reset()` 與程式設定 `checked` 都不會改變它。
 *
 * 為 form-associated custom element：勾選時以 `value`（預設 `on`）提交、未勾選不提交，
 * 支援 `required`、`form.reset()` 與 `<fieldset disabled>`；不支援 ElementInternals 時退回以 light DOM 隱藏 input 提交。
 * 使用者切換時於 host 分派 `input` 與 `change`，觸發時 `checked` 已更新。
 *
 * 框架綁定的是 `checked` 而不是 `value`：Vue 用 `:checked` 加 `@change`（`v-model` 綁的是 `value`，不適用），
 * Angular 用 `[checked]` 加 `(change)`。
 *
 * @element aui-checkbox
 *
 * @slot - 方塊旁的文字（即無障礙名稱）；不放文字時請設定 `label`
 *
 * @csspart base - 外層 `<label>`（包住方塊與文字）
 * @csspart control - 內部原生 `<input type="checkbox">`（透明地蓋在方塊上）
 * @csspart mark - 方塊（含勾選或部分選取的圖示）
 * @csspart label - 文字容器
 *
 * @fires {Event} input - 使用者切換時分派（原生事件穿出 Shadow DOM），觸發時 `checked` 已更新
 * @fires {Event} change - 使用者切換時於 `input` 之後在 host 重新分派，觸發時 `checked` 已更新
 */
export declare class AuiCheckbox extends CheckableElement {
    static styles: import('lit').CSSResult[];
    /**
     * 是否為「部分選取」：顯示橫線，螢幕閱讀器播報為「混合」。不影響 `checked`；使用者點擊後清除
     */
    indeterminate: boolean;
    protected get mixed(): boolean;
    protected userToggled(): void;
    protected renderIndicator(): import('lit').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'aui-checkbox': AuiCheckbox;
    }
}
//# sourceMappingURL=checkbox.d.ts.map