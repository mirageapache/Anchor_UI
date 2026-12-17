import { expect, fixture, html } from '@open-wc/testing';
import { getAxNode } from '../../test-utils/ax.js';
import './index.js';
import type { AuiPageHeader } from './page-header.js';

const part = (el: AuiPageHeader, name: string) =>
  el.shadowRoot!.querySelector<HTMLElement>(`[part="${name}"]`)!;

const headers = () => html`
  <div style="display: grid; gap: 32px; width: 560px">
    <aui-page-header heading="訂單 #1024" description="2026-12-16 建立，等待出貨。">
      <nav slot="breadcrumb" aria-label="階層導覽"><a href="#orders">訂單</a></nav>
      <span slot="tags">處理中</span>
      <button slot="prefix" aria-label="返回訂單列表">←</button>
      <span slot="suffix">急件</span>
      <button slot="actions">編輯</button>
      <div slot="footer"><a href="#detail">明細</a> <a href="#history">紀錄</a></div>
    </aui-page-header>
    <aui-page-header heading="帳號設定" heading-level="2"></aui-page-header>
  </div>
`;

describe('AuiPageHeader Accessibility (<aui-page-header>)', () => {
  before(async () => {
    if (!document.getElementById('aui-tokens')) {
      const link = document.createElement('link');
      link.id = 'aui-tokens';
      link.rel = 'stylesheet';
      link.href = '/dist/tokens.css';
      document.head.appendChild(link);

      const style = document.createElement('style');
      style.id = 'aui-test-base';
      style.textContent = `
        body {
          background-color: var(--color-bg, #ffffff);
          color: var(--color-text-primary, #0f172a);
        }
      `;
      document.head.appendChild(style);

      await new Promise((resolve) => {
        link.onload = resolve;
        link.onerror = resolve;
      });
    }
  });

  describe('axe-core automated WCAG audit', () => {
    it('passes axe audit in light theme', async () => {
      await expect(await fixture(headers())).to.be.accessible();
    });

    it('passes axe audit in dark theme', async () => {
      document.documentElement.setAttribute('data-theme', 'dark');
      try {
        await expect(await fixture(headers())).to.be.accessible();
      } finally {
        document.documentElement.removeAttribute('data-theme');
      }
    });
  });

  describe('semantics', () => {
    it('exposes the heading with its level and name', async () => {
      const el = await fixture<AuiPageHeader>(
        html`<aui-page-header heading="帳號設定" heading-level="2"></aui-page-header>`,
      );
      const node = await getAxNode(part(el, 'heading'));
      expect(node.role).to.equal('heading');
      expect(node.name).to.equal('帳號設定');
      expect(node.properties.level).to.equal(2);
    });

    it('does not create a banner landmark', async () => {
      const el = await fixture<AuiPageHeader>(
        html`<aui-page-header heading="A"></aui-page-header>`,
      );
      const node = await getAxNode(part(el, 'base'));
      expect(node.role).to.not.equal('banner');
    });

    it('keeps slotted content in reading order: breadcrumb, prefix, heading, suffix, actions', async () => {
      const el = await fixture<AuiPageHeader>(html`
        <aui-page-header heading="標題">
          <button slot="actions">動作</button>
          <span slot="suffix">徽章</span>
          <button slot="prefix">返回</button>
          <nav slot="breadcrumb">導覽</nav>
        </aui-page-header>
      `);
      const order = ['breadcrumb', 'prefix', 'heading', 'suffix', 'actions'].map((name) =>
        part(el, name),
      );
      for (let i = 1; i < order.length; i++) {
        // DOCUMENT_POSITION_FOLLOWING：後一個區塊在 Shadow DOM 中位於前一個之後
        expect(
          order[i - 1].compareDocumentPosition(order[i]) & Node.DOCUMENT_POSITION_FOLLOWING,
        ).to.not.equal(0);
      }
    });
  });
});
