import { expect, fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { emulateFormFallback, FORM_FALLBACK_ENVIRONMENTS } from '../../test-utils/form-fallback.js';
import { getAxNode } from '../../test-utils/ax.js';
import './index.js';
import type { AuiSelect } from './select.js';

const controlOf = (el: AuiSelect) => el.shadowRoot!.querySelector<HTMLSelectElement>('.control')!;
const labels = (el: AuiSelect) => [...controlOf(el).options].map((option) => option.label);

/** MutationObserver 的回呼在 microtask 執行，之後才重新渲染 */
async function settle(el: AuiSelect): Promise<void> {
  await Promise.resolve();
  await el.updateComplete;
}

async function create(attrs: Record<string, string> = {}, values = ['a', 'b', 'c']) {
  const el = document.createElement('aui-select');
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  for (const value of values) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value.toUpperCase();
    el.append(option);
  }
  const wrapper = await fixture<HTMLFormElement>(html`<form></form>`);
  wrapper.append(el);
  await el.updateComplete;
  return { el, form: wrapper };
}

/** 模擬使用者選擇：改變內部控制項的值並分派原生 input / change */
function choose(el: AuiSelect, value: string): void {
  const control = controlOf(el);
  control.value = value;
  control.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  control.dispatchEvent(new Event('change', { bubbles: true }));
}

