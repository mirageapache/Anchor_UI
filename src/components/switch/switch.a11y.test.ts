import { expect, fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { getAxNode } from '../../test-utils/ax.js';
import './index.js';
import type { AuiSwitch } from './switch.js';

const controlOf = (el: AuiSwitch) => el.shadowRoot!.querySelector<HTMLInputElement>('.control')!;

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

describe('AuiSwitch Accessibility (<aui-switch>)', () => {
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

  describe('axe-core automated WCAG audit', () => {
    const templates = () => [
      html`<aui-switch>Enable sync</aui-switch>`,
      html`<aui-switch checked>Enable sync</aui-switch>`,
      html`<aui-switch label="Enable sync"></aui-switch>`,
      html`<aui-switch description="Runs every night" required>Enable sync</aui-switch>`,
      html`<aui-switch checked disabled>Enable sync</aui-switch>`,
      html`<aui-switch invalid>Enable sync</aui-switch>`,
    ];

    for (const theme of ['light', 'dark'] as const) {
      it(`passes axe audit in all states (${theme})`, async () => {
        if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
        try {
          for (const template of templates()) {
            const el = await fixture<AuiSwitch>(template);
            await expect(el).to.be.accessible();
          }
        } finally {
          document.documentElement.removeAttribute('data-theme');
        }
      });
    }
  });

  describe('non-text contrast (WCAG 1.4.11)', () => {
    for (const theme of ['light', 'dark'] as const) {
      it(`keeps the control at 3:1 against the page in both states (${theme})`, async () => {
        if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
        try {
          const page = getComputedStyle(document.body).backgroundColor;
          for (const checked of [false, true]) {
            const el = await fixture<AuiSwitch>(
              html`<aui-switch ?checked=${checked}>Sync</aui-switch>`,
            );
            const indicator = el.shadowRoot!.querySelector<HTMLElement>('.indicator')!;
            indicator.style.transition = 'none';
            const style = getComputedStyle(indicator);
            // 以填色或邊框辨識（未勾選的核取方塊只有邊框）：取兩者中對比較高的，全透明的顏色不算
            const visible = [style.backgroundColor, style.borderTopColor].filter(
              (color) => !/,\s*0\)$/.test(color),
            );
            const best = Math.max(...visible.map((color) => contrast(color, page)));
            expect(best, `checked=${checked}`).to.be.at.least(3);
          }
        } finally {
          document.documentElement.removeAttribute('data-theme');
        }
      });
    }
  });

  describe('keyboard and focus', () => {
    it('is reachable with Tab and shows a focus ring on the indicator', async () => {
      const wrapper = await fixture<HTMLDivElement>(html`
        <div><button id="before">before</button><aui-switch>Sync</aui-switch></div>
      `);
      const el = wrapper.querySelector<AuiSwitch>('aui-switch')!;
      wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
      await sendKeys({ press: 'Tab' });
      expect(el.shadowRoot!.activeElement === controlOf(el)).to.be.true;
      const indicator = el.shadowRoot!.querySelector('.indicator')!;
      expect(getComputedStyle(indicator).outlineStyle).to.equal('solid');
    });

    it('is skipped by Tab when disabled', async () => {
      const wrapper = await fixture<HTMLDivElement>(html`
        <div>
          <button id="before">before</button><aui-switch disabled>Sync</aui-switch
          ><button id="after">after</button>
        </div>
      `);
      wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
      await sendKeys({ press: 'Tab' });
      expect(document.activeElement).to.equal(wrapper.querySelector('#after'));
    });

    it('provides a pointer target of at least 24px (WCAG 2.5.8)', async () => {
      const el = await fixture<AuiSwitch>(html`<aui-switch label="Sync"></aui-switch>`);
      const rect = controlOf(el).getBoundingClientRect();
      expect(rect.height).to.be.at.least(24);
      expect(rect.width).to.be.at.least(24);
    });
  });

  describe('computed accessibility tree', () => {
    it('announces required and invalid', async () => {
      const el = await fixture<AuiSwitch>(html`<aui-switch required invalid>Sync</aui-switch>`);
      const node = await getAxNode(controlOf(el));
      // Chromium 的無障礙樹不輸出 checkbox / switch 的 required：以原生屬性確認
      expect(controlOf(el).required).to.be.true;
      expect(node.properties.invalid).to.equal('true');
    });

    it('is a switch, not a checkbox', async () => {
      const el = await fixture<AuiSwitch>(html`<aui-switch checked>Sync</aui-switch>`);
      const node = await getAxNode(controlOf(el));
      expect(node.role).to.equal('switch');
      expect(node.name).to.equal('Sync');
    });
  });
});
