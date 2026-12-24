import { html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { describeVisual } from '../../test-utils/visual.js';
import type { AuiCheckbox } from './checkbox.js';
import './index.js';

const column = 'flex-direction: column; align-items: flex-start;';

describeVisual('AuiCheckbox visual regression', [
  {
    name: 'checkbox-states',
    render: () => html`
      <div class="visual-frame" style=${column}>
        <aui-checkbox>Off</aui-checkbox>
        <aui-checkbox checked>On</aui-checkbox>
        <aui-checkbox indeterminate>Indeterminate</aui-checkbox>
        <aui-checkbox disabled>Disabled off</aui-checkbox>
        <aui-checkbox checked disabled>Disabled on</aui-checkbox>
        <aui-checkbox invalid>Invalid</aui-checkbox>
        <aui-checkbox label="No visible text"></aui-checkbox>
        <aui-checkbox style="max-width: 220px;">
          A longer label that wraps onto a second line next to the control
        </aui-checkbox>
        <aui-checkbox checked>啟用自動同步</aui-checkbox>
      </div>
    `,
  },
  {
    name: 'checkbox-focus',
    render: () => html`
      <div class="visual-frame" style=${column}>
        <aui-checkbox checked>Focused</aui-checkbox>
      </div>
    `,
    // :focus-visible 只在鍵盤操作時出現；以 Space 切換兩次來呈現焦點環並回到原狀態
    setup: async (frame) => {
      const el = frame.querySelector<AuiCheckbox>('aui-checkbox')!;
      el.focus();
      await sendKeys({ press: 'Space' });
      await sendKeys({ press: 'Space' });
      await el.updateComplete;
    },
  },
]);