describe('AuiSelect (<aui-select>)', () => {
  describe('options', () => {
    it('copies the light DOM options into the inner select and selects the first one', async () => {
      const { el } = await create();
      expect(labels(el)).to.deep.equal(['A', 'B', 'C']);
      expect(el.value).to.equal('a');
      expect(el.selectedIndex).to.equal(0);
      // 選項不在原處顯示
      expect(el.querySelector('option')!.getClientRects().length).to.equal(0);
    });

    it('honours the selected attribute when no value is set', async () => {
      const el = await fixture<AuiSelect>(html`
        <aui-select
          ><option value="a">A</option>
          <option value="b" selected>B</option></aui-select
        >
      `);
      expect(el.value).to.equal('b');
    });

    it('keeps a long selected label on one line', async () => {
      const el = await fixture<AuiSelect>(html`
        <aui-select style="width: 140px;"
          ><option>A very long option label that does not fit</option></aui-select
        >
      `);
      const short = await fixture<AuiSelect>(html`<aui-select><option>A</option></aui-select>`);
      expect(el.getBoundingClientRect().height).to.equal(short.getBoundingClientRect().height);
      expect(el.getBoundingClientRect().width).to.equal(140);
    });

    it('copies optgroups, separators and option attributes', async () => {
      const el = await fixture<AuiSelect>(html`
        <aui-select>
          <optgroup label="Group">
            <option value="a">A</option>
            <option value="b" disabled>B</option>
          </optgroup>
          <hr />
          <option value="c" label="Shown">C</option>
        </aui-select>
      `);
      const control = controlOf(el);
      expect(control.querySelector('optgroup')!.label).to.equal('Group');
      expect(control.querySelector('hr')).to.exist;
      expect(control.options[1].disabled).to.be.true;
      expect(control.options[2].label).to.equal('Shown');
    });

    it('follows options that are added, removed or changed later', async () => {
      const { el } = await create({ value: 'b' });
      const added = document.createElement('option');
      added.value = 'd';
      added.textContent = 'D';
      el.append(added);
      el.querySelector('option')!.remove();
      await settle(el);
      expect(labels(el)).to.deep.equal(['B', 'C', 'D']);
      expect(el.value).to.equal('b');

      added.textContent = 'Delta';
      el.querySelector('option')!.disabled = true;
      await settle(el);
      expect(labels(el)).to.deep.equal(['B', 'C', 'Delta']);
      expect(controlOf(el).options[0].disabled).to.be.true;
    });

    it('keeps the current selection when options change and no value was set', async () => {
      const { el, form } = await create({ name: 'm' }, ['a', 'b']);
      const first = document.createElement('option');
      first.value = 'x';
      first.textContent = 'X';
      el.prepend(first);
      await settle(el);
      expect(el.value).to.equal('a');
      expect(new FormData(form).get('m')).to.equal('a');

      // 選取的選項被移除時才由內部控制項重新決定
      el.querySelector('option[value="a"]')!.remove();
      await settle(el);
      expect(el.value).to.equal('x');
    });

    it('does not rebuild the options when its own attributes change', async () => {
      const { el } = await create();
      const before = controlOf(el).options[0];
      el.disabled = true;
      el.setAttribute('value', 'b');
      el.setAttribute('label', 'Model');
      await settle(el);
      expect(controlOf(el).options[0] === before).to.be.true;
      expect(el.value).to.equal('b');
    });

    it('hides options marked hidden and does not submit a disabled selected option', async () => {
      const el = await fixture<AuiSelect>(html`
        <aui-select name="m" value="c"
          ><option value="a">A</option>
          <option value="b" hidden>B</option>
          <option value="c" disabled>C</option></aui-select
        >
      `);
      const form = await fixture<HTMLFormElement>(html`<form></form>`);
      form.append(el);
      await settle(el);
      expect(getComputedStyle(controlOf(el).options[1]).display).to.equal('none');
      expect(el.value).to.equal('c');
      expect(new FormData(form).has('m')).to.be.false;
    });

    it('selects an option that arrives after the value was set', async () => {
      const { el, form } = await create({ name: 'm' }, []);
      el.value = 'x';
      await el.updateComplete;
      expect(el.value).to.equal('x');
      expect(el.selectedIndex).to.equal(-1);
      expect(new FormData(form).has('m'), 'no matching option').to.be.false;

      for (const value of ['w', 'x']) {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = value;
        el.append(option);
      }
      await settle(el);
      expect(controlOf(el).value).to.equal('x');
      expect(new FormData(form).get('m')).to.equal('x');
    });

    it('picks up changes made while detached', async () => {
      const { el, form } = await create();
      el.remove();
      el.querySelector('option')!.remove();
      form.append(el);
      await settle(el);
      expect(labels(el)).to.deep.equal(['B', 'C']);
    });
  });

  describe('value and defaultValue', () => {
    it('takes its initial value from the value attribute', async () => {
      const { el } = await create({ value: 'c' });
      expect(el.value).to.equal('c');
      expect(el.defaultValue).to.equal('c');
      expect(controlOf(el).value).to.equal('c');
    });

    it('follows the attribute until the value is changed, like a native control', async () => {
      const { el } = await create({ value: 'a' });
      el.setAttribute('value', 'b');
      await el.updateComplete;
      expect(el.value).to.equal('b');

      el.value = 'c';
      el.setAttribute('value', 'a');
      await el.updateComplete;
      expect(el.value).to.equal('c');
      expect(controlOf(el).value).to.equal('c');
    });

    it('applies a property value synchronously and coerces it to a string', async () => {
      const { el, form } = await create({ name: 'n' }, ['1', '2']);
      (el as unknown as { value: number }).value = 2;
      expect(el.value).to.equal('2');
      expect(controlOf(el).value).to.equal('2');
      expect(new FormData(form).get('n')).to.equal('2');
    });
  });

  describe('placeholder', () => {
    it('shows the placeholder with an empty value until something is chosen', async () => {
      const { el, form } = await create({ placeholder: 'Pick one', name: 'm' });
      const control = controlOf(el);
      expect(control.selectedOptions[0].label).to.equal('Pick one');
      expect(control.classList.contains('control--placeholder')).to.be.true;
      expect(el.value).to.equal('');
      expect(el.selectedIndex).to.equal(-1);
      // 提示選項是停用的選項：與原生 select 相同，不提交
      expect(new FormData(form).has('m')).to.be.false;

      choose(el, 'b');
      await el.updateComplete;
      expect(el.selectedIndex).to.equal(1);
      expect(control.classList.contains('control--placeholder')).to.be.false;
    });

    it('cannot be chosen and gives way to a value or a selected option', async () => {
      const { el } = await create({ placeholder: 'Pick one', value: 'b' });
      const placeholder = controlOf(el).options[0];
      expect(placeholder.disabled && placeholder.hidden).to.be.true;
      expect(el.value).to.equal('b');

      const preselected = await fixture<AuiSelect>(html`
        <aui-select placeholder="Pick"
          ><option value="a">A</option>
          <option value="b" selected>B</option></aui-select
        >
      `);
      expect(preselected.value).to.equal('b');
    });

    it('is shown when the value matches no option, and reports no selection', async () => {
      const { el, form } = await create({ placeholder: 'Pick one', name: 'm', required: '' }, [
        'a',
      ]);
      el.value = 'missing';
      await el.updateComplete;
      expect(controlOf(el).selectedOptions[0].label).to.equal('Pick one');
      expect(el.value).to.equal('missing');
      expect(el.selectedIndex).to.equal(-1);
      expect(new FormData(form).has('m')).to.be.false;
      expect(el.checkValidity()).to.be.false;

      const bare = (await create({}, [])).el;
      bare.placeholder = 'Pick';
      expect(bare.selectedIndex, 'no options at all').to.equal(-1);
    });

    it('can be added or changed later without losing the value', async () => {
      const { el } = await create({ value: 'c' });
      el.placeholder = 'Pick one';
      await el.updateComplete;
      expect(labels(el)).to.deep.equal(['Pick one', 'A', 'B', 'C']);
      expect(el.value).to.equal('c');
      expect(controlOf(el).value).to.equal('c');
    });
  });

  describe('user interaction', () => {
    it('opens with the keyboard, selects with Enter and dispatches input then change', async () => {
      const { el } = await create();
      const events: string[] = [];
      el.addEventListener('input', (event) => {
        events.push(`input:${el.value}:${event.target === el}`);
      });
      el.addEventListener('change', (event) => {
        events.push(`change:${el.value}:${event.target === el}`);
      });
      el.focus();
      expect(el.shadowRoot!.activeElement === controlOf(el)).to.be.true;
      await sendKeys({ press: 'ArrowDown' });
      await sendKeys({ press: 'ArrowDown' });
      await sendKeys({ press: 'Enter' });
      expect(el.value).to.equal('b');
      expect(events).to.deep.equal(['input:b:true', 'change:b:true']);
    });

    it('jumps to an option by typing its first character', async () => {
      const { el } = await create();
      el.focus();
      await sendKeys({ type: 'c' });
      expect(el.value).to.equal('c');
    });

    it('does not dispatch events for programmatic changes', async () => {
      const { el } = await create();
      let count = 0;
      el.addEventListener('input', () => count++);
      el.addEventListener('change', () => count++);
      el.value = 'b';
      await el.updateComplete;
      expect(count).to.equal(0);
    });

    it('cannot be focused or changed when disabled', async () => {
      const { el } = await create({ disabled: '' });
      el.focus();
      expect(el.shadowRoot!.activeElement).to.equal(null);
      expect(controlOf(el).disabled).to.be.true;
    });
  });

  describe('accessibility wiring', () => {
    it('exposes label and description on the inner select', async () => {
      const { el } = await create({ label: 'Model', description: 'Used for answers' });
      const ax = await getAxNode(controlOf(el));
      expect(ax.name).to.equal('Model');
      expect(ax.description).to.equal('Used for answers');
    });

    it('shows the error state when invalid is set', async () => {
      const { el } = await create({ invalid: '' });
      expect(controlOf(el).getAttribute('aria-invalid')).to.equal('true');
      expect(controlOf(el).classList.contains('control--invalid')).to.be.true;
    });
  });

  describe('form participation (ElementInternals)', () => {
    it('submits the selected value under its name', async () => {
      const { el, form } = await create({ name: 'model', value: 'b' });
      expect(el.form === form).to.be.true;
      expect(new FormData(form).get('model')).to.equal('b');
      el.value = 'c';
      expect(new FormData(form).get('model')).to.equal('c');
    });

    it('has the new value in FormData inside the input listener', async () => {
      const { el, form } = await create({ name: 'model' });
      let seen: FormDataEntryValue | null = null;
      el.addEventListener('input', () => (seen = new FormData(form).get('model')));
      choose(el, 'c');
      expect(seen).to.equal('c');
    });

    it('restores the default on form.reset()', async () => {
      const { el, form } = await create({ name: 'model', value: 'b' });
      choose(el, 'c');
      form.reset();
      await el.updateComplete;
      expect(el.value).to.equal('b');
      expect(new FormData(form).get('model')).to.equal('b');

      // 重設後恢復跟隨屬性
      el.setAttribute('value', 'a');
      await el.updateComplete;
      expect(el.value).to.equal('a');
    });

    it('goes back to the selected option or the placeholder on reset without a default', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <aui-select id="one"
            ><option value="a">A</option>
            <option value="b" selected>B</option></aui-select
          >
          <aui-select id="two" placeholder="Pick"><option value="a">A</option></aui-select>
        </form>
      `);
      const [one, two] = form.querySelectorAll('aui-select');
      await two.updateComplete;
      one.value = 'a';
      two.value = 'a';
      form.reset();
      await two.updateComplete;
      expect(one.value).to.equal('b');
      expect(two.value).to.equal('');
      expect(controlOf(two).selectedOptions[0].label).to.equal('Pick');
    });

    it('is not submitted inside a disabled fieldset', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <fieldset disabled>
            <aui-select name="model"><option value="a">A</option></aui-select>
          </fieldset>
        </form>
      `);
      const el = form.querySelector('aui-select')!;
      await el.updateComplete;
      expect(controlOf(el).disabled).to.be.true;
      expect(new FormData(form).has('model')).to.be.false;
      form.querySelector('fieldset')!.disabled = false;
      await el.updateComplete;
      expect(controlOf(el).disabled).to.be.false;
      expect(new FormData(form).get('model')).to.equal('a');
    });

    it('blocks submission while required and on the placeholder, and shows the error state', async () => {
      const { el, form } = await create({ name: 'model', required: '', placeholder: 'Pick one' });
      expect(el.willValidate).to.be.true;
      expect(el.validity!.valueMissing).to.be.true;
      expect(form.checkValidity()).to.be.false;
      await el.updateComplete;
      expect(controlOf(el).getAttribute('aria-invalid')).to.equal('true');
      expect(el.validationMessage).to.not.equal('');

      choose(el, 'a');
      await el.updateComplete;
      expect(form.checkValidity()).to.be.true;
      expect(controlOf(el).hasAttribute('aria-invalid')).to.be.false;
    });

    it('supports setCustomValidity', async () => {
      const { el } = await create();
      el.setCustomValidity('Not available');
      expect(el.checkValidity()).to.be.false;
      expect(el.validationMessage).to.equal('Not available');
      el.setCustomValidity('');
      expect(el.checkValidity()).to.be.true;
    });

    it('restores a saved state', async () => {
      const { el } = await create();
      el.formStateRestoreCallback('c');
      expect(el.value).to.equal('c');
    });
  });

  for (const environment of FORM_FALLBACK_ENVIRONMENTS) {
    describe(`fallback ${environment.name}`, () => {
      let restore: () => void;

      beforeEach(() => {
        restore = emulateFormFallback(environment);
      });

      afterEach(() => restore());

      it('submits through a hidden input, follows the value and resets', async () => {
        const { el, form } = await create({ name: 'model', value: 'b' });
        expect(el.form === form).to.be.true;
        expect(new FormData(form).get('model')).to.equal('b');
        // 隱藏 input 是子元素：不能被當成選項，也不能讓選項不斷重建
        expect(labels(el)).to.deep.equal(['A', 'B', 'C']);
        const before = controlOf(el).options[0];
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(controlOf(el).options[0] === before, 'options are not rebuilt in a loop').to.be.true;

        const seen: (FormDataEntryValue | null)[] = [];
        el.addEventListener('change', () => seen.push(new FormData(form).get('model')));
        choose(el, 'c');
        expect(seen).to.deep.equal(['c']);

        form.reset();
        await new Promise((resolve) => setTimeout(resolve));
        await el.updateComplete;
        expect(el.value).to.equal('b');
        expect(new FormData(form).get('model')).to.equal('b');
      });

      it('validates through the inner control', async () => {
        const { el } = await create({ required: '', placeholder: 'Pick' });
        expect(el.checkValidity()).to.be.false;
        await el.updateComplete;
        expect(controlOf(el).getAttribute('aria-invalid')).to.equal('true');
        el.value = 'a';
        expect(el.checkValidity()).to.be.true;
      });
    });
  }
});

