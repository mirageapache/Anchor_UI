import { expect, fixture, html } from '@open-wc/testing';
import './index.js';
import type { AuiCheckbox } from './checkbox.js';
import { controlOf, create, describeCheckable } from '../../test-utils/checkable-suite.js';
import { getAxNode } from '../../test-utils/ax.js';

describeCheckable('aui-checkbox', 'checkbox');

const iconVisible = (el: AuiCheckbox) =>
  getComputedStyle(el.shadowRoot!.querySelector('.mark svg')!).visibility === 'visible';

describe('AuiCheckbox (<aui-checkbox>)', () => {
  it('exposes its parts and shows the check mark only when checked', async () => {
    const el = await create<AuiCheckbox>('aui-checkbox', '', 'Agree');
    for (const part of ['base', 'control', 'mark', 'label']) {
      expect(el.shadowRoot!.querySelector(`[part~="${part}"]`), part).to.exist;
    }
    expect(iconVisible(el)).to.be.false;
    el.checked = true;
    await el.updateComplete;
    expect(iconVisible(el)).to.be.true;
    expect(el.shadowRoot!.querySelector('.mark polyline')).to.exist;
  });

  describe('indeterminate', () => {
    it('shows a dash and is announced as mixed without changing checked', async () => {
      const el = await create<AuiCheckbox>('aui-checkbox', 'indeterminate name="all"', 'All');
      expect(el.indeterminate).to.be.true;
      expect(el.checked).to.be.false;
      expect(controlOf(el).indeterminate).to.be.true;
      expect(iconVisible(el)).to.be.true;
      expect(el.shadowRoot!.querySelector('.mark line')).to.exist;
      expect((await getAxNode(controlOf(el))).properties.checked).to.equal('mixed');
    });

    it('is cleared by user interaction before the listeners run', async () => {
      const el = await create<AuiCheckbox>('aui-checkbox', 'indeterminate', 'All');
      const seen: string[] = [];
      el.addEventListener('input', () => seen.push(`${el.checked}:${el.indeterminate}`));
      controlOf(el).click();
      await el.updateComplete;
      expect(seen).to.deep.equal(['true:false']);
      expect(el.hasAttribute('indeterminate')).to.be.false;
      expect(controlOf(el).indeterminate).to.be.false;
      expect(el.shadowRoot!.querySelector('.mark polyline')).to.exist;
    });

    it('does not affect the submitted value or required validation', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form><aui-checkbox name="all" indeterminate required>All</aui-checkbox></form>
      `);
      const el = form.querySelector<AuiCheckbox>('aui-checkbox')!;
      await el.updateComplete;
      expect(new FormData(form).has('all')).to.be.false;
      expect(el.validity!.valueMissing).to.be.true;

      el.checked = true;
      await el.updateComplete;
      expect(el.indeterminate, 'programmatic changes keep it').to.be.true;
      expect(new FormData(form).get('all')).to.equal('on');
    });

    it('is left alone by form.reset(), like the native checkbox', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form><aui-checkbox name="all" checked>All</aui-checkbox></form>
      `);
      const el = form.querySelector<AuiCheckbox>('aui-checkbox')!;
      el.indeterminate = true;
      el.checked = false;
      form.reset();
      await el.updateComplete;
      expect(el.checked).to.be.true;
      expect(el.indeterminate).to.be.true;
      expect(controlOf(el).indeterminate).to.be.true;
    });
  });
});
