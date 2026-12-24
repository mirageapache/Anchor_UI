/**
 * 觀察 host 直接子層宣告的原生選項（`<option>`、`<optgroup>`、`<hr>`；Select 與 Segmented 共用）：
 * 增減、文字與 `attributes` 列出的屬性改變時呼叫 `onChange`。
 *
 * - 退回方案的隱藏 input 也是子元素：寫入它的值就是屬性變更，只有它變動時不算，否則會無限循環。
 * - host 自己的屬性（disabled、value、label…）不是選項的變動。
 *
 * MutationObserver 在 `connect()` 時才建立：伺服器端渲染會建構元件，但不會連接它。
 */
export class ChildOptionsObserver {
  private observer?: MutationObserver;

  constructor(
    private readonly host: HTMLElement,
    private readonly attributes: string[],
    private readonly onChange: () => void,
  ) {}

  connect(): void {
    this.observer ??= new MutationObserver((records) => {
      const isFallback = (node: Node) => node instanceof HTMLInputElement;
      const relevant = records.some((record) =>
        record.type === 'childList'
          ? [...record.addedNodes, ...record.removedNodes].some((node) => !isFallback(node))
          : record.target !== this.host && !isFallback(record.target),
      );
      if (relevant) this.onChange();
    });
    this.observer.observe(this.host, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: this.attributes,
    });
  }

  disconnect(): void {
    this.observer?.disconnect();
  }
}
