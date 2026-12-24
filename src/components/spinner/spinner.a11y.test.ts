import { expect, fixture, html } from '@open-wc/testing';
import './index.js';

const sample = () => html`
  <div style="padding: 8px">
    <aui-spinner></aui-spinner>
    <aui-spinner size="sm" label="正在儲存"></aui-spinner>
    <p><aui-spinner size="sm" label=""></aui-spinner> 載入訂單中…</p>
  </div>
`;

describe('AuiSpinner Accessibility (<aui-spinner>)', () => {
  before(async () => {
    if (!document.getElementById('aui-tokens')) {
      const link = document.createElement('link');
      link.id = 'aui-tokens';
      link.rel = 'stylesheet';
      link.href = '/dist/tokens.css';
      document.head.appendChild(link);
      const style = document.createElement('style');
      style.textContent =
        'body { background-color: var(--color-bg, #ffffff); color: var(--color-text-primary, #0f172a); }';
      document.head.appendChild(style);
      await new Promise((resolve) => {
        link.onload = resolve;
        link.onerror = resolve;
      });
    }
  });

  for (const theme of ['light', 'dark'] as const) {
    it(`passes axe audit in the ${theme} theme`, async () => {
      if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
      try {
        await expect(await fixture(sample())).to.be.accessible();
      } finally {
        document.documentElement.removeAttribute('data-theme');
      }
    });
  }
});
