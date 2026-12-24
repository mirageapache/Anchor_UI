import { LitElement } from 'lit';
import { TabsActivation } from './tabs.types.js';
/**
 * Anchor UI — Tabs 元件 (`<aui-tabs>`)
 *
 * 分頁：在同一個位置切換多組內容。分頁按鈕以 `slot="tab"` 放入，其餘的直接子元素依序是各分頁的面板
 * （第 n 個分頁對應第 n 個面板）：
 *
 * ```html
 * <aui-tabs label="助理設定" value="model">
 *   <button slot="tab" value="basic">基本資料</button>
 *   <button slot="tab" value="model">模型</button>
 *   <div>基本資料的內容…</div>
 *   <div>模型的內容…</div>
 * </aui-tabs>
 * ```
 *
 * 元件為它們加上 WAI-ARIA Tabs 的角色與狀態（`tablist` / `tab` / `tabpanel`、`aria-selected`、
 * `aria-labelledby`）與鍵盤操作：Tab 只停在選取的分頁，← → 與 Home / End 移動並切換（`activation="manual"`
 * 時只移動焦點，按 Enter / Space 才切換），停用的分頁會被略過；RTL 時左右方向對調。
 * 分頁的值是它的 `value` 屬性，沒有寫時為它的順序（`"0"`、`"1"`…）。
 *
 * 未選取的面板以 `hidden="until-found"` 隱藏：瀏覽器的「在頁面中尋找」仍找得到裡面的文字，找到時自動切到該分頁
 * （不支援的瀏覽器為一般的 `hidden`）。元件寫在分頁與面板上的屬性，在它們離開元件時會還原成原本的值。
 * 分頁太多放不下時，分頁列可以水平捲動，兩端以漸層提示還有內容。
 *
 * 分頁是切換同一頁的內容用的；頁面之間的導覽請用連結。
 *
 * 元件的寬度是容器的 100%：分頁列的寬度不參與外層的尺寸計算（才能在容器內捲動而不是把容器撐開），
 * 放在依內容決定寬度的容器（inline-block、彈出面板）裡時請自行指定寬度。
 *
 * 載入時以 `CSS.registerProperty` 向頁面註冊兩個內部用的自訂屬性（`--_aui-tabs-fade-start` / `-end`，
 * 分頁列兩端捲動漸層的長度）：不繼承，不影響其他元素。
 *
 * @element aui-tabs
 *
 * @slot tab - 分頁按鈕，建議使用 `<button>`；加上 `disabled` 即停用
 * @slot - 面板：依序對應各分頁
 *
 * @csspart tablist - 分頁列
 * @csspart panels - 面板的容器
 *
 * @cssprop [--aui-tabs-tab-padding=10px 14px] - 分頁按鈕的內距
 * @cssprop [--aui-tabs-gap=16px] - 分頁列與面板的間距
 *
 * @fires {CustomEvent<TabsChangeDetail>} aui-change - 使用者切換分頁後觸發，此時 `value` 已更新；以程式設定 `value` 不觸發
 */
export declare class AuiTabs extends LitElement {
    static styles: import('lit').CSSResult;
    /**
     * 選取的分頁值（分頁的 `value` 屬性，或它的順序）。沒有對應的分頁時選取第一個可用的分頁，
     * 之後加入對應的分頁即改為選取它（分頁由框架稍後才渲染時也能正確選取）
     */
    get value(): string;
    set value(next: string);
    /**
     * 分頁列的無障礙名稱（僅供螢幕閱讀器，不顯示）
     */
    label: string;
    /**
     * 方向鍵移動焦點時是否同時切換：`auto` 切換；`manual` 只移動焦點，按 Enter / Space 才切換
     * （切換有代價時使用，例如面板的內容要另外載入）
     */
    activation: TabsActivation;
    /** 指定的值（屬性、property 或使用者的選擇）；實際選取的分頁可能因為沒有對應而不同 */
    private requested;
    /** 實際選取的分頁值；還沒有分頁時為 undefined */
    private selectedValue?;
    private selectedTab?;
    /** 選取的分頁對應的面板（沒有時為 undefined） */
    private selectedPanel?;
    /** 產生 id 的前綴：隨機字串，頁面上有多份元件庫時也不會重複 */
    private idPrefix;
    private idCount;
    /** 元件改過的屬性原本的值（null 代表原本沒有）：元素離開元件時還原 */
    private originals;
    private observer?;
    constructor();
    /** 分頁按鈕（直接子層、`slot="tab"`） */
    private get tabs();
    /** 面板（直接子層、沒有指定 slot） */
    private get panels();
    private tabValue;
    /** 不可選取：原生 disabled（無法聚焦）或 aria-disabled（可聚焦） */
    private isDisabled;
    connectedCallback(): void;
    disconnectedCallback(): void;
    /** 面板內沒有可聚焦的內容時，面板本身要能以 Tab 到達（鍵盤使用者才能從分頁進到內容）；使用者自己寫了 tabindex 的不動 */
    private syncPanelTabStop;
    /** 寫入屬性（null 為移除），第一次寫入時記下原本的值 */
    private write;
    /** 使用者原本就寫了這個屬性（元件尚未改過，或改之前就有值） */
    private hadOriginally;
    /** 依目前的分頁、面板與指定的值寫入角色、選取狀態與面板的顯示 */
    private sync;
    /** 使用者切換：更新 value 並通知 */
    private selectByUser;
    /**
     * 把分頁捲進分頁列的可視範圍（避開兩端的漸層）。直接調整分頁列的捲動位置：
     * scrollIntoView() 會連頁面一起捲動
     */
    private reveal;
    /** 事件來源所屬的分頁（必須是本元件的直接子層：巢狀的 `<aui-tabs>` 由內層自己處理） */
    private tabFrom;
    private handleClick;
    private handleKeydown;
    private handleBeforeMatch;
    firstUpdated(): void;
    render(): import('lit').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'aui-tabs': AuiTabs;
    }
}
//# sourceMappingURL=tabs.d.ts.map