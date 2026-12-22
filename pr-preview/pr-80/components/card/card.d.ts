import { LitElement } from 'lit';
import { CardHeadingLevel, CardTarget } from './card.types.js';
/**
 * Anchor UI — Card 元件 (`<aui-card>`)
 *
 * 展示一個項目（商品、文章、專案等）的名稱、簡介（預設裁切為兩行）與標籤群。
 * `featured` 以琥珀色外框強調精選項目；需要文字標示時在 `badge` slot 放入徽章（不只依賴顏色傳達）。
 *
 * 多張卡片請放進帶有 `.card-grid` class 的容器（由 `@anchor-ui/core/styles.css` 提供），
 * 會依容器寬度自動調整欄數；最小欄寬與間距可用 `--aui-card-grid-min-column-width` / `--aui-card-grid-gap` 調整。
 *
 * 整張卡片可點擊有兩種做法：
 * - 在 `heading` slot 放入 `<a href>`（建議）：連結在 light DOM，伺服器輸出與搜尋引擎看得到；
 *   連結的點擊範圍會延伸到整張卡片（stretched link），連結名稱就是連結文字（不含徽章，需要時請把徽章文字也放進連結）。
 *   卡片內其他互動元素（按鈕、連結）請加上 `position: relative; z-index: 1`，才會疊在延伸範圍之上而可單獨點擊；
 *   卡片上的文字也因此無法以滑鼠選取。頁面的全域連結樣式（如 `a { color }`）會套用在名稱上。
 * - 設定 `href`：整張卡片包在元件內部的 `<a>` 中，伺服器端輸出看不到這個連結，卡片內也不可再放互動元素。
 *   兩者請擇一使用；設定 `href` 時不會延伸 slot 中連結的點擊範圍。
 *
 * 放入 `icon` slot 時改為左右排版：左側為圖示，右側為名稱、簡介與標籤（例如 KPI 卡片的圖示加數值）。
 * 圖示的大小與外觀由放入的元素決定；純裝飾的圖示請加上 `aria-hidden="true"`。
 *
 * @element aui-card
 *
 * @slot - 簡介描述（未提供時使用 `description` 屬性）
 * @slot heading - 卡片名稱（未提供時使用 `heading` 屬性）；直接放入 `<a href>` 時整張卡片可點擊
 * @slot badge - 名稱右側的徽章（如 `<aui-tag>`）
 * @slot tags - 卡片底部的標籤群（如 `<aui-tag>`）
 * @slot icon - 左側的圖示（放入時改為左右排版）
 *
 * @csspart base - 卡片外層容器（有 `href` 時為 `<a>`，否則為 `<div>`）
 * @csspart icon - 圖示容器（只在放入 `icon` slot 時出現）
 * @csspart body - 圖示右側的內容容器（只在放入 `icon` slot 時出現）
 * @csspart header - 名稱與徽章所在的標題列
 * @csspart heading - 卡片名稱（`<h1>` ~ `<h6>`）
 * @csspart badge - 徽章容器
 * @csspart hot-badge - 已棄用的 `hot` 屬性產生的 HOT 徽標
 * @csspart description - 簡介描述容器
 * @csspart tags - 標籤群容器
 */
export declare class AuiCard extends LitElement {
    static styles: import('lit').CSSResult;
    /** 讓 host.focus() 落在內部的連結上（heading slot 中的連結在 light DOM，由 focus() 另外處理） */
    static shadowRootOptions: ShadowRootInit;
    /** 卡片名稱 */
    heading: string;
    /** 簡介描述 */
    description: string;
    /**
     * 連結網址；設定後（包含空字串，同原生 `<a href="">`）整張卡片成為連結。
     * 只接受 http(s)、`mailto:`、`tel:` 與相對路徑，其他協定（如 `javascript:`）視為未設定
     */
    href?: string;
    /** 連結開啟目標（同原生 `<a target>`），僅在設定 `href` 時有效 */
    target?: CardTarget;
    /** 連結的 rel；`target="_blank"` 且未設定時預設為 `noopener noreferrer` */
    rel?: string;
    /** 是否為精選項目（琥珀色外框） */
    featured: boolean;
    /**
     * 是否為 HOT 推薦項目：等同 `featured` 加上 HOT 徽標（`badge` slot 有內容時以 slot 為準）
     * @deprecated 1.2.0 起改用 `featured` 與 `badge` slot（如 `<aui-tag slot="badge" variant="warning">HOT</aui-tag>`），2.0.0 移除
     */
    hot: boolean;
    /**
     * HOT 徽標的文字
     * @deprecated 1.2.0 起改用 `badge` slot，2.0.0 移除
     */
    hotLabel: string;
    /** 卡片名稱的標題層級（1–6） */
    headingLevel: CardHeadingLevel;
    /** 簡介描述最多顯示的行數，超過以省略號裁切；0 表示不裁切 */
    lines: number;
    /** heading slot 中直接放入的連結（設定 href 時卡片本身已是連結，不視為延伸連結） */
    private get stretchedLink();
    /** 有延伸連結時把焦點交給它（delegatesFocus 只會找 shadow tree 內的元素，不含 slot 中的 light DOM） */
    focus(options?: FocusOptions): void;
    constructor();
    render(): import('lit').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'aui-card': AuiCard;
    }
}
//# sourceMappingURL=card.d.ts.map