import { LitElement, nothing, CSSResultGroup, TemplateResult } from 'lit';
import { PageHeaderHeadingLevel } from './page-header.types.js';
/**
 * Anchor UI — Page Header 元件 (`<aui-page-header>`)
 *
 * 頁面頂部的標題區：主標題（預設為 `<h1>`）與簡述，四周的附加內容（階層導覽、標籤、返回鈕、徽章、
 * 操作按鈕、分頁等）一律由使用端以 slot 放入，元件只負責版面與字級節奏，不依賴其他元件。
 * 沒有內容的 slot 不佔空間（只要放入元素就視為有內容，例如沒有層級的 `<aui-breadcrumb>` 仍會留下間距，請不要放入）。
 *
 * 版面：`breadcrumb`、`tags` 在最上方；`prefix` 在標題左側，只對齊標題列（簡述與標題左緣對齊）；
 * `suffix` 緊接在標題文字之後；`actions` 靠右，空間不足時換到下一行；`footer` 在最下方。
 *
 * @element aui-page-header
 *
 * @slot - 簡述文字（未提供時使用 `description` 屬性）
 * @slot heading - 主標題（未提供時使用 `heading` 屬性）
 * @slot breadcrumb - 最上方的階層導覽（如 `<aui-breadcrumb>`）
 * @slot tags - 標題上方的標籤（如 `<aui-tag>`）
 * @slot prefix - 標題左側的內容（如返回鈕、圖示、頭像），與標題第一行垂直置中（比第一行高時改為頂端對齊）
 * @slot suffix - 緊接在標題文字之後的內容（如收藏鈕、狀態徽章），與標題第一行垂直置中；最多佔標題組一半寬度
 * @slot actions - 標題列右側的操作（如按鈕），空間不足時換到下一行，按鈕之間也會換行
 * @slot footer - 最下方的內容（如分頁、更新時間等資訊）
 *
 * @csspart base - 外層容器
 * @csspart breadcrumb - 階層導覽的容器
 * @csspart tags - 標籤所在的列
 * @csspart prefix - 標題左側內容的容器
 * @csspart title-row - 主標題、suffix 與操作所在的列（空間不足時操作會換到下一行）
 * @csspart heading - 主標題（`<h1>` ~ `<h6>`）
 * @csspart suffix - 標題後方內容的容器
 * @csspart actions - 右側操作容器
 * @csspart description - 簡述文字
 * @csspart footer - 最下方內容的容器
 *
 * @cssprop [--aui-page-header-heading-size=var(--text-3xl)] - 主標題字級（prefix、suffix 與操作會依此對齊標題第一行）；
 *   請設定在元件本身或其祖先上，設定在 `::part()` 或直接改 `::part(heading)` 的字級時對齊不會跟著改變
 */
export declare class AuiPageHeader extends LitElement {
    static styles: CSSResultGroup;
    /** 主標題 */
    heading: string;
    /** 簡述文字 */
    description: string;
    /** 主標題的標題層級（1–6）；一個頁面應只有一個 `<h1>` */
    headingLevel: PageHeaderHeadingLevel;
    constructor();
    /**
     * 子類別在 `tags` slot 之後加入的內容；沒有時必須回傳 `nothing`（空字串、`null` 或空範本都會被視為有內容而留下間距）。
     * 目前只供已棄用的 `<aui-header>` 使用，`2.0.0` 可能移除。
     */
    protected renderTagsExtra(): TemplateResult | typeof nothing;
    /** 子類別在 `suffix` slot 之前加入的內容；規則同 `renderTagsExtra()` */
    protected renderSuffixExtra(): TemplateResult | typeof nothing;
    render(): TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'aui-page-header': AuiPageHeader;
    }
}
//# sourceMappingURL=page-header.d.ts.map