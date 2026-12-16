import { LitElement, html, nothing, type CSSResultGroup, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { normalizeHeadingLevel, renderHeading } from '../../internal/heading.js';
import { hasLightContent, LightContentController } from '../../internal/slot.js';
import { pageHeaderStyles } from './page-header.styles.js';
import type { PageHeaderHeadingLevel } from './page-header.types.js';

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
export class AuiPageHeader extends LitElement {
  static override styles: CSSResultGroup = pageHeaderStyles;

  /** 主標題 */
  @property({ type: String })
  heading = '';

  /** 簡述文字 */
  @property({ type: String })
  description = '';

  /** 主標題的標題層級（1–6）；一個頁面應只有一個 `<h1>` */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel: PageHeaderHeadingLevel = 1;

  constructor() {
    super();
    // light DOM 變動時重新渲染，讓各區塊的顯示狀態保持最新
    new LightContentController(this);
  }

  /**
   * 子類別在 `tags` slot 之後加入的內容；沒有時必須回傳 `nothing`（空字串、`null` 或空範本都會被視為有內容而留下間距）。
   * 目前只供已棄用的 `<aui-header>` 使用，`2.0.0` 可能移除。
   */
  protected renderTagsExtra(): TemplateResult | typeof nothing {
    return nothing;
  }

  /** 子類別在 `suffix` slot 之前加入的內容；規則同 `renderTagsExtra()` */
  protected renderSuffixExtra(): TemplateResult | typeof nothing {
    return nothing;
  }

  override render() {
    const tagsExtra = this.renderTagsExtra();
    const suffixExtra = this.renderSuffixExtra();
    const hasHeading = !!this.heading || hasLightContent(this, 'heading');
    const hasSlottedDescription = hasLightContent(this);
    // 簡述不使用 slot 的 fallback：host 內的換行空白也會被指派到預設 slot，使 fallback 不顯示
    const hasDescription = hasSlottedDescription || !!this.description;
    const hidden = (slot: string, extra: unknown = nothing) =>
      !hasLightContent(this, slot) && extra === nothing;
    const suffixHidden = hidden('suffix', suffixExtra);
    const actionsHidden = hidden('actions');

    // 沒有標題內容時不渲染空的標題元素（空標題會被輔助科技列入標題清單）
    const heading = hasHeading
      ? renderHeading(
          normalizeHeadingLevel(this.headingLevel, 1),
          { className: 'page-header__title', part: 'heading', id: 'heading' },
          html`<slot name="heading">${this.heading}</slot>`,
        )
      : nothing;

    // 外層使用 <div> 而不是 <header>：<header> 在 Shadow DOM 內仍會成為頁面的 banner landmark，
    // 但頁面標題區不是全站頁首（那是 Navbar 的角色），多個並存時也違反 landmark 的唯一性。
    // 簡述外層同樣使用 <div>：預設 slot 可放入段落或清單，用 <p> 會形成巢狀段落。
    return html`
      <div class="page-header" part="base">
        <div class="page-header__breadcrumb" part="breadcrumb" ?hidden=${hidden('breadcrumb')}>
          <slot name="breadcrumb"></slot>
        </div>
        <div class="page-header__tags" part="tags" ?hidden=${hidden('tags', tagsExtra)}>
          <slot name="tags"></slot>${tagsExtra}
        </div>
        <div class="page-header__main">
          <div class="page-header__prefix" part="prefix" ?hidden=${hidden('prefix')}>
            <slot name="prefix"></slot>
          </div>
          <div class="page-header__content">
            <div
              class="page-header__title-row"
              part="title-row"
              ?hidden=${!hasHeading && suffixHidden && actionsHidden}
            >
              <div class="page-header__title-group">
                ${heading}
                <div class="page-header__suffix" part="suffix" ?hidden=${suffixHidden}>
                  ${suffixExtra}<slot name="suffix"></slot>
                </div>
              </div>
              <div class="page-header__actions" part="actions" ?hidden=${actionsHidden}>
                <slot name="actions"></slot>
              </div>
            </div>
            <div class="page-header__desc" part="description" ?hidden=${!hasDescription}>
              <slot></slot>${hasSlottedDescription ? nothing : this.description}
            </div>
          </div>
        </div>
        <div class="page-header__footer" part="footer" ?hidden=${hidden('footer')}>
          <slot name="footer"></slot>
        </div>
      </div>
    `;
  }
}

// 跨微前端 / 多重載入防禦註冊
if (!customElements.get('aui-page-header')) {
  customElements.define('aui-page-header', AuiPageHeader);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-page-header': AuiPageHeader;
  }
}
