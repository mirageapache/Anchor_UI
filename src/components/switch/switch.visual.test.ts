import { html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { describeVisual } from '../../test-utils/visual.js';
import type { AuiSwitch } from './switch.js';
import './index.js';

const column = 'flex-direction: column; align-items: flex-start;';

describeVisual('AuiSwitch visual regression', [
  {
    name: 'switch-states',
    render: () => html`
      <div class="visual-frame" style=${column}>
        <aui-switch>Off</aui-switch>
        <aui-switch checked>On</aui-switch>
        <aui-switch disabled>Disabled off</aui-switch>
        <aui-switch checked disabled>Disabled on</aui-switch>
        <aui-switch invalid>Invalid</aui-switch>
        <aui-switch label="No visible text"></aui-switch>
        <aui-switch style="max-width: 220px;">
          A longer label that wraps onto a second line next to the control
        </aui-switch>
        <aui-switch checked>啟用自動同步</aui-switch>
      </div>
    `,
  },
  {
    name: 'switch-focus',
    render: () => html`
      <div class="visual-frame" style=${column}>
        <aui-switch checked>Focused</aui-switch>
      </div>
    `,
    // :focus-visible 只在鍵盤操作時出現；以 Space 切換兩次來呈現焦點環並回到原狀態
    setup: async (frame) => {
      const el = frame.querySelector<AuiSwitch>('aui-switch')!;
      el.focus();
      await sendKeys({ press: 'Space' });
      await sendKeys({ press: 'Space' });
      await el.updateComplete;
    },
  },
]);
