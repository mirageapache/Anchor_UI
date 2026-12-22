import { expect, fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import type { CheckableElement } from '../internal/checkable.js';
import { emulateFormFallback, FORM_FALLBACK_ENVIRONMENTS } from './form-fallback.js';
import { getAxNode } from './ax.js';

type Tag = 'aui-switch' | 'aui-checkbox';

/** 內部原生 checkbox */
export const controlOf = (el: CheckableElement) =>
  el.shadowRoot!.querySelector<HTMLInputElement>('.control')!;

/** 以 HTML 字串建立元件（標籤名稱是變數，無法寫在 lit 範本中） */
export async function create<T extends CheckableElement>(
  tag: Tag,
  attrs = '',
  content = '',
): Promise<T> {
  const host = document.createElement('div');
  host.innerHTML = `<${tag} ${attrs}>${content}</${tag}>`;
  return fixture<T>(host.firstElementChild as T);
}

async function createInForm(tag: Tag, attrs = '', content = 'Label') {
  const form = await fixture<HTMLFormElement>(html`<form></form>`);
  form.innerHTML = `<${tag} ${attrs}>${content}</${tag}>`;
  const el = form.firstElementChild as CheckableElement;
  await el.updateComplete;
  return { form, el };
}

/** `<aui-switch>` 與 `<aui-checkbox>` 共用的行為（`CheckableElement`） */
export function describeCheckable(tag: Tag, role: 'switch' | 'checkbox'): void {
  describe(`${tag}: shared checkable behaviour`, () => {
    describe('rendering', () => {
      it('renders an unchecked native checkbox with the expected role', async () => {
        const el = await create(tag, '', 'Sync');
        const control = controlOf(el);
        expect(el.checked).to.be.false;
        expect(el.value).to.equal('on');
        expect(control.type).to.equal('checkbox');
        expect(control.checked).to.be.false;
        expect(control.getAttribute('role')).to.equal(role === 'switch' ? 'switch' : null);
        const ax = await getAxNode(control);
        expect(ax.role).to.equal(role);
        expect(ax.name).to.equal('Sync');
      });

      it('uses label as the accessible name only when there is no slotted text', async () => {
        const unlabelled = await create(tag, 'label="Auto sync"');
        expect((await getAxNode(controlOf(unlabelled))).name).to.equal('Auto sync');
        expect(unlabelled.shadowRoot!.querySelector<HTMLElement>('.label')!.hidden).to.be.true;

        const withText = await create(tag, 'label="From field"', 'Visible text');
        expect((await getAxNode(controlOf(withText))).name).to.equal('Visible text');
        expect(controlOf(withText).hasAttribute('aria-label')).to.be.false;
      });

      it('announces label as part of the description when the name comes from slotted text', async () => {
        const el = await create(tag, 'label="Notifications" description="Sent daily"', 'Email');
        const ax = await getAxNode(controlOf(el));
        expect(ax.name).to.equal('Email');
        expect(ax.description).to.equal('Notifications Sent daily');

        el.description = '';
        await el.updateComplete;
        expect((await getAxNode(controlOf(el))).description).to.equal('Notifications');
      });

      it('follows text that is added or removed later', async () => {
        const el = await create(tag, 'label="Fallback"');
        el.textContent = 'Now visible';
        await el.updateComplete;
        await el.updateComplete;
        expect(el.shadowRoot!.querySelector<HTMLElement>('.label')!.hidden).to.be.false;
        expect(controlOf(el).hasAttribute('aria-label')).to.be.false;

        el.textContent = '';
        await el.updateComplete;
        await el.updateComplete;
        expect(controlOf(el).getAttribute('aria-label')).to.equal('Fallback');
      });

      it('exposes the description to assistive technology', async () => {
        const el = await create(tag, 'description="Runs every night"', 'Sync');
        expect((await getAxNode(controlOf(el))).description).to.equal('Runs every night');
      });

      it('shows the error state when invalid is set', async () => {
        const el = await create(tag, 'invalid', 'Sync');
        expect(controlOf(el).getAttribute('aria-invalid')).to.equal('true');
        expect(el.shadowRoot!.querySelector('.base--invalid')).to.exist;
      });
    });

    describe('checked and defaultChecked', () => {
      it('takes its initial state from the checked attribute', async () => {
        const el = await create(tag, 'checked', 'Sync');
        expect(el.checked).to.be.true;
        expect(el.defaultChecked).to.be.true;
        expect(controlOf(el).checked).to.be.true;
      });

      it('follows the attribute until the state is changed, like a native checkbox', async () => {
        const el = await create(tag, '', 'Sync');
        el.setAttribute('checked', '');
        await el.updateComplete;
        expect(el.checked).to.be.true;

        el.checked = false;
        el.removeAttribute('checked');
        el.setAttribute('checked', '');
        await el.updateComplete;
        expect(el.checked, 'dirty state wins').to.be.false;
        expect(controlOf(el).checked).to.be.false;
      });

      it('coerces the property to a boolean', async () => {
        const el = await create(tag, '', 'Sync');
        (el as unknown as { checked: unknown }).checked = 'yes';
        expect(el.checked).to.equal(true);
        (el as unknown as { checked: unknown }).checked = undefined;
        expect(el.checked).to.equal(false);
      });
    });

    describe('user interaction', () => {
      it('toggles on click and dispatches input then change with checked updated', async () => {
        const el = await create(tag, '', 'Sync');
        const events: string[] = [];
        el.addEventListener('input', () => events.push(`input:${el.checked}`));
        el.addEventListener('change', () => events.push(`change:${el.checked}`));

        controlOf(el).click();
        expect(events).to.deep.equal(['input:true', 'change:true']);
        controlOf(el).click();
        expect(events.slice(2)).to.deep.equal(['input:false', 'change:false']);
      });

      it('lets input cross the shadow boundary retargeted to the host, and re-dispatches change', async () => {
        const wrapper = await fixture<HTMLDivElement>(html`<div></div>`);
        wrapper.innerHTML = `<${tag}>Sync</${tag}>`;
        const el = wrapper.firstElementChild as CheckableElement;
        await el.updateComplete;
        const targets: unknown[] = [];
        wrapper.addEventListener('input', (event) => targets.push(event.target));
        wrapper.addEventListener('change', (event) => targets.push(event.target));
        controlOf(el).click();
        expect(targets.length).to.equal(2);
        expect(targets.every((target) => target === el)).to.be.true;
      });

      it('toggles when the slotted text is clicked', async () => {
        const el = await create(tag, '', '<span id="text">Sync</span>');
        el.querySelector<HTMLElement>('#text')!.click();
        expect(el.checked).to.be.true;
      });

      it('toggles with Space from the keyboard', async () => {
        const el = await create(tag, '', 'Sync');
        el.focus();
        expect(el.shadowRoot!.activeElement === controlOf(el), 'focus is delegated').to.be.true;
        await sendKeys({ press: 'Space' });
        expect(el.checked).to.be.true;
      });

      it('toggles when the host itself is activated (el.click(), an external label)', async () => {
        const wrapper = await fixture<HTMLDivElement>(
          html`<div><label for="target">Outside</label></div>`,
        );
        const el = document.createElement(tag) as CheckableElement;
        el.id = 'target';
        wrapper.append(el);
        await el.updateComplete;
        const events: string[] = [];
        el.addEventListener('input', () => events.push('input'));
        el.addEventListener('change', () => events.push('change'));

        el.click();
        expect(el.checked).to.be.true;
        expect(events).to.deep.equal(['input', 'change']);

        wrapper.querySelector('label')!.click();
        expect(el.checked).to.be.false;

        el.disabled = true;
        await el.updateComplete;
        el.click();
        expect(el.checked).to.be.false;
      });

      it('does not toggle or take focus when disabled', async () => {
        const el = await create(tag, 'disabled', '<span id="text">Sync</span>');
        let fired = 0;
        el.addEventListener('change', () => fired++);
        el.querySelector<HTMLElement>('#text')!.click();
        controlOf(el).click();
        el.focus();
        expect(el.checked).to.be.false;
        expect(fired).to.equal(0);
        expect(el.shadowRoot!.activeElement).to.equal(null);
      });

      it('does not dispatch events for programmatic changes', async () => {
        const el = await create(tag, '', 'Sync');
        let fired = 0;
        el.addEventListener('input', () => fired++);
        el.addEventListener('change', () => fired++);
        el.checked = true;
        await el.updateComplete;
        expect(fired).to.equal(0);
        expect(controlOf(el).checked).to.be.true;
      });
    });

    describe('form participation (ElementInternals)', () => {
      it('submits value only while checked, synchronously', async () => {
        const { form, el } = await createInForm(tag, 'name="sync"');
        expect(new FormData(form).has('sync')).to.be.false;

        el.checked = true;
        expect(new FormData(form).get('sync')).to.equal('on');

        el.value = 'yes';
        await el.updateComplete;
        expect(new FormData(form).get('sync')).to.equal('yes');

        el.checked = false;
        expect(new FormData(form).has('sync')).to.be.false;
      });

      it('has the new value in FormData inside the input listener', async () => {
        const { form, el } = await createInForm(tag, 'name="sync" value="1"');
        let seen: FormDataEntryValue | null = null;
        el.addEventListener('input', () => (seen = new FormData(form).get('sync')));
        controlOf(el).click();
        expect(seen).to.equal('1');
      });

      it('joins the form named by the form attribute', async () => {
        const wrapper = await fixture<HTMLDivElement>(html`<div><form id="outer"></form></div>`);
        const el = document.createElement(tag) as CheckableElement;
        el.setAttribute('form', 'outer');
        el.setAttribute('name', 'sync');
        el.setAttribute('checked', '');
        wrapper.append(el);
        await el.updateComplete;
        const form = wrapper.querySelector('form')!;
        expect(el.form === form).to.be.true;
        expect(new FormData(form).get('sync')).to.equal('on');
      });

      it('restores the default state on form.reset()', async () => {
        const { form, el } = await createInForm(tag, 'name="sync" checked');
        el.checked = false;
        form.reset();
        expect(el.checked).to.be.true;
        expect(new FormData(form).get('sync')).to.equal('on');

        // 重設後又回到跟隨屬性的狀態
        el.removeAttribute('checked');
        await el.updateComplete;
        expect(el.checked).to.be.false;
      });

      it('is not submitted and cannot be operated inside a disabled fieldset', async () => {
        const form = await fixture<HTMLFormElement>(
          html`<form><fieldset disabled></fieldset></form>`,
        );
        const fieldset = form.querySelector('fieldset')!;
        fieldset.innerHTML = `<${tag} name="sync" checked>Sync</${tag}>`;
        const el = fieldset.firstElementChild as CheckableElement;
        await el.updateComplete;
        expect(controlOf(el).disabled).to.be.true;
        expect(new FormData(form).has('sync')).to.be.false;

        fieldset.disabled = false;
        await el.updateComplete;
        expect(controlOf(el).disabled).to.be.false;
        expect(el.disabled, 'host disabled is left alone').to.be.false;
        expect(new FormData(form).get('sync')).to.equal('on');
      });

      it('blocks submission while required and unchecked, and shows the error state', async () => {
        const { form, el } = await createInForm(tag, 'name="terms" required');
        expect(el.willValidate).to.be.true;
        expect(el.validity!.valueMissing).to.be.true;
        expect(el.validationMessage).to.not.equal('');
        expect(form.checkValidity()).to.be.false;
        await el.updateComplete;
        expect(controlOf(el).getAttribute('aria-invalid')).to.equal('true');

        controlOf(el).click();
        await el.updateComplete;
        expect(form.checkValidity()).to.be.true;
        expect(controlOf(el).hasAttribute('aria-invalid')).to.be.false;
      });

      it('reports validity right after a programmatic change', async () => {
        const { el } = await createInForm(tag, 'required');
        el.checked = true;
        expect(el.checkValidity()).to.be.true;
        el.checked = false;
        expect(el.checkValidity()).to.be.false;
      });

      it('supports setCustomValidity', async () => {
        const { form, el } = await createInForm(tag, 'name="sync"');
        el.setCustomValidity('Not allowed right now');
        expect(el.validity!.customError).to.be.true;
        expect(el.validationMessage).to.equal('Not allowed right now');
        expect(form.checkValidity()).to.be.false;
        el.setCustomValidity('');
        expect(form.checkValidity()).to.be.true;
      });

      it('restores the saved state, including unchecked', async () => {
        const { form, el } = await createInForm(tag, 'name="sync" checked');
        el.formStateRestoreCallback('unchecked');
        expect(el.checked).to.be.false;
        expect(new FormData(form).has('sync')).to.be.false;
        el.formStateRestoreCallback('checked');
        expect(el.checked).to.be.true;
        // 不是由元件保存的狀態（例如舊版本留下的值）不處理
        el.formStateRestoreCallback('on');
        el.formStateRestoreCallback(null);
        expect(el.checked).to.be.true;
      });
    });

    for (const environment of FORM_FALLBACK_ENVIRONMENTS)
      describe(`fallback ${environment.name}`, () => {
        let restore: () => void;

        beforeEach(() => {
          restore = emulateFormFallback(environment);
        });

        afterEach(() => restore());

        it('submits through a hidden input, follows the state and resets', async () => {
          const { form, el } = await createInForm(tag, 'name="sync" checked', '');
          el.label = 'Sync';
          await el.updateComplete;
          expect(el.form === form, 'form owner').to.be.true;
          expect(new FormData(form).get('sync')).to.equal('on');
          // 隱藏 input 不是文字：無障礙名稱仍由 label 提供
          expect(controlOf(el).getAttribute('aria-label')).to.equal('Sync');

          controlOf(el).click();
          await el.updateComplete;
          expect(new FormData(form).has('sync')).to.be.false;

          form.reset();
          await new Promise((resolve) => setTimeout(resolve));
          await el.updateComplete;
          expect(el.checked).to.be.true;
          expect(new FormData(form).get('sync')).to.equal('on');
        });

        it('has the new state in FormData inside the change listener', async () => {
          const { form, el } = await createInForm(tag, 'name="sync"');
          const seen: (FormDataEntryValue | null)[] = [];
          el.addEventListener('change', () => seen.push(new FormData(form).get('sync')));
          controlOf(el).click();
          controlOf(el).click();
          expect(seen).to.deep.equal(['on', null]);
        });

        it('validates through the inner control', async () => {
          const { el } = await createInForm(tag, 'required');
          expect(el.checkValidity()).to.be.false;
          expect(el.validity!.valueMissing).to.be.true;
          el.checked = true;
          expect(el.checkValidity()).to.be.true;
        });
      });
  });
}
