import { expect, fixture, html } from '@open-wc/testing';
import { registerLocale } from '../../locale.js';
import { getAxNode } from '../../test-utils/ax.js';
import './index.js';
import type { AuiSpinner } from './spinner.js';

const base = (el: AuiSpinner) => el.shadowRoot!.querySelector<HTMLElement>('[part="base"]')!;
const box = (el: Element) => {
  const { width, height } = el.getBoundingClientRect();
  return `${width}x${height}`;
};

describe('AuiSpinner (<aui-spinner>)', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('lang');
  });

  it('renders the shared spinner graphic as an indeterminate progressbar named "載入中"', async () => {
    const el = await fixture<AuiSpinner>(html`<aui-spinner></aui-spinner>`);
    expect(el.size).to.equal('md');
    expect(el.getAttribute('size')).to.equal('md');
    expect(base(el).querySelector('svg.aui-spinner')).to.exist;
    const node = await getAxNode(base(el));
    expect(node.role).to.equal('progressbar');
    expect(node.name).to.equal('載入中');
    expect(base(el).hasAttribute('aria-valuenow')).to.be.false;
  });

  it('uses label as the accessible name', async () => {
    const el = await fixture<AuiSpinner>(html`<aui-spinner label="正在儲存"></aui-spinner>`);
    expect((await getAxNode(base(el))).name).to.equal('正在儲存');
    el.label = undefined;
    await el.updateComplete;
    expect((await getAxNode(base(el))).name).to.equal('載入中');
  });

  it('is decorative with an empty label', async () => {
    const wrapper = await fixture<HTMLElement>(html`
      <p><aui-spinner label=""></aui-spinner> 載入訂單中…</p>
    `);
    const el = wrapper.querySelector('aui-spinner')!;
    await el.updateComplete;
    expect(base(el).getAttribute('aria-hidden')).to.equal('true');
    expect(base(el).hasAttribute('role')).to.be.false;
    expect(base(el).hasAttribute('aria-label')).to.be.false;
    // 只含空白的 label 同樣視為裝飾
    el.label = '   ';
    await el.updateComplete;
    expect(base(el).getAttribute('aria-hidden')).to.equal('true');
  });

  it('follows the registered locale and <html lang>', async () => {
    registerLocale('fr', { status: { loading: 'Chargement' } });
    const el = await fixture<AuiSpinner>(html`<aui-spinner></aui-spinner>`);
    document.documentElement.lang = 'fr';
    await new Promise((resolve) => setTimeout(resolve));
    await el.updateComplete;
    expect(base(el).getAttribute('aria-label')).to.equal('Chargement');
  });

  it('has a fixed square size per size, independent of the inherited font', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="font-size: 30px; line-height: 2">
        <aui-spinner size="sm"></aui-spinner>
        <aui-spinner></aui-spinner>
        <aui-spinner size="lg"></aui-spinner>
      </div>
    `);
    const sizes = [...wrapper.querySelectorAll('aui-spinner')].map(box);
    expect(sizes).to.deep.equal(['16x16', '24x24', '40x40']);
  });

  it('applies --aui-spinner-size and takes its colour from the text or --aui-spinner-color', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="color: rgb(10, 20, 30); --aui-spinner-size: 20px">
        <aui-spinner size="lg"></aui-spinner>
        <aui-spinner style="--aui-spinner-color: rgb(200, 0, 0)"></aui-spinner>
      </div>
    `);
    const [inherited, custom] = [...wrapper.querySelectorAll<AuiSpinner>('aui-spinner')];
    expect(box(inherited)).to.equal('20x20');
    const stroke = (el: AuiSpinner) => getComputedStyle(base(el).querySelector('path')!).stroke;
    expect(stroke(inherited)).to.equal('rgb(10, 20, 30)');
    expect(stroke(custom)).to.equal('rgb(200, 0, 0)');
  });

  it('names a containing button unless it is decorative, and ignores inherited private properties', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="--_size: 99px">
        <button><aui-spinner></aui-spinner> 儲存</button>
        <button><aui-spinner label=""></aui-spinner> 儲存</button>
      </div>
    `);
    const [named, decorative] = [...wrapper.querySelectorAll('button')];
    expect((await getAxNode(named)).name.replace(/\s+/g, ' ').trim()).to.equal('載入中 儲存');
    expect((await getAxNode(decorative)).name.trim()).to.equal('儲存');
    expect(box(wrapper.querySelector('aui-spinner')!)).to.equal('24x24');
    // 框架可能傳入非字串
    const el = wrapper.querySelector<AuiSpinner>('aui-spinner')!;
    (el as unknown as { label: unknown }).label = 5;
    await el.updateComplete;
    expect(base(el).getAttribute('aria-label')).to.equal('5');
  });

  it('does not shrink inside a flex row and spins', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="display: flex; width: 30px">
        <aui-spinner></aui-spinner>
        <span style="white-space: nowrap">Loading a long list of things</span>
      </div>
    `);
    const el = wrapper.querySelector<AuiSpinner>('aui-spinner')!;
    expect(box(el)).to.equal('24x24');
    const svg = base(el).querySelector('svg')!;
    expect(getComputedStyle(svg).animationName).to.equal('aui-spin');
    expect(getComputedStyle(svg).animationIterationCount).to.equal('infinite');
  });

  it('is hidden by the hidden attribute', async () => {
    const el = await fixture<AuiSpinner>(html`<aui-spinner hidden></aui-spinner>`);
    expect(getComputedStyle(el).display).to.equal('none');
  });
});
