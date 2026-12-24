import { expect, fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { getAxNode } from '../../test-utils/ax.js';
import './index.js';
import type { AuiSelect } from './select.js';

const controlOf = (el: AuiSelect) => el.shadowRoot!.querySelector<HTMLSelectElement>('.control')!;

describe('AuiSelect Accessibility (<aui-select>)', () => {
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
    const options = () =>
      html`<option value="a">Alpha</option>
        <option value="b">Beta</option>`;
    const templates = () => [
      html`<aui-select label="Model">${options()}</aui-select>`,
      html`<aui-select label="Model" placeholder="Pick a model">${options()}</aui-select>`,
      html`<aui-select label="Model" description="Used for answers" required
        >${options()}</aui-select
      >`,
      html`<aui-select label="Model" disabled>${options()}</aui-select>`,
      html`<aui-select label="Model" invalid>${options()}</aui-select>`,
    ];

    for (const theme of ['light', 'dark'] as const) {
      it(`passes axe audit in all states (${theme})`, async () => {
        if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
        try {
          for (const template of templates()) {
            const el = await fixture<AuiSelect>(template);
            await expect(el).to.be.accessible();
          }
        } finally {
          document.documentElement.removeAttribute('data-theme');
        }
      });

      it(`passes axe audit with the picker open (${theme})`, async () => {
        if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
        try {
          const el = await fixture<AuiSelect>(templates()[0]);
          el.focus();
          await sendKeys({ press: 'ArrowDown' });
          expect(controlOf(el).matches(':open')).to.be.true;
          await expect(el).to.be.accessible();
          await sendKeys({ press: 'Escape' });
        } finally {
          document.documentElement.removeAttribute('data-theme');
        }
      });
    }
  });

  describe('option contrast in the custom picker (WCAG 1.4.3)', () => {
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

    for (const theme of ['light', 'dark'] as const) {
      it(`keeps selected and unselected option text at 4.5:1 (${theme})`, async () => {
        if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
        try {
          const el = await fixture<AuiSelect>(html`
            <aui-select label="Model" value="b"
              ><option value="a">Alpha</option>
              <option value="b">Beta</option></aui-select
            >
          `);
          const control = controlOf(el);
          el.focus();
          await sendKeys({ press: 'ArrowDown' });
          const picker = getComputedStyle(control, '::picker(select)').backgroundColor;
          for (const option of control.options) {
            const ratio = contrast(getComputedStyle(option).color, picker);
            expect(ratio, `${option.value} on ${picker}`).to.be.at.least(4.5);
          }
          await sendKeys({ press: 'Escape' });
        } finally {
          document.documentElement.removeAttribute('data-theme');
        }
      });
    }
  });

  describe('keyboard and focus', () => {
    it('is reachable with Tab, shows a focus ring and closes with Escape without changing the value', async () => {
      const wrapper = await fixture<HTMLDivElement>(html`
        <div>
          <button id="before">before</button>
          <aui-select label="Model"
            ><option value="a">Alpha</option>
            <option value="b">Beta</option></aui-select
          >
        </div>
      `);
      const el = wrapper.querySelector<AuiSelect>('aui-select')!;
      await el.updateComplete;
      wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
      await sendKeys({ press: 'Tab' });
      const control = controlOf(el);
      expect(el.shadowRoot!.activeElement === control).to.be.true;
      control.style.transition = 'none';
      expect(getComputedStyle(control).boxShadow).to.not.equal('none');

      await sendKeys({ press: 'ArrowDown' });
      await sendKeys({ press: 'ArrowDown' });
      await sendKeys({ press: 'Escape' });
      expect(control.matches(':open')).to.be.false;
      expect(el.value).to.equal('a');
      expect(el.shadowRoot!.activeElement === control).to.be.true;
    });

    it('is skipped by Tab when disabled', async () => {
      const wrapper = await fixture<HTMLDivElement>(html`
        <div>
          <button id="before">before</button>
          <aui-select label="Model" disabled><option>A</option></aui-select>
          <button id="after">after</button>
        </div>
      `);
      wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
      await sendKeys({ press: 'Tab' });
      expect(document.activeElement).to.equal(wrapper.querySelector('#after'));
    });

    it('provides a pointer target of at least 24px (WCAG 2.5.8)', async () => {
      const el = await fixture<AuiSelect>(
        html`<aui-select label="Model"><option>A</option></aui-select>`,
      );
      expect(controlOf(el).getBoundingClientRect().height).to.be.at.least(24);
    });
  });

  describe('computed accessibility tree', () => {
    it('exposes a combobox with its name, description, value and states', async () => {
      const el = await fixture<AuiSelect>(html`
        <aui-select label="Model" description="Used for answers" value="b" required>
          <option value="a">Alpha</option>
          <option value="b">Beta</option>
        </aui-select>
      `);
      const ax = await getAxNode(controlOf(el));
      expect(ax.role).to.equal('combobox');
      expect(ax.name).to.equal('Model');
      expect(ax.description).to.equal('Used for answers');
      expect(controlOf(el).required).to.be.true;
      expect(controlOf(el).selectedOptions[0].label).to.equal('Beta');
    });

    it('does not announce the placeholder as a choice', async () => {
      const el = await fixture<AuiSelect>(html`
        <aui-select label="Model" placeholder="Pick a model"
          ><option value="a">Alpha</option></aui-select
        >
      `);
      const placeholder = controlOf(el).options[0];
      expect(placeholder.disabled).to.be.true;
      expect(placeholder.hidden).to.be.true;
      // 展開後也不在面板裡
      el.focus();
      await sendKeys({ press: 'ArrowDown' });
      expect(getComputedStyle(placeholder).display).to.equal('none');
      await sendKeys({ press: 'Escape' });
    });
  });
});
