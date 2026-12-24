import { html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { describeVisual } from '../../test-utils/visual.js';
import type { AuiTabs } from './tabs.js';
import './index.js';

const column = 'flex-direction: column; align-items: stretch; width: 420px;';

describeVisual('AuiTabs visual regression', [
  {
    name: 'tabs-default',
    render: () => html`
      <div class="visual-frame" style=${column}>
        <aui-tabs label="助理設定" value="model">
          <button slot="tab" value="basic">基本資料</button>
          <button slot="tab" value="model">模型</button>
          <button slot="tab" value="kb">Knowledge base</button>
          <button slot="tab" value="adv" disabled>進階</button>
          <div>基本資料的內容</div>
          <div>模型的內容：選擇回答時使用的模型。</div>
          <div>Knowledge base content</div>
          <div>進階設定</div>
        </aui-tabs>
      </div>
    `,
  },
  {
    name: 'tabs-overflow-focus',
    render: () => html`
      <div class="visual-frame" style="${column} width: 280px;">
        <aui-tabs label="Sections">
          ${[1, 2, 3, 4, 5, 6].map(
            (n) => html`<button slot="tab" value=${String(n)}>Section ${n}</button>`,
          )}
          ${[1, 2, 3, 4, 5, 6].map((n) => html`<div>Panel ${n}</div>`)}
        </aui-tabs>
      </div>
    `,
    // 以鍵盤移到中間的分頁：呈現焦點環、捲動後兩端的漸層
    setup: async (frame) => {
      const el = frame.querySelector<AuiTabs>('aui-tabs')!;
      await el.updateComplete;
      el.querySelector<HTMLElement>('[slot="tab"]')!.focus();
      await sendKeys({ press: 'ArrowRight' });
      await sendKeys({ press: 'ArrowRight' });
      await sendKeys({ press: 'ArrowRight' });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    },
  },
]);
