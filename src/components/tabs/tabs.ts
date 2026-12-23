import { LitElement, html } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { FOCUSABLE_CONTENT } from '../../internal/focusable.js';
import { TAB_FADE_SIZE, tabsStyles } from './tabs.styles.js';
import type { TabsActivation, TabsChangeDetail } from './tabs.types.js';

/** 分頁裡另外放的互動元素（例如關閉鈕）：它們的點擊與按鍵不是對分頁的操作 */
const NESTED_INTERACTIVE = 'button, a[href], input, select, textarea, [role="button"]';

/** 瀏覽器是否支援 hidden="until-found"（不支援時會被當成一般的 hidden，樣式必須分開處理） */
const supportsUntilFound = (): boolean => 'onbeforematch' in HTMLElement.prototype;

// 捲動邊緣漸層的長度要能做動畫，必須註冊成 <length>；Shadow DOM 內的 @property 不會生效，只能在這裡註冊。
// 註冊是整個頁面共用的：名稱以 --_ 開頭表示內部用途，inherits: false，不影響頁面上其他元素
if (typeof CSS !== 'undefined' && typeof CSS.registerProperty === 'function') {
  for (const name of ['--_aui-tabs-fade-start', '--_aui-tabs-fade-end']) {
    try {
      CSS.registerProperty({ name, syntax: '<length>', inherits: false, initialValue: '0px' });
    } catch {
      // 已由另一份元件庫註冊
    }
  }
}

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
export class AuiTabs extends LitElement {
  static override styles = tabsStyles;

  /**
   * 選取的分頁值（分頁的 `value` 屬性，或它的順序）。沒有對應的分頁時選取第一個可用的分頁，
   * 之後加入對應的分頁即改為選取它（分頁由框架稍後才渲染時也能正確選取）
   */
  @property({ type: String })
  get value(): string {
    return this.selectedValue ?? this.requested;
  }

  set value(next: string) {
    const previous = this.value;
    this.requested = next == null ? '' : String(next);
    // 立即套用：設定後馬上讀取 value、查看面板都是新的狀態
    if (this.hasUpdated) this.sync();
    this.requestUpdate('value', previous);
  }

  /**
   * 分頁列的無障礙名稱（僅供螢幕閱讀器，不顯示）
   */
  @property({ type: String })
  label = '';

  /**
   * 方向鍵移動焦點時是否同時切換：`auto` 切換；`manual` 只移動焦點，按 Enter / Space 才切換
   * （切換有代價時使用，例如面板的內容要另外載入）
   */
  @property({ type: String })
  activation: TabsActivation = 'auto';

  /** 指定的值（屬性、property 或使用者的選擇）；實際選取的分頁可能因為沒有對應而不同 */
  private requested = '';

  /** 實際選取的分頁值；還沒有分頁時為 undefined */
  private selectedValue?: string;

  private selectedTab?: HTMLElement;

  /** 選取的分頁對應的面板（沒有時為 undefined） */
  private selectedPanel?: HTMLElement;

  /** 產生 id 的前綴：隨機字串，頁面上有多份元件庫時也不會重複 */
  private idPrefix = `aui-tabs-${Math.random().toString(36).slice(2, 8)}`;

  private idCount = 0;

  /** 元件改過的屬性原本的值（null 代表原本沒有）：元素離開元件時還原 */
  private originals = new Map<HTMLElement, Map<string, string | null>>();

  private observer?: MutationObserver;

  constructor() {
    super();
    this.addEventListener('click', this.handleClick);
    this.addEventListener('keydown', this.handleKeydown);
    // 「在頁面中尋找」找到隱藏面板裡的文字時，瀏覽器先分派 beforematch 再顯示該面板
    this.addEventListener('beforematch', this.handleBeforeMatch);
  }

  /** 分頁按鈕（直接子層、`slot="tab"`） */
  private get tabs(): HTMLElement[] {
    return [...this.children].filter(
      (child): child is HTMLElement => child instanceof HTMLElement && child.slot === 'tab',
    );
  }

  /** 面板（直接子層、沒有指定 slot） */
  private get panels(): HTMLElement[] {
    return [...this.children].filter(
      (child): child is HTMLElement => child instanceof HTMLElement && !child.slot,
    );
  }

  private tabValue(tab: HTMLElement, index: number): string {
    return tab.getAttribute('value') ?? String(index);
  }

