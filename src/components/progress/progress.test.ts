import { expect, fixture, html } from '@open-wc/testing';
import { emulateMedia } from '@web/test-runner-commands';
import { registerLocale } from '../../locale.js';
import { getAxNode } from '../../test-utils/ax.js';
import './index.js';
import type { AuiProgress } from './progress.js';

const native = (el: AuiProgress) => el.shadowRoot!.querySelector('progress')!;

/**
 * 填滿的部分是瀏覽器的虛擬元素（::-webkit-progress-value）：getComputedStyle 讀不到它的樣式，
 * getAnimations() 也不會列出它的動畫。這裡檢查元件傳給它的自訂屬性（顏色、圓角、動畫），
 * 實際畫出來的樣子由視覺回歸測試（progress.visual.test.ts）把關。
 */
const fillVar = (el: AuiProgress, name: string) =>
  getComputedStyle(native(el)).getPropertyValue(name).trim();

describe('AuiProgress (<aui-progress>)', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('lang');
  });

  it('renders a native progress element with the value out of 100', async () => {
    const el = await fixture<AuiProgress>(html`<aui-progress value="40"></aui-progress>`);
    expect(el.value).to.equal(40);
    expect(el.max).to.equal(100);
    expect(native(el).getAttribute('part')).to.equal('base');
    expect(native(el).value).to.equal(40);
    expect(native(el).max).to.equal(100);
    expect(native(el).position).to.equal(0.4);
    const node = await getAxNode(native(el));
    expect(node.role).to.equal('progressbar');
    expect(node.name).to.equal('進度');
  });

  it('is indeterminate without a value and becomes determinate when one is set', async () => {
    const el = await fixture<AuiProgress>(html`<aui-progress></aui-progress>`);
    expect(el.value).to.be.null;
    expect(native(el).matches(':indeterminate')).to.be.true;
    expect(native(el).hasAttribute('value')).to.be.false;

    el.value = 0;
    await el.updateComplete;
    expect(native(el).matches(':indeterminate')).to.be.false;
    expect(native(el).value).to.equal(0);

    el.value = null;
    await el.updateComplete;
    expect(native(el).matches(':indeterminate')).to.be.true;

    el.setAttribute('value', '75');
    await el.updateComplete;
    expect(native(el).value).to.equal(75);
    el.removeAttribute('value');
    await el.updateComplete;
    expect(el.value).to.be.null;
    expect(native(el).matches(':indeterminate')).to.be.true;
  });

  it('treats a non-numeric value as indeterminate and clamps out-of-range values', async () => {
    const el = await fixture<AuiProgress>(html`<aui-progress value="abc"></aui-progress>`);
    expect(native(el).matches(':indeterminate')).to.be.true;
    el.value = 250;
    await el.updateComplete;
    expect(native(el).value).to.equal(100);
    el.value = -5;
    await el.updateComplete;
    expect(native(el).value).to.equal(0);
  });

  it('supports a custom max and falls back to 100 for an invalid one', async () => {
    const el = await fixture<AuiProgress>(html`<aui-progress value="3" max="12"></aui-progress>`);
    expect(native(el).max).to.equal(12);
    expect(native(el).position).to.equal(0.25);
    for (const invalid of [0, -1, Number.NaN]) {
      el.max = invalid;
      await el.updateComplete;
      expect(native(el).max, String(invalid)).to.equal(100);
    }
  });

  it('keeps values above 100 when max is larger, whatever the order they are set in', async () => {
    const el = await fixture<AuiProgress>(
      html`<aui-progress value="150" max="200"></aui-progress>`,
    );
    expect(native(el).position).to.equal(0.75);
    el.max = 1000;
    el.value = 900;
    await el.updateComplete;
    expect(native(el).position).to.equal(0.9);
    el.value = 5;
    el.max = 10;
    await el.updateComplete;
    expect(native(el).position).to.equal(0.5);
  });

  it('accepts numeric strings set as properties (framework static attributes)', async () => {
    const el = await fixture<AuiProgress>(html`<aui-progress></aui-progress>`);
    const loose = el as unknown as { value: unknown; max: unknown; label: unknown };
    loose.value = '40';
    loose.max = '200';
    loose.label = 7;
    await el.updateComplete;
    expect(native(el).position).to.equal(0.2);
    expect(native(el).getAttribute('aria-label')).to.equal('7');
    for (const invalid of ['', '  ', 'abc', undefined]) {
      loose.value = invalid;
      await el.updateComplete;
      expect(native(el).matches(':indeterminate'), String(invalid)).to.be.true;
    }
  });

  it('treats an empty or non-numeric value attribute as indeterminate and an empty max as 100', async () => {
    // 後端範本輸出空值（value=""）時是載入中，不是 0%
    const el = await fixture<AuiProgress>(html`<aui-progress value="" max=""></aui-progress>`);
    expect(native(el).matches(':indeterminate')).to.be.true;
    expect(native(el).max).to.equal(100);

    el.setAttribute('value', '30');
    await el.updateComplete;
    expect(native(el).position).to.equal(0.3);

    el.setAttribute('value', 'abc');
    await el.updateComplete;
    expect(native(el).matches(':indeterminate')).to.be.true;

    el.setAttribute('value', '30');
    el.removeAttribute('value');
    await el.updateComplete;
    expect(native(el).matches(':indeterminate')).to.be.true;
  });

  it('stays indeterminate while the indeterminate property is set', async () => {
    const el = await fixture<AuiProgress>(
      html`<aui-progress value="0" indeterminate></aui-progress>`,
    );
    expect(el.indeterminate).to.be.true;
    expect(native(el).matches(':indeterminate')).to.be.true;
    el.indeterminate = false;
    await el.updateComplete;
    expect(native(el).matches(':indeterminate')).to.be.false;
    expect(native(el).value).to.equal(0);
    expect(el.hasAttribute('indeterminate')).to.be.false;
  });

  it('has a default width where the width depends on the content', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="display: flex; align-items: center; gap: 8px; width: 400px">
        <span>上傳中</span>
        <aui-progress value="40"></aui-progress>
        <aui-progress value="40" style="flex: 1"></aui-progress>
      </div>
    `);
    const [fixed, flexible] = [...wrapper.querySelectorAll<AuiProgress>('aui-progress')];
    await flexible.updateComplete;
    expect(fixed.getBoundingClientRect().width).to.equal(160);
    expect(native(fixed).getBoundingClientRect().width).to.equal(160);
    expect(flexible.getBoundingClientRect().width).to.be.greaterThan(160);
    const inline = await fixture<HTMLElement>(
      html`<span style="display: inline-block"><aui-progress></aui-progress></span>`,
    );
    expect(inline.getBoundingClientRect().width).to.equal(160);
  });

  it('is not affected by same-named custom properties on an ancestor', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="--_animation: spin 1s infinite; --_direction: reverse; --_size: 99px">
        <aui-progress value="40"></aui-progress>
      </div>
    `);
    const el = wrapper.querySelector<AuiProgress>('aui-progress')!;
    await el.updateComplete;
    expect(fillVar(el, '--_animation')).to.equal('none');
    expect(fillVar(el, '--_direction')).to.equal('normal');
  });

  it('uses label as the accessible name, falling back to the locale table', async () => {
    const el = await fixture<AuiProgress>(
      html`<aui-progress value="10" label="上傳檔案"></aui-progress>`,
    );
    expect((await getAxNode(native(el))).name).to.equal('上傳檔案');
    // 進度條一定要有名稱：空字串回到預設文字
    el.label = '';
    await el.updateComplete;
    expect(native(el).getAttribute('aria-label')).to.equal('進度');

    registerLocale('fr', { progress: { label: 'Progression' } });
    document.documentElement.lang = 'fr';
    await new Promise((resolve) => setTimeout(resolve));
    await el.updateComplete;
    expect(native(el).getAttribute('aria-label')).to.equal('Progression');
  });

  it('fills its container and is 8px high whatever the inherited font', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="width: 200px; font-size: 30px; line-height: 2">
        <aui-progress value="25"></aui-progress>
      </div>
    `);
    const el = wrapper.querySelector<AuiProgress>('aui-progress')!;
    await el.updateComplete;
    const rect = el.getBoundingClientRect();
    expect(rect.width).to.equal(200);
    expect(rect.height).to.equal(8);
    expect(getComputedStyle(native(el)).appearance).to.equal('none');
    // 確定的進度沒有動畫
    expect(fillVar(el, '--_animation')).to.equal('none');
  });

  it('applies the height, colour, track and radius custom properties', async () => {
    const el = await fixture<AuiProgress>(html`
      <aui-progress
        value="50"
        style="--aui-progress-height: 4px; --aui-progress-color: rgb(1, 2, 3); --aui-progress-track-color: rgb(4, 5, 6); --aui-progress-radius: 2px"
      ></aui-progress>
    `);
    expect(el.getBoundingClientRect().height).to.equal(4);
    const style = getComputedStyle(native(el));
    expect(style.backgroundColor).to.equal('rgb(4, 5, 6)');
    expect(style.borderTopLeftRadius).to.equal('2px');
    expect(fillVar(el, '--_fill')).to.equal('rgb(1, 2, 3)');
    expect(fillVar(el, '--_radius')).to.equal('2px');
  });

  it('animates a segment along the track while indeterminate, reversed in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="width: 200px">
        <aui-progress></aui-progress>
        <aui-progress dir="rtl"></aui-progress>
      </div>
    `);
    const [ltr, rtl] = [...wrapper.querySelectorAll<AuiProgress>('aui-progress')];
    await rtl.updateComplete;
    expect(fillVar(ltr, '--_animation')).to.match(
      /^aui-progress-indeterminate 1\.5s infinite linear\s+normal$/,
    );
    expect(fillVar(rtl, '--_animation')).to.match(/\s+reverse$/);

    // 有了數值就停止
    ltr.value = 10;
    await ltr.updateComplete;
    expect(fillVar(ltr, '--_animation')).to.equal('none');
  });

  it('slows the indeterminate animation down instead of stopping it for reduced motion', async () => {
    const el = await fixture<AuiProgress>(html`<aui-progress></aui-progress>`);
    await emulateMedia({ reducedMotion: 'reduce' });
    try {
      expect(fillVar(el, '--_animation')).to.match(/^aui-progress-indeterminate 10s infinite/);
    } finally {
      await emulateMedia({ reducedMotion: 'no-preference' });
    }
  });

  it('is hidden by the hidden attribute', async () => {
    const el = await fixture<AuiProgress>(html`<aui-progress hidden></aui-progress>`);
    expect(getComputedStyle(el).display).to.equal('none');
  });
});
