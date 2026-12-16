import { html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { AuiPageHeader } from '../page-header/page-header.js';
import '../favorite-btn/index.js';
import '../tag/index.js';
import type { AuiFavoriteBtn } from '../favorite-btn/favorite-btn.js';
import type { FavoriteChangeDetail } from '../favorite-btn/favorite-btn.types.js';
import type { HeaderFavoriteChangeDetail } from './header.types.js';

/**
 * Anchor UI — Header 元件 (`<aui-header>`)
 *
 * **已棄用（1.2.0）**：請改用 `<aui-page-header>`，`2.0.0` 將移除本元件與 `@anchor-ui/core/header` 入口。
 * 本元件是 `<aui-page-header>` 的子類別，具備相同的屬性、slot 與 CSS part，另外保留兩個內建功能：
 * - `hot`：在標籤列加上 HOT 徽標。改用 Page Header 時，在 `tags` slot 放入 `<aui-tag variant="warning">HOT</aui-tag>`。
 * - `favoritable`：在標題後加上收藏鈕，切換時分派 `aui-favorite-change`。改用 Page Header 時，
 *   在 `suffix` slot 放入 `<aui-favorite-btn>`，監聽它的 `aui-change`。
 *
 * 內部組合 `<aui-tag>`（HOT 徽標）與 `<aui-favorite-btn>`（收藏鈕），載入本元件時會一併註冊；
 * 放進 `tags` slot 的分類標籤（`<aui-tag>`）需由使用端自行載入。
 *
 * @deprecated 1.2.0 起改用 `<aui-page-header>`，2.0.0 移除。
 *
 * @element aui-header
 *
 * @slot - 簡述文字（未提供時使用 `description` 屬性）
 * @slot heading - 主標題（未提供時使用 `heading` 屬性）
 * @slot breadcrumb - 最上方的階層導覽（如 `<aui-breadcrumb>`）；沒有層級時請不要放入，否則會留下空白間距
 * @slot tags - 標題上方的分類標籤（如 `<aui-tag>`）
 * @slot prefix - 標題左側的內容（如返回鈕、圖示、頭像）
 * @slot suffix - 緊接在標題文字之後的內容（位於收藏鈕之後）
 * @slot actions - 標題列右側的其他操作（如按鈕）
 * @slot footer - 最下方的內容（如分頁、更新時間等資訊）
 *
 * @csspart base - 外層容器
 * @csspart breadcrumb - 階層導覽的容器
 * @csspart tags - 分類標籤與 HOT 徽標所在的列
 * @csspart hot-badge - HOT 徽標（`<aui-tag>`）
 * @csspart prefix - 標題左側內容的容器
 * @csspart title-row - 主標題、收藏鈕與操作所在的列（空間不足時操作會換到下一行）
 * @csspart heading - 主標題（`<h1>` ~ `<h6>`）
 * @csspart suffix - 收藏鈕與標題後方內容的容器
 * @csspart favorite-button - 收藏鈕（`<aui-favorite-btn>`）
 * @csspart actions - 右側操作容器
 * @csspart description - 簡述文字
 * @csspart footer - 最下方內容的容器
 *
 * @fires {CustomEvent<HeaderFavoriteChangeDetail>} aui-favorite-change - 使用者切換收藏鈕後觸發，`detail.favorite` 為新狀態；支援 bubbles 與 composed。可在事件中把 `favorite` 設回原值以取消變更
 */
export class AuiHeader extends AuiPageHeader {
  /**
   * 是否顯示 HOT 推薦徽標
   * @deprecated 改用 `<aui-page-header>`，在 `tags` slot 放入 `<aui-tag variant="warning">HOT</aui-tag>`
   */
  @property({ type: Boolean, reflect: true })
  hot = false;

  /**
   * HOT 徽標的文字
   * @deprecated 隨 `hot` 一併棄用
   */
  @property({ type: String, attribute: 'hot-label' })
  hotLabel = 'HOT';

  /**
   * 是否顯示我的最愛收藏鈕
   * @deprecated 改用 `<aui-page-header>`，在 `suffix` slot 放入 `<aui-favorite-btn>`
   */
  @property({ type: Boolean, reflect: true })
  favoritable = false;

  /**
   * 是否已收藏（需搭配 `favoritable`）
   * @deprecated 隨 `favoritable` 一併棄用
   */
  @property({ type: Boolean, reflect: true })
  favorite = false;

  /**
   * 收藏鈕的無障礙名稱，也是懸停或聚焦時顯示的提示文字
   * @deprecated 隨 `favoritable` 一併棄用
   */
  @property({ type: String, attribute: 'favorite-label' })
  favoriteLabel?: string;

  protected override renderTagsExtra() {
    return this.hot
      ? html`<aui-tag class="header__hot" part="hot-badge" variant="warning"
          >${this.hotLabel}</aui-tag
        >`
      : nothing;
  }

  protected override renderSuffixExtra() {
    return this.favoritable
      ? html`<aui-favorite-btn
          class="header__fav"
          part="favorite-button"
          size="lg"
          .label=${this.favoriteLabel}
          .favorite=${live(this.favorite)}
          @aui-change=${this.handleFavoriteChange}
        ></aui-favorite-btn>`
      : nothing;
  }

  /** 把收藏鈕的 aui-change 轉發為語意明確的 aui-favorite-change，並同步 favorite 屬性 */
  private handleFavoriteChange = (event: CustomEvent<FavoriteChangeDetail>): void => {
    // 內部元件的事件不外流：aui-change 對 Header 而言語意不明（之後可能有其他會變更的內容）
    event.stopPropagation();
    const next = event.detail.favorite;
    this.favorite = next;
    this.dispatchEvent(
      new CustomEvent<HeaderFavoriteChangeDetail>('aui-favorite-change', {
        detail: { favorite: next },
        bubbles: true,
        composed: true,
      }),
    );
    // 監聽器把 favorite 設回原值時，立即同步回收藏鈕（不等下一次渲染）：
    // 收藏鈕在自己的事件結束後才決定是否播放彈跳動態，此時狀態必須已經還原。
    if (this.favorite !== next) {
      (event.currentTarget as AuiFavoriteBtn).favorite = this.favorite;
    }
  };
}

// 跨微前端 / 多重載入防禦註冊
if (!customElements.get('aui-header')) {
  customElements.define('aui-header', AuiHeader);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-header': AuiHeader;
  }
}