describe('AuiSelect size custom properties', () => {
  const fixtureWith = (style: string) =>
    fixture<AuiSelect>(html`
      <aui-select label="A" style=${style}>
        <option value="a">Alpha</option>
      </aui-select>
    `);

  it('matches the input metrics by default', async () => {
    const el = await fixtureWith('');
    const control = el.shadowRoot!.querySelector<HTMLElement>('.control')!;
    const style = getComputedStyle(control);
    expect(control.getBoundingClientRect().height).to.equal(47);
    expect(style.paddingInlineStart).to.equal('14px');
    expect(style.paddingInlineEnd).to.equal('40px');
  });

  it('applies padding, font size and radius and keeps room for the arrow', async () => {
    const el = await fixtureWith(
      '--aui-select-padding-block: 6px; --aui-select-padding-inline: 10px; --aui-select-font-size: 16px; --aui-select-radius: 4px',
    );
    const control = el.shadowRoot!.querySelector<HTMLElement>('.control')!;
    const style = getComputedStyle(control);
    expect(control.getBoundingClientRect().height).to.equal(38);
    expect(style.paddingInlineStart).to.equal('10px');
    expect(style.paddingInlineEnd).to.equal('36px');
    expect(style.fontSize).to.equal('16px');
    expect(style.borderTopLeftRadius).to.equal('4px');
    const icon = el.shadowRoot!.querySelector<HTMLElement>('.icon')!;
    const gap = control.getBoundingClientRect().right - icon.getBoundingClientRect().right;
    expect(Math.round(gap)).to.equal(10); // 與內距相同
  });

  it('puts the arrow room on the left in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div dir="rtl">
        <aui-select label="A"><option value="a">Alpha</option></aui-select>
      </div>
    `);
    const el = wrapper.querySelector<AuiSelect>('aui-select')!;
    await el.updateComplete;
    const style = getComputedStyle(el.shadowRoot!.querySelector('.control')!);
    expect(style.paddingLeft).to.equal('40px');
    expect(style.paddingRight).to.equal('14px');
  });
});
