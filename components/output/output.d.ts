import { LitElement } from 'lit';
import { OutputStatus } from './output.types.js';
/**
 * Anchor UI — Output 元件 (`<aui-output>`)
 *
 * 展示運算或轉換結果的等寬文字框，左側帶 4px 語意邊條（翠綠成功／琥珀警告／珊瑚紅錯誤／灰色中性）。
 * 長文字保留換行並可於任意位置斷行，不產生橫向溢位。
 * 狀態除顏色外，另以圖示與螢幕閱讀器前綴文字（「成功：」／「警告：」／「錯誤：」）傳達；
 * 一般的結果（不是成功或失敗）請用 `status="none"`，不顯示圖示、不念狀態前綴；
 * 預設值目前為 `success`（相容既有用法），`2.0.0` 將改為 `none`。
 * 結果框為 `role="status"` 的 live region，結果更新時以禮貌模式播報，不打斷使用者輸入。
 * 沒有內容時顯示 `placeholder`，不套用狀態（`none` 維持中性外觀）。
 *
 * 可置於 `<aui-field>` 內，由 field 帶入標題與描述並提供複製鈕。
 *
 * @element aui-output
 *
 * @csspart base - 結果框容器（live region）
 * @csspart icon - 狀態圖示
 * @csspart text - 結果文字（或 placeholder）
 */
export declare class AuiOutput extends LitElement {
    static styles: import('lit').CSSResult;
    constructor();
    /**
     * 結果文字（保留換行與空白）
     */
    value: string;
    /**
     * 結果狀態。`none` 為中性結果：灰色邊條、不顯示圖示、不念狀態前綴（設定 `status-label` 時仍會念出）。
     * 預設值 `success` 會讓一般結果被讀成「成功：…」，`2.0.0` 將改為 `none`
     */
    status: OutputStatus;
    /**
     * 狀態的文字（僅供螢幕閱讀器，念在結果之前，讓狀態不只依賴圖示與顏色）。
     * 未設定時依 `status` 使用預設的「成功：」「警告：」「錯誤：」（`none` 沒有預設前綴）；設定後原樣使用，請自行包含標點（如 `Error:`）
     */
    statusLabel: string;
    /**
     * 沒有結果時顯示的提示文字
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
    /** 螢幕閱讀器讀到的狀態前綴（訊息表的樣板，例如「成功：」）；中性狀態沒有前綴 */
    private statusPrefix;
    private renderPrefix;
    render(): import('lit').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'aui-output': AuiOutput;
    }
}
//# sourceMappingURL=output.d.ts.map