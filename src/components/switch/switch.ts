import { html } from 'lit';
import { CheckableElement } from '../../internal/checkable.js';
import { checkableStyles } from '../../internal/checkable.styles.js';
import { switchStyles } from './switch.styles.js';

/**
 * Anchor UI — Switch 元件 (`<aui-switch>`)
 *
 * 開關：立即生效的開／關設定（如「自動同步」）。需要按下送出才生效的選項請用 `<aui-checkbox>`。
 * 內部是 `role="switch"` 的原生 checkbox：Space 切換，點擊預設 slot 的文字也會切換。
 *
 * 為 form-associated custom element：開啟時以 `value`（預設 `on`）提交、關閉時不提交，
 * 支援 `required`、`form.reset()` 與 `<fieldset disabled>`；不支援 ElementInternals 時退回以 light DOM 隱藏 input 提交。
 * 使用者切換時於 host 分派 `input` 與 `change`，觸發時 `checked` 已更新。
 *
 * 框架綁定的是 `checked` 而不是 `value`：Vue 用 `:checked` 加 `@change`（`v-model` 綁的是 `value`，不適用），
 * Angular 用 `[checked]` 加 `(change)`。
 *
 * @element aui-switch
 *
 * @slot - 開關旁的文字（即無障礙名稱）；不放文字時請設定 `label`
 *
 * @csspart base - 外層 `<label>`（包住開關與文字）
 * @csspart control - 內部原生 `<input type="checkbox" role="switch">`（透明地蓋在軌道上）
 * @csspart track - 軌道
 * @csspart thumb - 滑塊
 * @csspart label - 文字容器
 *
 * @fires {Event} input - 使用者切換時分派（原生事件穿出 Shadow DOM），觸發時 `checked` 已更新
 * @fires {Event} change - 使用者切換時於 `input` 之後在 host 重新分派，觸發時 `checked` 已更新
 */
export class AuiSwitch extends CheckableElement {
  static override styles = [checkableStyles, switchStyles];

  protected override readonly controlRole = 'switch';

  protected override renderIndicator() {
    return html`
      <span part="track" class="indicator track"><span part="thumb" class="thumb"></span></span>
    `;
  }
}

// 跨微前端 / 多重載入防禦註冊
if (!customElements.get('aui-switch')) {
  customElements.define('aui-switch', AuiSwitch);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-switch': AuiSwitch;
  }
}
