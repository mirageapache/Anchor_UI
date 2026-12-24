import { html } from '@open-wc/testing';
import { describeVisual } from '../../test-utils/visual.js';
import './index.js';

describeVisual('AuiProgress visual regression', [
  {
    name: 'progress-values',
    render: () => html`
      <div class="visual-frame" style="display: grid; width: 280px; gap: 16px;">
        <aui-progress value="0"></aui-progress>
        <aui-progress value="35"></aui-progress>
        <aui-progress value="100"></aui-progress>
        <aui-progress
          value="60"
          style="--aui-progress-height: 4px; --aui-progress-color: var(--color-success-solid)"
        ></aui-progress>
        <div style="padding: 12px; background-color: var(--color-base); border-radius: 8px;">
          <aui-progress value="35"></aui-progress>
        </div>
      </div>
    `,
  },
]);
