/**
 * Anchor UI — Tabs Types
 */
/** 方向鍵移動焦點時是否同時切換分頁：`auto` 切換（預設），`manual` 需再按 Enter / Space */
export type TabsActivation = 'auto' | 'manual';
/** `aui-change` 事件的 detail */
export interface TabsChangeDetail {
    /** 切換後的分頁值 */
    value: string;
    /** 切換前的分頁值 */
    previousValue: string;
}
//# sourceMappingURL=tabs.types.d.ts.map