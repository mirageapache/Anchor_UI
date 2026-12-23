import { expect, fixture, html } from '@open-wc/testing';
import './index.js';

const sample = () => html`
  <div style="padding: 8px; display: grid; gap: 12px; width: 240px">
    <aui-progress value="40" label="上傳檔案"></aui-progress>
    <aui-progress value="100"></aui-progress>
    <aui-progress label="準備中"></aui-progress>
  </div>
`;

describe('AuiProgress Accessibility (<aui-progress>)', () => {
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
