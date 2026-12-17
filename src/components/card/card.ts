import { LitElement, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { styleMap } from 'lit/directives/style-map.js';
import { normalizeHeadingLevel, renderHeading } from '../../internal/heading.js';
import { hasLightContent, LightContentController } from '../../internal/slot.js';
import { cardStyles } from './card.styles.js';
import { safeHref } from '../../internal/safe-href.js';
import type { CardHeadingLevel, CardTarget } from './card.types.js';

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
export class AuiCard extends LitElement {
  static override styles = cardStyles;

  /** 讓 host.focus() 落在內部的連結上（heading slot 中的連結在 light DOM，由 focus() 另外處理） */
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };

  /** 卡片名稱 */
  @property({ type: String })
  heading = '';

  /** 簡介描述 */
  @property({ type: String })
  description = '';

  /**
   * 連結網址；設定後（包含空字串，同原生 `<a href="">`）整張卡片成為連結。
   * 只接受 http(s)、`mailto:`、`tel:` 與相對路徑，其他協定（如 `javascript:`）視為未設定
   */
  @property({ type: String })
  href?: string;

  /** 連結開啟目標（同原生 `<a target>`），僅在設定 `href` 時有效 */
  @property({ type: String })
  target?: CardTarget;

  /** 連結的 rel；`target="_blank"` 且未設定時預設為 `noopener noreferrer` */
  @property({ type: String })
  rel?: string;

  /** 是否為精選項目（琥珀色外框） */
  @property({ type: Boolean, reflect: true })
  featured = false;

  /**
   * 是否為 HOT 推薦項目：等同 `featured` 加上 HOT 徽標（`badge` slot 有內容時以 slot 為準）
   * @deprecated 1.2.0 起改用 `featured` 與 `badge` slot（如 `<aui-tag slot="badge" variant="warning">HOT</aui-tag>`），2.0.0 移除
   */
  @property({ type: Boolean, reflect: true })
  hot = false;

  /**
   * HOT 徽標的文字
   * @deprecated 1.2.0 起改用 `badge` slot，2.0.0 移除
   */
  @property({ type: String, attribute: 'hot-label' })
  hotLabel = 'HOT';

  /** 卡片名稱的標題層級（1–6） */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel: CardHeadingLevel = 3;

  /** 簡介描述最多顯示的行數，超過以省略號裁切；0 表示不裁切 */
  @property({ type: Number })
  lines = 2;

  /** heading slot 中直接放入的連結（設定 href 時卡片本身已是連結，不視為延伸連結） */
  private get stretchedLink(): HTMLAnchorElement | null {
    if (safeHref(this.href) !== undefined) return null;
    return this.querySelector<HTMLAnchorElement>(':scope > a[slot="heading"][href]');
  }

  /** 有延伸連結時把焦點交給它（delegatesFocus 只會找 shadow tree 內的元素，不含 slot 中的 light DOM） */
  override focus(options?: FocusOptions): void {
    const link = this.stretchedLink;
    if (link) link.focus(options);
    else super.focus(options);
  }

  constructor() {
    super();
    // light DOM 變動（含文字節點內容更新、heading slot 中連結的 href）時重新渲染，讓各區塊的顯示狀態保持最新
    new LightContentController(this, ['href']);
  }

  override render() {
    const href = safeHref(this.href);
    const isLink = href !== undefined;
    const lines = Number.isFinite(this.lines) && this.lines > 0 ? Math.floor(this.lines) : 0;
    const hasHeading = !!this.heading || hasLightContent(this, 'heading');
    const hasSlottedDescription = hasLightContent(this);
    const hasDescription = hasSlottedDescription || !!this.description;
    const hasTags = hasLightContent(this, 'tags');
    const hasIcon = hasLightContent(this, 'icon');
    const hasBadge = this.hot || hasLightContent(this, 'badge');
    // heading slot 直接放入的連結：點擊範圍延伸到整張卡片（設定 href 時卡片本身已是連結，不再延伸）
    const isStretched = !!this.stretchedLink;

    const content = html`
      <div class="card__header" part="header">
        ${renderHeading(
          normalizeHeadingLevel(this.headingLevel, 3),
          { className: 'card__name', part: 'heading', id: 'heading' },
          html`<slot name="heading">${this.heading}</slot>`,
        )}
        <span class="card__badge" part="badge" id="badge" ?hidden=${!hasBadge}>
          <slot name="badge"
            >${
              this.hot
                ? html`<span class="card__hot" part="hot-badge">${this.hotLabel}</span>`
                : nothing
            }</slot
          >
        </span>
      </div>
      <div
        class=${classMap({ card__desc: true, 'card__desc--clamp': lines > 0 })}
        part="description"
        id="description"
        style=${styleMap({ '--_aui-card-lines': lines > 0 ? String(lines) : undefined })}
        ?hidden=${!hasDescription}
      >
        <slot></slot>${hasSlottedDescription ? nothing : this.description}
      </div>
      <div class="card__tags" part="tags" id="tags" ?hidden=${!hasTags}>
        <slot name="tags"></slot>
      </div>
    `;

    // 簡介不使用 slot 的 fallback 內容（見上方範本）：只要 host 內有任何節點（包含換行空白、其他具名 slot 的
    // 元素之間的空白），預設 slot 就視為已指派，fallback 不會顯示。
    // （說明寫在這裡而不是範本內的 HTML 註解，避免註解進入發布產物。）
    const classes = classMap({
      card: true,
      'card--featured': this.featured || this.hot,
      'card--link': isLink || isStretched,
      'card--stretched': isStretched,
      'card--icon': hasIcon,
    });
    // 有圖示時左右排版：圖示與其餘內容分成兩欄；沒有圖示時維持原本的結構
    const body = hasIcon
      ? html`
          <div class="card__icon" part="icon"><slot name="icon"></slot></div>
          <div class="card__body" part="body">${content}</div>
        `
      : content;

    if (!isLink) {
      return html`<div class=${classes} part="base">${body}</div>`;
    }

    const rel = this.rel ?? (this.target === '_blank' ? 'noopener noreferrer' : undefined);
    // 連結的無障礙名稱只取卡片名稱（與徽章），簡介與標籤作為描述，避免整段內容都被念成連結名稱。
    // 沒有名稱時不設定 aria-labelledby，退回以內容計算名稱。
    const labelledBy = hasHeading ? (hasBadge ? 'heading badge' : 'heading') : undefined;
    const describedBy =
      [hasDescription ? 'description' : '', hasTags ? 'tags' : ''].filter(Boolean).join(' ') ||
      undefined;

    return html`
      <a
        class=${classes}
        part="base"
        href=${href}
        target=${ifDefined(this.target)}
        rel=${ifDefined(rel)}
        aria-labelledby=${ifDefined(labelledBy)}
        aria-describedby=${ifDefined(describedBy)}
      >
        ${body}
      </a>
    `;
  }
}

// 跨微前端 / 多重載入防禦註冊
if (!customElements.get('aui-card')) {
  customElements.define('aui-card', AuiCard);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-card': AuiCard;
  }
}
