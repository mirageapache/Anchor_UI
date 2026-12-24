import { expect, fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import './index.js';
import type { AuiTabs } from './tabs.js';

const tabsOf = (el: AuiTabs) => [...el.querySelectorAll<HTMLElement>(':scope > [slot="tab"]')];

/** 相對亮度對比（WCAG 2.x） */
function contrast(a: string, b: string): number {
  const luminance = (color: string) => {
    const [r, g, bl] = color
      .match(/[\d.]+/g)!
      .slice(0, 3)
      .map((channel) => {
        const value = Number(channel) / 255;
        return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const template = () => html`
  <aui-tabs label="Settings" value="two">
    <button slot="tab" value="one">One</button>
    <button slot="tab" value="two">Two</button>
    <button slot="tab" value="three" disabled>Three</button>
    <div>Panel one</div>
    <div>Panel two</div>
    <div>Panel three</div>
  </aui-tabs>
`;

describe('AuiTabs Accessibility (<aui-tabs>)', () => {
  before(async () => {
    if (!document.getElementById('aui-tokens')) {
      const link = document.createElement('link');
      link.id = 'aui-tokens';
      link.rel = 'stylesheet';
      link.href = '/dist/tokens.css';
      document.head.appendChild(link);

      // 與其他元件 a11y 測試一致：頁面底色跟隨主題，深色模式對比度檢測才會以深色底計算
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

  for (const theme of ['light', 'dark'] as const) {
    describe(theme, () => {
      beforeEach(() => {
        if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
      });

      afterEach(() => document.documentElement.removeAttribute('data-theme'));

      it('passes the axe audit', async () => {
        const el = await fixture<AuiTabs>(template());
        await expect(el).to.be.accessible();
      });

      it('keeps selected and unselected tab text at 4.5:1 against the page', async () => {
        const el = await fixture<AuiTabs>(template());
        const page = getComputedStyle(document.body).backgroundColor;
        for (const tab of tabsOf(el).slice(0, 2)) {
          tab.style.transition = 'none';
          const ratio = contrast(getComputedStyle(tab).color, page);
          expect(ratio, tab.textContent ?? '').to.be.at.least(4.5);
        }
      });

      it('marks the selected tab with an underline, not colour alone (WCAG 1.4.1)', async () => {
        const el = await fixture<AuiTabs>(template());
        const [unselected, selected] = tabsOf(el);
        const underline = getComputedStyle(selected, '::after');
        expect(underline.content).to.not.equal('none');
        expect(underline.borderBottomStyle).to.equal('solid');
        expect(parseFloat(underline.borderBottomWidth)).to.be.at.least(2);
        expect(
          contrast(underline.borderBottomColor, getComputedStyle(document.body).backgroundColor),
        ).to.be.at.least(3);
        expect(getComputedStyle(unselected, '::after').content).to.equal('none');
        // 選取與否不改變分頁的尺寸
        expect(selected.getBoundingClientRect().height).to.equal(
          unselected.getBoundingClientRect().height,
        );
      });
    });
  }

  it('shows a focus ring on a tab and on a panel without focusable content', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div><button id="before">before</button>${template()}</div>
    `);
    const el = wrapper.querySelector('aui-tabs')!;
    await el.updateComplete;
    wrapper.querySelector<HTMLElement>('#before')!.focus();
    await sendKeys({ press: 'Tab' });
    const tab = tabsOf(el)[1];
    expect(document.activeElement === tab).to.be.true;
    expect(getComputedStyle(tab).outlineStyle).to.equal('solid');

    await sendKeys({ press: 'Tab' });
    const panel = el.querySelectorAll<HTMLElement>(':scope > div')[1];
    expect(document.activeElement === panel).to.be.true;
    expect(getComputedStyle(panel).outlineStyle).to.equal('solid');
  });

  it('gives each tab a pointer target of at least 24px (WCAG 2.5.8)', async () => {
    const el = await fixture<AuiTabs>(template());
    for (const tab of tabsOf(el)) {
      const rect = tab.getBoundingClientRect();
      expect(rect.height).to.be.at.least(24);
      expect(rect.width).to.be.at.least(24);
    }
  });
});
