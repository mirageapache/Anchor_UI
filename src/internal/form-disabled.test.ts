import { expect, fixture, html } from '@open-wc/testing';
import type { LitElement } from 'lit';
import '../components/index.js';

/**
 * 以 property 切換 `disabled`：Lit 在算好 render() 之後才反映屬性，屬性增減觸發的 formDisabledCallback
 * 落在同一次更新之內。內部控制項必須跟上最後的狀態（Angular 的 control.enable() / disable() 走的就是 property）。
 */
const CONTROLS: Record<string, string> = {
  'aui-input': '.control',
  'aui-select': '.control',
  'aui-switch': '.control',
  'aui-checkbox': '.control',
  'aui-button': 'button',
};

type DisableableElement = LitElement & { disabled: boolean };

/** 等到沒有待處理的更新（補上的那一次更新也結束） */
async function settled(element: LitElement): Promise<void> {
  for (let turn = 0; turn < 5; turn += 1) await element.updateComplete;
}

describe('disabled toggled through the property', () => {
  for (const [tag, selector] of Object.entries(CONTROLS)) {
    it(`<${tag}> enables its inner control again`, async () => {
      const element = document.createElement(tag) as DisableableElement;
      (await fixture<HTMLDivElement>(html`<div></div>`)).append(element);
      await settled(element);
      const inner = () =>
        element.shadowRoot!.querySelector<HTMLInputElement | HTMLButtonElement>(selector)!;

      element.disabled = true;
      await settled(element);
      expect(inner().disabled, 'disabled').to.be.true;
      expect(element.matches(':disabled')).to.be.true;

      element.disabled = false;
      await settled(element);
      expect(element.hasAttribute('disabled')).to.be.false;
      expect(inner().disabled, 'enabled again').to.be.false;

      // 同一個 task 內連續切換：以最後的值為準
      element.disabled = true;
      await element.updateComplete;
      element.disabled = false;
      element.disabled = true;
      await settled(element);
      expect(inner().disabled, 'disabled after toggling twice').to.be.true;
    });
  }

  it('<aui-segmented> enables its options again', async () => {
    const element = await fixture<DisableableElement>(html`
      <aui-segmented
        .options=${[
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
        ]}
      ></aui-segmented>
    `);
    const buttons = () => [...element.shadowRoot!.querySelectorAll('button')];
    element.disabled = true;
    await settled(element);
    expect(buttons().every((button) => button.disabled)).to.be.true;

    element.disabled = false;
    await settled(element);
    expect(buttons().some((button) => button.disabled)).to.be.false;
  });

  it('follows a <fieldset disabled> that is enabled again', async () => {
    const fieldset = await fixture<HTMLFieldSetElement>(html`
      <fieldset disabled><aui-input></aui-input></fieldset>
    `);
    const input = fieldset.querySelector<DisableableElement>('aui-input')!;
    await settled(input);
    const inner = input.shadowRoot!.querySelector<HTMLInputElement>('.control')!;
    expect(inner.disabled).to.be.true;

    fieldset.disabled = false;
    await settled(input);
    expect(inner.disabled).to.be.false;
  });
});