  /** 不可選取：原生 disabled（無法聚焦）或 aria-disabled（可聚焦） */
  private isDisabled(tab: HTMLElement): boolean {
    return tab.hasAttribute('disabled') || tab.getAttribute('aria-disabled') === 'true';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.observer ??= new MutationObserver((records) => {
      // 分頁、面板（直接子層）的 value / disabled / aria-disabled 改變不會觸發 slotchange。
      // tabindex 等其他屬性不算：它們由元件自己寫入，或只影響下面的面板停留點
      const changesTabs = records.some(
        (record) =>
          record.type === 'attributes' &&
          record.target.parentNode === this &&
          ['value', 'disabled', 'aria-disabled'].includes(record.attributeName ?? ''),
      );
      if (changesTabs) {
        this.sync();
        return;
      }
      // 選取的面板裡的內容增減，或其中元素的可聚焦狀態改變：只重新判斷這個面板是否要成為 Tab 停留點。
      // 面板本身的屬性變動（包含元件寫入的 tabindex）不算；其他面板的內容不影響結果
      const panel = this.selectedPanel;
      if (!panel) return;
      const inPanel = records.some((record) =>
        record.target === panel ? record.type === 'childList' : panel.contains(record.target),
      );
      if (inPanel) this.syncPanelTabStop(panel);
    });
    this.observer.observe(this, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: [
        'value',
        'disabled',
        'aria-disabled',
        'tabindex',
        'href',
        'contenteditable',
        'type',
        'removable',
        'interactive',
      ],
    });
    // 分離期間的變動不會被觀察到
    if (this.hasUpdated) this.sync();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.observer?.disconnect();
  }

  /** 面板內沒有可聚焦的內容時，面板本身要能以 Tab 到達（鍵盤使用者才能從分頁進到內容）；使用者自己寫了 tabindex 的不動 */
  private syncPanelTabStop(panel: HTMLElement): void {
    if (this.hadOriginally(panel, 'tabindex')) return;
    this.write(panel, 'tabindex', panel.querySelector(FOCUSABLE_CONTENT) ? null : '0');
  }

  /** 寫入屬性（null 為移除），第一次寫入時記下原本的值 */
  private write(element: HTMLElement, name: string, value: string | null): void {
    let saved = this.originals.get(element);
    if (!saved) this.originals.set(element, (saved = new Map()));
    if (!saved.has(name)) saved.set(name, element.getAttribute(name));
    if (value === null) element.removeAttribute(name);
    else if (element.getAttribute(name) !== value) element.setAttribute(name, value);
  }

  /** 使用者原本就寫了這個屬性（元件尚未改過，或改之前就有值） */
  private hadOriginally(element: HTMLElement, name: string): boolean {
    const saved = this.originals.get(element);
    return saved?.has(name) ? saved.get(name) !== null : element.hasAttribute(name);
  }

  /** 依目前的分頁、面板與指定的值寫入角色、選取狀態與面板的顯示 */
  private sync(): void {
    const tabs = this.tabs;
    const panels = this.panels;

    // 離開元件的分頁與面板：還原成原本的屬性
    for (const [element, saved] of this.originals) {
      if (tabs.includes(element) || panels.includes(element)) continue;
      for (const [name, value] of saved) {
        if (value === null) element.removeAttribute(name);
        else element.setAttribute(name, value);
      }
      this.originals.delete(element);
    }

    if (!tabs.length) {
      this.selectedValue = undefined;
      this.selectedTab = undefined;
      this.selectedPanel = undefined;
      return;
    }

    let selected = tabs.findIndex((tab, index) => this.tabValue(tab, index) === this.requested);
    if (selected < 0) selected = tabs.findIndex((tab) => !this.isDisabled(tab));
    if (selected < 0) selected = 0;
    this.selectedValue = this.tabValue(tabs[selected], selected);
    // Tab 的停留點是選取的分頁；它是原生 disabled（無法聚焦）時改為第一個可聚焦的分頁，分頁列才到得了
    const focusable = (tab: HTMLElement) => !tab.hasAttribute('disabled');
    const tabStop = focusable(tabs[selected]) ? selected : tabs.findIndex(focusable);

    tabs.forEach((tab, index) => {
      this.write(tab, 'role', 'tab');
      if (!tab.id) this.write(tab, 'id', `${this.idPrefix}-${++this.idCount}`);
      // 表單裡沒有寫 type 的 <button> 會送出表單
      if (tab instanceof HTMLButtonElement && !this.hadOriginally(tab, 'type')) {
        this.write(tab, 'type', 'button');
      }
      this.write(tab, 'aria-selected', String(index === selected));
      this.write(tab, 'tabindex', index === tabStop ? '0' : '-1');
    });

    const untilFound = supportsUntilFound() ? 'until-found' : '';
    panels.forEach((panel, index) => {
      const tab = tabs[index];
      if (index === selected) {
        this.write(panel, 'role', 'tabpanel');
        this.write(panel, 'aria-labelledby', tab.id);
        this.write(panel, 'hidden', null);
        this.syncPanelTabStop(panel);
        return;
      }
      // 隱藏的面板不帶角色與名稱：until-found 只隱藏內容，面板本身仍在無障礙樹中，會變成一個個空的 tabpanel
      this.write(panel, 'role', null);
      this.write(panel, 'aria-labelledby', null);
      if (!this.hadOriginally(panel, 'tabindex')) this.write(panel, 'tabindex', null);
      // 「在頁面中尋找」找到內容時會自動切過去：停用的分頁（或沒有對應分頁）的面板不能被找到
      this.write(panel, 'hidden', tab && !this.isDisabled(tab) ? untilFound : '');
    });

    this.selectedPanel = panels[selected];
    const tab = tabs[selected];
    if (tab !== this.selectedTab) {
      this.selectedTab = tab;
      this.reveal(tab);
    }
  }

  /** 使用者切換：更新 value 並通知 */
  private selectByUser(tab: HTMLElement): void {
    const next = this.tabValue(tab, this.tabs.indexOf(tab));
    this.reveal(tab);
    if (next === this.value) return;
    const previousValue = this.value;
    this.value = next;
    this.sync();
    this.dispatchEvent(
      new CustomEvent<TabsChangeDetail>('aui-change', {
        detail: { value: next, previousValue },
        bubbles: true,
        composed: true,
      }),
    );
  }

  /**
   * 把分頁捲進分頁列的可視範圍（避開兩端的漸層）。直接調整分頁列的捲動位置：
   * scrollIntoView() 會連頁面一起捲動
   */
  private reveal(tab: HTMLElement): void {
    const list = this.renderRoot.querySelector<HTMLElement>('.tablist');
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const box = list.getBoundingClientRect();
    const rect = tab.getBoundingClientRect();
    if (rect.left < box.left + TAB_FADE_SIZE)
      list.scrollLeft -= box.left + TAB_FADE_SIZE - rect.left;
    else if (rect.right > box.right - TAB_FADE_SIZE)
      list.scrollLeft += rect.right - (box.right - TAB_FADE_SIZE);
  }

  /** 事件來源所屬的分頁（必須是本元件的直接子層：巢狀的 `<aui-tabs>` 由內層自己處理） */
  private tabFrom(event: Event): HTMLElement | null {
    const target = event.target;
    if (!(target instanceof Element)) return null;
    const tab = target.closest<HTMLElement>('[slot="tab"]');
    if (tab?.parentElement !== this) return null;
    // 分頁裡另外放的互動元素（如關閉鈕）自己處理點擊與按鍵
    const inner = target.closest(NESTED_INTERACTIVE);
    return inner && inner !== tab && tab.contains(inner) ? null : tab;
  }

  private handleClick = (event: MouseEvent) => {
    const tab = this.tabFrom(event);
    if (!tab || this.isDisabled(tab)) return;
    this.selectByUser(tab);
  };

  private handleKeydown = (event: KeyboardEvent) => {
    const current = this.tabFrom(event);
    if (!current || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    // 原生 disabled 的分頁無法聚焦，略過；aria-disabled 的可以聚焦但不能選取
    const tabs = this.tabs.filter((tab) => !tab.hasAttribute('disabled'));
    const index = tabs.indexOf(current);
    const forward = getComputedStyle(this).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const backward = forward === 'ArrowRight' ? 'ArrowLeft' : 'ArrowRight';
    let next: HTMLElement | undefined;
    if (event.key === forward) next = tabs[(index + 1) % tabs.length];
    else if (event.key === backward) next = tabs[(index - 1 + tabs.length) % tabs.length];
    else if (event.key === 'Home') next = tabs[0];
    else if (event.key === 'End') next = tabs[tabs.length - 1];
    else if (
      (event.key === 'Enter' || event.key === ' ') &&
      !(current instanceof HTMLButtonElement)
    ) {
      // 不是 <button> 的分頁沒有原生的鍵盤啟動
      event.preventDefault();
      if (!this.isDisabled(current)) this.selectByUser(current);
      return;
    }
    if (!next) return;
    event.preventDefault();
    next.focus();
    if (this.activation !== 'manual' && !this.isDisabled(next)) this.selectByUser(next);
    else this.reveal(next);
  };

  private handleBeforeMatch = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    const panels = this.panels;
    const index = panels.findIndex((panel) => panel.contains(target));
    const tab = this.tabs[index];
    if (tab && !this.isDisabled(tab)) this.selectByUser(tab);
  };

  override firstUpdated(): void {
    this.sync();
  }

  override render() {
    return html`
      <div
        part="tablist"
        class="tablist"
        role="tablist"
        aria-label=${ifDefined(this.label || undefined)}
      >
        <slot name="tab" @slotchange=${() => this.sync()}></slot>
      </div>
      <div part="panels" class="panels"><slot @slotchange=${() => this.sync()}></slot></div>
    `;
  }
}

// 跨微前端 / 多重載入防禦註冊
if (!customElements.get('aui-tabs')) {
  customElements.define('aui-tabs', AuiTabs);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-tabs': AuiTabs;
  }
}
