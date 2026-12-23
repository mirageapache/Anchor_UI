import { html } from '@open-wc/testing';
import { describeVisual } from '../../test-utils/visual.js';
import './index.js';

describeVisual('AuiSpinner visual regression', [
  {
    name: 'spinner-sizes',
    render: () => html`
      <div class="visual-frame">
        <aui-spinner size="sm"></aui-spinner>
        <aui-spinner></aui-spinner>
        <aui-spinner size="lg"></aui-spinner>
        <aui-spinner style="color: var(--color-brand-500)"></aui-spinner>
        <span style="font-size: 14px; color: var(--color-text-secondary)">
          <aui-spinner size="sm" label=""></aui-spinner> 載入訂單中…
        </span>
      </div>
    `,
  },
]);
