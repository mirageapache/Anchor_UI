import { LitElement } from 'lit';
/**
 * Anchor UI — Progress 元件 (`<aui-progress>`)
 *
 * 水平進度條，內部是原生 `<progress>`（輔助科技讀得到數值）。`value` 是 0 到 `max`（預設 100）之間的數字；
 * 沒有 `value`（或設定 `indeterminate`）時是不確定狀態（還不知道進度，例如上傳前的準備），會顯示滑動的區段。
 * 在 Vue 中請用 `indeterminate` 切換：把 `:value` 從數字改回 `null` 時，Vue 會先寫入 `0`。
 * 完全不知道要等多久時，通常 `<aui-spinner>` 比較合適。
 *
 * 名稱預設為訊息表的「進度」，請以 `label` 說明是什麼的進度（`label="上傳檔案"`）；
 * 名稱寫在內部的 `<progress>` 上，直接寫在 `<aui-progress>` 上的 `aria-label` / `aria-labelledby` 沒有作用。
 *
 * 寬度填滿容器；放在依內容決定寬度的位置（flex 列、inline-block）時是 160px，需要時請自行指定寬度或 `flex: 1`。
 * 百分比文字、完成後的訊息由使用端自行顯示；完成時要通知使用者請用 `role="status"` 的區域或 `ToastService`，
 * 不要把焦點移到進度條上。
 *
 * @element aui-progress
 *
 * @csspart base - 內部的原生 `<progress>`
 *
 * @cssprop [--aui-progress-height=8px] - 進度條的高度
 * @cssprop [--aui-progress-color=var(--color-brand-500)] - 進度（填滿部分）的顏色
 * @cssprop [--aui-progress-track-color=var(--color-border)] - 軌道的顏色
 * @cssprop [--aui-progress-radius=var(--radius-pill)] - 圓角
 * @cssprop [--aui-progress-reserved-height] - 元件升級前（SSR）預留的高度，預設為 `--aui-progress-height`；需載入 `styles.css`
 */
export declare class AuiProgress extends LitElement {
    static styles: import('lit').CSSResult;
    /**
     * 目前的進度（0 到 `max`）；`null`（沒有 `value` 屬性）、空白或不是數字時為不確定狀態。
     * 也接受可轉成數字的字串（框架可能把範本裡的靜態屬性當成 property 傳入）
     */
    value: number | null;
    /** 不論 `value` 為何都顯示為不確定狀態 */
    indeterminate: boolean;
    /** 完成時的數值，必須大於 0（空白、不是數字或不大於 0 時為 100） */
    max: number | null;
    /** 無障礙名稱，預設為訊息表的「進度」 */
    label?: string;
    constructor();
    render(): import('lit').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'aui-progress': AuiProgress;
    }
}
//# sourceMappingURL=progress.d.ts.map