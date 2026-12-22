import { html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { describeVisual } from '../../test-utils/visual.js';
import type { AuiSelect } from './select.js';
import './index.js';

const column = 'flex-direction: column; align-items: stretch; width: 280px;';

const options = () => html`
  <option value="a">Claude Fable</option>
  <option value="b">Claude Opus</option>
  <option value="c" disabled>Claude Haiku（停用）</option>
`;

describeVisual('AuiSelect visual regression', [
  {
    name: 'select-states',
    render: () => html`
      <div class="visual-frame" style=${column}>
        <aui-select label="Model" value="b">${options()}</aui-select>
        <aui-select label="Model" placeholder="請選擇模型">${options()}</aui-select>
        <aui-select label="Model" disabled>${options()}</aui-select>
        <aui-select label="Model" invalid>${options()}</aui-select>
        <aui-select label="Model" style="width: 140px;">
          <option>A very long option label that is truncated</option>
        </aui-select>
      </div>
    `,
  },
  {
    name: 'select-open',
    render: () => html`
      <div class="visual-frame" style="${column} height: 260px;">
        <aui-select label="Model" value="b">
          <optgroup label="Anthropic">${options()}</optgroup>
          <hr />
          <option value="d">自訂模型</option>
        </aui-select>
      </div>
    `,
    setup: async (frame) => {
      const el = frame.querySelector<AuiSelect>('aui-select')!;
      await el.updateComplete;
      el.focus();
      await sendKeys({ press: 'ArrowDown' });
    },
  },
]);
