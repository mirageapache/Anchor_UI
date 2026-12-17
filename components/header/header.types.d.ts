import { PageHeaderHeadingLevel } from '../page-header/page-header.types.js';
/**
 * 主標題的標題層級（對應 `<h1>` ~ `<h6>`）。
 * @deprecated 改用 `PageHeaderHeadingLevel`
 */
export type HeaderHeadingLevel = PageHeaderHeadingLevel;
/** `aui-favorite-change` 事件資料 */
export interface HeaderFavoriteChangeDetail {
    /** 切換後是否為已收藏 */
    favorite: boolean;
}
//# sourceMappingURL=header.types.d.ts.map