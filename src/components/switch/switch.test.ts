import { expect } from '@open-wc/testing';
import './index.js';
import type { AuiSwitch } from './switch.js';
import { controlOf, create, describeCheckable } from '../../test-utils/checkable-suite.js';
import { getAxNode } from '../../test-utils/ax.js';

describeCheckable('aui-switch', 'switch');

describe('AuiSwitch (<aui-switch>)', () => {
  it('exposes its parts', async () => {
    const el = await create<AuiSwitch>('aui-switch', '', 'Sync');
    for (const part of ['base', 'control', 'track', 'thumb', 'label']) {
      expect(el.shadowRoot!.querySelector(`[part~="${part}"]`), part).to.exist;
    }
  });

  it('reports the on / off state to assistive technology', async () => {
    const el = await create<AuiSwitch>('aui-switch', 'checked', 'Sync');
    expect((await getAxNode(controlOf(el))).properties.checked).to.equal('true');
    controlOf(el).click();
    await el.updateComplete;
    expect((await getAxNode(controlOf(el))).properties.checked).to.equal('false');
  });

  it('moves the thumb when on, mirrored in RTL', async () => {
    const el = await create<AuiSwitch>('aui-switch', 'checked', 'Sync');
    const thumb = el.shadowRoot!.querySelector<HTMLElement>('.thumb')!;
    const x = () => new DOMMatrix(getComputedStyle(thumb).transform).m41;
    thumb.style.transition = 'none';
    expect(x()).to.equal(16);

    el.dir = 'rtl';
    expect(x()).to.equal(-16);

    el.checked = false;
    await el.updateComplete;
    expect(x()).to.equal(0);
  });
});
