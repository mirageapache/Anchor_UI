import { aTimeout, expect, fixture, html } from '@open-wc/testing';
import '../button/index.js';
import { sendKeys } from '@web/test-runner-commands';
import './index.js';
import type { AuiInput } from './input.js';
import { emulateFormFallback, FORM_FALLBACK_ENVIRONMENTS } from '../../test-utils/form-fallback.js';

/** 取得內部原生控制項 */
const controlOf = (el: AuiInput) =>
  el.shadowRoot!.querySelector<HTMLInputElement | HTMLTextAreaElement>('.control')!;

/** 聚焦輸入框並以鍵盤在既有內容後方輸入文字（真實的使用者輸入路徑） */
async function typeInto(el: AuiInput, text: string): Promise<void> {
  el.focus();
  // delegatesFocus 聚焦時與 Tab 相同會全選內容，先把游標移到結尾以免覆蓋
  // （email 等類型不支援選取範圍，且這些測試中皆為空值，不需處理）
  const control = controlOf(el);
  if (control.value) control.setSelectionRange(control.value.length, control.value.length);
  await sendKeys({ type: text });
  await el.updateComplete;
}

describe('AuiInput (<aui-input>)', () => {
  describe('rendering', () => {
    it('renders a single-line input with default properties', async () => {
      const el = await fixture<AuiInput>(html`<aui-input></aui-input>`);
      expect(el.value).to.equal('');
      expect(el.type).to.equal('text');
      expect(el.multiline).to.be.false;

      const control = controlOf(el);
      expect(control.localName).to.equal('input');
      expect(control.getAttribute('part')).to.equal('control');
      expect(control.type).to.equal('text');
      expect(control.hasAttribute('aria-invalid')).to.be.false;
      expect(getComputedStyle(control).fontFamily).to.contain('monospace');
    });

    it('uses the font from --aui-input-font-family when set', async () => {
      const el = await fixture<AuiInput>(
        html`<aui-input style="--aui-input-font-family: serif"></aui-input>`,
      );
      expect(getComputedStyle(controlOf(el)).fontFamily).to.equal('serif');
    });

    it('passes inputmode to the control only when set', async () => {
      const el = await fixture<AuiInput>(html`<aui-input inputmode="numeric"></aui-input>`);
      expect(el.inputMode).to.equal('numeric');
      expect(controlOf(el).getAttribute('inputmode')).to.equal('numeric');

      el.inputMode = '';
      await el.updateComplete;
      expect(controlOf(el).hasAttribute('inputmode')).to.be.false;
    });

    it('renders a textarea with the given rows when multiline', async () => {
      const el = await fixture<AuiInput>(
        html`<aui-input multiline rows="5" value=${'line 1\nline 2'}></aui-input>`,
      );
      const control = controlOf(el);
      expect(control.localName).to.equal('textarea');
      expect((control as HTMLTextAreaElement).rows).to.equal(5);
      expect(control.value).to.equal('line 1\nline 2');
      expect(getComputedStyle(control).resize).to.equal('vertical');
    });

    it('passes native constraints and hints to the inner control', async () => {
      const el = await fixture<AuiInput>(html`
        <aui-input
          type="email"
          placeholder="name@example.com"
          minlength="3"
          maxlength="20"
          pattern=".+@example\\.com"
          autocomplete="email"
          required
          readonly
        ></aui-input>
      `);
      const control = controlOf(el) as HTMLInputElement;
      expect(control.type).to.equal('email');
      expect(control.placeholder).to.equal('name@example.com');
      expect(control.minLength).to.equal(3);
      expect(control.maxLength).to.equal(20);
      expect(control.pattern).to.equal('.+@example\\.com');
      expect(control.autocomplete).to.equal('email');
      expect(control.required).to.be.true;
      expect(control.readOnly).to.be.true;
    });

    it('falls back to a text input for unsupported types instead of throwing', async () => {
      const el = await fixture<AuiInput>(
        html`<aui-input type="file" value="report.pdf"></aui-input>`,
      );
      const control = controlOf(el) as HTMLInputElement;
      expect(control.type).to.equal('text');
      expect(control.value).to.equal('report.pdf');
      expect(el.value).to.equal('report.pdf');

      for (const type of ['checkbox', 'date', '']) {
        el.type = type as AuiInput['type'];
        await el.updateComplete;
        expect(control.type, `type="${type}"`).to.equal('text');
      }

      el.type = 'password';
      await el.updateComplete;
      expect(control.type).to.equal('password');
    });

    it('shows the error state after a blocked submit, until the value is valid or the form resets', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form><aui-input name="must" required></aui-input></form>
      `);
      const el = form.querySelector<AuiInput>('aui-input')!;
      const inner = () => el.shadowRoot!.querySelector<HTMLInputElement>('.control')!;
      expect(inner().hasAttribute('aria-invalid')).to.be.false;

      expect(form.checkValidity(), 'the untouched required field blocks the form').to.be.false;
      await el.updateComplete;
      expect(inner().getAttribute('aria-invalid')).to.equal('true');
      expect(inner().classList.contains('control--invalid')).to.be.true;

      el.value = 'filled';
      await el.updateComplete;
      expect(inner().hasAttribute('aria-invalid')).to.be.false;

      el.value = '';
      form.checkValidity();
      await el.updateComplete;
      expect(inner().getAttribute('aria-invalid')).to.equal('true');
      form.reset();
      await el.updateComplete;
      expect(inner().hasAttribute('aria-invalid')).to.be.false;
    });

    it('marks the control invalid with aria-invalid when invalid is set', async () => {
      const el = await fixture<AuiInput>(html`<aui-input invalid></aui-input>`);
      const control = controlOf(el);
      expect(control.getAttribute('aria-invalid')).to.equal('true');
      expect(control.classList.contains('control--invalid')).to.be.true;

      el.invalid = false;
      await el.updateComplete;
      expect(control.hasAttribute('aria-invalid')).to.be.false;
    });

    it('delegates focus to the inner control', async () => {
      const el = await fixture<AuiInput>(html`<aui-input></aui-input>`);
      el.focus();
      expect(el.shadowRoot!.activeElement).to.equal(controlOf(el));
    });
  });

  describe('value and defaultValue', () => {
    it('uses the value attribute as the default value', async () => {
      const el = await fixture<AuiInput>(html`<aui-input value="hello"></aui-input>`);
      expect(el.defaultValue).to.equal('hello');
      expect(el.value).to.equal('hello');
      expect(controlOf(el).value).to.equal('hello');
    });

    it('follows the value attribute until the value is changed (dirty value flag)', async () => {
      const el = await fixture<AuiInput>(html`<aui-input value="a"></aui-input>`);
      el.setAttribute('value', 'b');
      await el.updateComplete;
      expect(el.value).to.equal('b');

      el.value = 'typed';
      el.setAttribute('value', 'c');
      await el.updateComplete;
      expect(el.value).to.equal('typed');
      expect(el.defaultValue).to.equal('c');
    });

    it('renders programmatic value changes into the control', async () => {
      const el = await fixture<AuiInput>(html`<aui-input></aui-input>`);
      el.value = 'set by code';
      await el.updateComplete;
      expect(controlOf(el).value).to.equal('set by code');
    });

    it('treats null / undefined as an empty string', async () => {
      const el = await fixture<AuiInput>(html`<aui-input value="x"></aui-input>`);
      el.value = null as unknown as string;
      expect(el.value).to.equal('');
    });
  });

  describe('events', () => {
    it('dispatches input on the host with the value already updated', async () => {
      const el = await fixture<AuiInput>(html`<aui-input></aui-input>`);
      const seen: Array<{ target: EventTarget | null; value: string }> = [];
      el.addEventListener('input', (event) => seen.push({ target: event.target, value: el.value }));

      await typeInto(el, 'ab');
      expect(seen.map((entry) => entry.value)).to.deep.equal(['a', 'ab']);
      expect(seen.every((entry) => entry.target === el)).to.be.true;
    });

    it('re-dispatches change on the host exactly once, with the value updated', async () => {
      const wrapper = await fixture<HTMLDivElement>(html`<div><aui-input></aui-input></div>`);
      const el = wrapper.querySelector<AuiInput>('aui-input')!;
      const values: string[] = [];
      wrapper.addEventListener('change', (event) => {
        expect(event.target).to.equal(el);
        values.push(el.value);
      });

      await typeInto(el, 'xyz');
      controlOf(el).blur();
      expect(values).to.deep.equal(['xyz']);
    });

    it('fires input and change on multiline textareas too', async () => {
      const el = await fixture<AuiInput>(html`<aui-input multiline></aui-input>`);
      const events: string[] = [];
      el.addEventListener('input', () => events.push(`input:${el.value}`));
      el.addEventListener('change', () => events.push(`change:${el.value}`));

      await typeInto(el, 'hi');
      controlOf(el).blur();
      expect(events).to.deep.equal(['input:h', 'input:hi', 'change:hi']);
    });

    it('clear() empties the value and dispatches input and change', async () => {
      const el = await fixture<AuiInput>(html`<aui-input value="text"></aui-input>`);
      const events: string[] = [];
      el.addEventListener('input', (event) => {
        expect((event as Event).composed).to.be.true;
        events.push(`input:${el.value}`);
      });
      el.addEventListener('change', () => events.push(`change:${el.value}`));

      el.clear();
      expect(el.value).to.equal('');
      expect(events).to.deep.equal(['input:', 'change:']);

      // 已為空值時不重複分派
      el.clear();
      expect(events).to.have.length(2);
    });

    it('clear() does nothing when disabled or readonly', async () => {
      for (const template of [
        html`<aui-input value="keep" disabled></aui-input>`,
        html`<aui-input value="keep" readonly></aui-input>`,
      ]) {
        const el = await fixture<AuiInput>(template);
        let dispatched = 0;
        el.addEventListener('input', () => dispatched++);
        el.clear();
        expect(el.value).to.equal('keep');
        expect(dispatched).to.equal(0);
      }
    });
  });

  describe('framework binding contract (Vue v-model / Angular DefaultValueAccessor)', () => {
    /**
     * 依 Vue vModelText 與 Angular DefaultValueAccessor 的演算法，在 host 上綁定 model：
     * 讀取 event.target.value、輸入法組字期間忽略 input、compositionend 時對 event.target 重新分派 input。
     * 這依賴瀏覽器把 Shadow DOM 內的事件 retarget 到 host（happy-dom 不支援，因此於此以真實 Chromium 驗證）。
     */
    function bindModel(el: AuiInput): { model: string } {
      const state = { model: el.value };
      type Composing = EventTarget & { composing?: boolean; value: string };
      el.addEventListener('compositionstart', (event) => {
        (event.target as Composing).composing = true;
      });
      el.addEventListener('compositionend', (event) => {
        const target = event.target as Composing;
        if (!target.composing) return;
        target.composing = false;
        target.dispatchEvent(new Event('input'));
      });
      el.addEventListener('input', (event) => {
        const target = event.target as Composing;
        if (target.composing) return;
        state.model = target.value;
      });
      return state;
    }

    it('retargets input and composition events to the host', async () => {
      const el = await fixture<AuiInput>(html`<aui-input></aui-input>`);
      const targets: Array<EventTarget | null> = [];
      for (const type of ['compositionstart', 'input', 'compositionend']) {
        el.addEventListener(type, (event) => targets.push(event.target));
      }
      const control = controlOf(el);
      control.dispatchEvent(
        new CompositionEvent('compositionstart', { bubbles: true, composed: true }),
      );
      control.value = 'x';
      control.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
      control.dispatchEvent(
        new CompositionEvent('compositionend', { bubbles: true, composed: true }),
      );
      expect(targets).to.have.length(3);
      expect(targets.every((target) => target === el)).to.be.true;
    });

    it('fires blur on the host when focus leaves (Angular touched state)', async () => {
      const wrapper = await fixture<HTMLDivElement>(
        html`<div><aui-input></aui-input><button>next</button></div>`,
      );
      const el = wrapper.querySelector<AuiInput>('aui-input')!;
      const targets: Array<EventTarget | null> = [];
      el.addEventListener('blur', (event) => targets.push(event.target));

      el.focus();
      wrapper.querySelector('button')!.focus();
      expect(targets).to.deep.equal([el]);
    });

    it('lets a framework model wait for IME composition to finish', async () => {
      const el = await fixture<AuiInput>(html`<aui-input value="Hello"></aui-input>`);
      const binding = bindModel(el);
      const control = controlOf(el);
      const compose = (text: string) => {
        control.value = text;
        control.dispatchEvent(
          new InputEvent('input', { bubbles: true, composed: true, isComposing: true }),
        );
      };

      control.dispatchEvent(
        new CompositionEvent('compositionstart', { bubbles: true, composed: true }),
      );
      compose('ㄋ');
      compose('ㄋㄧˇ');
      compose('你');
      expect(binding.model, 'not synced while composing').to.equal('Hello');
      expect(el.value, 'the element itself follows every input').to.equal('你');

      control.dispatchEvent(
        new CompositionEvent('compositionend', { bubbles: true, composed: true }),
      );
      expect(binding.model).to.equal('你');
    });
  });

  describe('form participation (ElementInternals)', () => {
    it('submits its name and value with the form', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form><aui-input name="token" value="abc"></aui-input></form>
      `);
      const el = form.querySelector<AuiInput>('aui-input')!;
      expect(el.form).to.equal(form);
      expect(new FormData(form).get('token')).to.equal('abc');

      await typeInto(el, '123');
      expect(new FormData(form).get('token')).to.equal('abc123');
    });

    it('submits an empty value when never edited (like a native input)', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form><aui-input name="untouched"></aui-input></form>
      `);
      expect(new FormData(form).has('untouched')).to.be.true;
      expect(new FormData(form).get('untouched')).to.equal('');
    });

    it('updates the form value synchronously, before host input listeners run', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form><aui-input name="q"></aui-input></form>
      `);
      const el = form.querySelector<AuiInput>('aui-input')!;
      const snapshots: Array<FormDataEntryValue | null> = [];
      el.addEventListener('input', () => snapshots.push(new FormData(form).get('q')));
      await typeInto(el, 'z');
      expect(snapshots).to.deep.equal(['z']);
    });

    it('blocks submission while required and empty', async () => {
      let submitted = 0;
      const form = await fixture<HTMLFormElement>(html`
        <form
          @submit=${(event: Event) => {
            event.preventDefault();
            submitted++;
          }}
        >
          <aui-input name="title" required></aui-input>
        </form>
      `);
      const el = form.querySelector<AuiInput>('aui-input')!;
      expect(el.willValidate).to.be.true;
      expect(el.checkValidity()).to.be.false;
      expect(el.validity?.valueMissing).to.be.true;
      expect(el.validationMessage).to.not.equal('');

      form.requestSubmit();
      expect(submitted).to.equal(0);

      await typeInto(el, 'ok');
      expect(el.checkValidity()).to.be.true;
      form.requestSubmit();
      expect(submitted).to.equal(1);
    });

    it('re-validates after programmatic value changes', async () => {
      const el = await fixture<AuiInput>(html`<aui-input required></aui-input>`);
      expect(el.checkValidity()).to.be.false;
      el.value = 'filled';
      await el.updateComplete;
      expect(el.checkValidity()).to.be.true;
    });

    it('mirrors native type and length constraints of the inner control', async () => {
      const el = await fixture<AuiInput>(html`<aui-input type="email"></aui-input>`);
      await typeInto(el, 'not-an-email');
      expect(el.validity?.typeMismatch).to.be.true;
      expect(el.checkValidity()).to.be.false;
    });

    it('supports setCustomValidity()', async () => {
      const el = await fixture<AuiInput>(html`<aui-input value="taken"></aui-input>`);
      el.setCustomValidity('此名稱已被使用');
      expect(el.checkValidity()).to.be.false;
      expect(el.validity?.customError).to.be.true;
      expect(el.validationMessage).to.equal('此名稱已被使用');

      // 重新渲染後仍保留自訂錯誤
      el.placeholder = 'changed';
      await el.updateComplete;
      expect(el.validity?.customError).to.be.true;

      el.setCustomValidity('');
      expect(el.checkValidity()).to.be.true;
    });

    it('is barred from validation while readonly', async () => {
      const el = await fixture<AuiInput>(html`<aui-input required readonly></aui-input>`);
      expect(el.willValidate).to.be.false;
      expect(el.checkValidity()).to.be.true;
    });

    it('restores the default value on form.reset()', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form><aui-input name="note" value="initial"></aui-input></form>
      `);
      const el = form.querySelector<AuiInput>('aui-input')!;
      await typeInto(el, ' edited');
      expect(el.value).to.equal('initial edited');

      form.reset();
      await el.updateComplete;
      expect(el.value).to.equal('initial');
      expect(controlOf(el).value).to.equal('initial');
      expect(new FormData(form).get('note')).to.equal('initial');

      // reset 後回到「未改動」狀態，再次跟隨 value 屬性
      el.setAttribute('value', 'next default');
      await el.updateComplete;
      expect(el.value).to.equal('next default');
    });

    it('is disabled by a disabled fieldset and excluded from submission', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <fieldset><aui-input name="city" value="Taipei"></aui-input></fieldset>
        </form>
      `);
      const fieldset = form.querySelector('fieldset')!;
      const el = form.querySelector<AuiInput>('aui-input')!;

      fieldset.disabled = true;
      await el.updateComplete;
      expect(controlOf(el).disabled).to.be.true;
      expect(el.disabled, 'own disabled property is untouched').to.be.false;
      expect(new FormData(form).has('city')).to.be.false;

      fieldset.disabled = false;
      await el.updateComplete;
      expect(controlOf(el).disabled).to.be.false;
      expect(new FormData(form).get('city')).to.equal('Taipei');
    });

    it('is excluded from submission when disabled', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form><aui-input name="secret" value="x" disabled></aui-input></form>
      `);
      expect(new FormData(form).has('secret')).to.be.false;
      expect(controlOf(form.querySelector<AuiInput>('aui-input')!).disabled).to.be.true;
    });

    it('restores a string state via formStateRestoreCallback', async () => {
      const el = await fixture<AuiInput>(html`<aui-input></aui-input>`);
      el.formStateRestoreCallback('restored');
      el.formStateRestoreCallback(null);
      expect(el.value).to.equal('restored');
    });

    it('does not hand password or autocomplete="off" values to the browser as restorable state', async () => {
      const original = ElementInternals.prototype.setFormValue;
      const states = new Map<Element, unknown>();
      ElementInternals.prototype.setFormValue = function (this: ElementInternals, value, state) {
        // 省略 state 時瀏覽器以 value 作為狀態
        states.set(this.form!.firstElementChild!, arguments.length < 2 ? value : state);
        original.call(this, value, state);
      };
      try {
        const stateAfterTyping = async (template: ReturnType<typeof html>) => {
          const form = await fixture<HTMLFormElement>(html`<form>${template}</form>`);
          const el = form.querySelector<AuiInput>('aui-input')!;
          await typeInto(el, 'hunter2');
          expect(new FormData(form).get('f'), 'still submitted').to.equal('hunter2');
          return { el, state: () => states.get(el) };
        };

        const text = await stateAfterTyping(html`<aui-input name="f"></aui-input>`);
        expect(text.state()).to.equal('hunter2');
        const password = await stateAfterTyping(
          html`<aui-input name="f" type="password"></aui-input>`,
        );
        expect(password.state()).to.be.null;
        const off = await stateAfterTyping(
          html`<aui-input name="f" autocomplete="off"></aui-input>`,
        );
        expect(off.state()).to.be.null;

        // 之後才改成密碼欄位：已提交的狀態一併撤回
        text.el.type = 'password';
        await text.el.updateComplete;
        expect(text.state()).to.be.null;
      } finally {
        ElementInternals.prototype.setFormValue = original;
      }
    });
  });

  describe('validity after programmatic changes', () => {
    it('reports validity synchronously after setting value', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form><aui-input name="q" required value="filled"></aui-input></form>
      `);
      const el = form.querySelector<AuiInput>('aui-input')!;
      expect(form.checkValidity()).to.be.true;

      el.value = '';
      // 不等待渲染
      expect(el.validity!.valueMissing, 'valueMissing right away').to.be.true;
      expect(form.checkValidity()).to.be.false;

      el.value = 'again';
      expect(el.validity!.valid).to.be.true;
      expect(form.checkValidity()).to.be.true;
    });
  });

  describe('implicit submission (Enter)', () => {
    /** 表單與送出次數；submit 一律 preventDefault 以免頁面導走 */
    async function formWith(content: unknown) {
      const state = { submits: 0 };
      const form = await fixture<HTMLFormElement>(html`
        <form
          @submit=${(event: Event) => {
            event.preventDefault();
            state.submits++;
          }}
        >
          ${content}
        </form>
      `);
      return { form, state };
    }

    async function pressEnter(el: AuiInput, press = 'Enter') {
      el.focus();
      await sendKeys({ press });
      // 送出是 Enter 的預設行為，事件分派完畢後才執行
      await aTimeout(0);
    }

    it('submits a form whose only single-line field is this input', async () => {
      const { form, state } = await formWith(html`<aui-input name="q" value="lit"></aui-input>`);
      await pressEnter(form.querySelector<AuiInput>('aui-input')!);
      expect(state.submits).to.equal(1);
    });

    it('submits through the default button when the form has several fields', async () => {
      const { form, state } = await formWith(html`
        <aui-input name="user" value="amy"></aui-input>
        <aui-input name="password" type="password" value="secret"></aui-input>
        <aui-button type="submit">登入</aui-button>
      `);
      await pressEnter(form.querySelectorAll<AuiInput>('aui-input')[1]);
      expect(state.submits).to.equal(1);
    });

    it('names a native default button as the submitter', async () => {
      let submitter: HTMLElement | null = null;
      const { form } = await formWith(html`
        <aui-input name="q"></aui-input>
        <input name="other" />
        <button id="go" name="action" value="search">搜尋</button>
      `);
      form.addEventListener('submit', (event) => (submitter = event.submitter));
      await pressEnter(form.querySelector<AuiInput>('aui-input')!);
      expect(submitter === form.querySelector('#go'), 'submitter is the default button').to.be.true;
    });

    it('does not submit several fields without a submit button (like native inputs)', async () => {
      const { form, state } = await formWith(html`
        <aui-input name="a"></aui-input>
        <aui-input name="b"></aui-input>
      `);
      await pressEnter(form.querySelector<AuiInput>('aui-input')!);
      expect(state.submits).to.equal(0);
    });

    it('does not submit while the default button is disabled or loading', async () => {
      const { form, state } = await formWith(html`
        <aui-input name="q"></aui-input>
        <aui-button type="submit" disabled>送出</aui-button>
      `);
      const input = form.querySelector<AuiInput>('aui-input')!;
      const button = form.querySelector<HTMLElement & { disabled: boolean; loading: boolean }>(
        'aui-button',
      )!;
      await pressEnter(input);
      expect(state.submits, 'disabled').to.equal(0);

      button.disabled = false;
      button.loading = true;
      await pressEnter(input);
      expect(state.submits, 'loading').to.equal(0);

      button.loading = false;
      await pressEnter(input);
      expect(state.submits, 'enabled').to.equal(1);
    });

    it('runs validation: an invalid form is not submitted', async () => {
      const { form, state } = await formWith(html`<aui-input name="q" required></aui-input>`);
      await pressEnter(form.querySelector<AuiInput>('aui-input')!);
      expect(state.submits).to.equal(0);
    });

    it('can be cancelled with preventDefault() in a keydown listener', async () => {
      const { form, state } = await formWith(html`<aui-input name="q"></aui-input>`);
      form.addEventListener('keydown', (event) => event.preventDefault());
      await pressEnter(form.querySelector<AuiInput>('aui-input')!);
      expect(state.submits).to.equal(0);
    });

    it('ignores Enter with a modifier, in a multiline input and outside a form', async () => {
      const { form, state } = await formWith(html`<aui-input name="q"></aui-input>`);
      const input = form.querySelector<AuiInput>('aui-input')!;
      await pressEnter(input, 'Shift+Enter');
      expect(state.submits, 'Shift+Enter').to.equal(0);

      input.multiline = true;
      await input.updateComplete;
      await pressEnter(input);
      expect(state.submits, 'multiline').to.equal(0);
      expect(input.value, 'Enter inserts a line break').to.equal('\n');

      // 不在表單內：不拋出錯誤
      const lone = await fixture<AuiInput>(html`<aui-input></aui-input>`);
      await pressEnter(lone);
    });

    it('ignores Enter that confirms an IME composition', async () => {
      const { form, state } = await formWith(html`<aui-input name="q"></aui-input>`);
      const input = form.querySelector<AuiInput>('aui-input')!;
      controlOf(input).dispatchEvent(
        new KeyboardEvent('keydown', {
          key: 'Enter',
          isComposing: true,
          bubbles: true,
          composed: true,
        }),
      );
      await aTimeout(0);
      expect(state.submits).to.equal(0);
    });

    it('ignores the Enter that commits an IME candidate in Safari (keyCode 229)', async () => {
      const { form, state } = await formWith(html`<aui-input name="q"></aui-input>`);
      const input = form.querySelector<AuiInput>('aui-input')!;
      controlOf(input).dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', keyCode: 229, bubbles: true, composed: true }),
      );
      await aTimeout(0);
      expect(state.submits).to.equal(0);
    });
  });

  for (const environment of FORM_FALLBACK_ENVIRONMENTS)
    describe(`fallback ${environment.name}`, () => {
      let restore: () => void;

      beforeEach(() => {
        restore = emulateFormFallback(environment);
      });

      afterEach(() => restore());

      it('does not throw when the value is set before and after connecting', async () => {
        const el = document.createElement('aui-input') as AuiInput;
        el.name = 'early';
        el.value = 'before';
        const form = await fixture<HTMLFormElement>(html`<form></form>`);
        form.append(el);
        el.value = 'after';
        await el.updateComplete;
        expect(el.form === form, 'form owner').to.be.true;
        expect(new FormData(form).get('early')).to.equal('after');
      });

      it('submits through a hidden light-DOM input and follows value changes', async () => {
        const form = await fixture<HTMLFormElement>(html`
          <form><aui-input name="code" value="A1"></aui-input></form>
        `);
        const el = form.querySelector<AuiInput>('aui-input')!;
        const hidden = el.querySelector<HTMLInputElement>('input[type="hidden"]')!;
        expect(hidden.name).to.equal('code');
        expect(new FormData(form).get('code')).to.equal('A1');

        // 事件監聽者（不等待渲染）讀到的也是最新值
        const duringInput: (FormDataEntryValue | null)[] = [];
        el.addEventListener('input', () => duringInput.push(new FormData(form).get('code')));
        await typeInto(el, 'B2');
        expect(duringInput).to.deep.equal(['A1B', 'A1B2']);
        expect(new FormData(form).get('code')).to.equal('A1B2');

        el.disabled = true;
        await el.updateComplete;
        expect(new FormData(form).has('code')).to.be.false;

        el.name = '';
        await el.updateComplete;
        expect(el.querySelector('input[type="hidden"]')).to.be.null;
      });

      it('resolves its form owner and restores the default value on reset', async () => {
        const wrapper = await fixture<HTMLDivElement>(html`
          <div>
            <form id="fallback-input-form"></form>
            <aui-input name="remote" value="start" form="fallback-input-form"></aui-input>
          </div>
        `);
        const form = wrapper.querySelector('form')!;
        const el = wrapper.querySelector<AuiInput>('aui-input')!;
        expect(el.form === form, 'form owner').to.be.true;
        expect(new FormData(form).get('remote')).to.equal('start');

        el.value = 'changed';
        await el.updateComplete;
        expect(new FormData(form).get('remote')).to.equal('changed');

        form.reset();
        await el.updateComplete;
        expect(el.value).to.equal('start');
        expect(new FormData(form).get('remote')).to.equal('start');
      });

      it('keeps the value when another listener cancels the reset', async () => {
        const form = await fixture<HTMLFormElement>(html`
          <form><aui-input name="kept" value="start"></aui-input></form>
        `);
        const el = form.querySelector<AuiInput>('aui-input')!;
        el.value = 'changed';
        form.addEventListener('reset', (event) => event.preventDefault(), { once: true });
        form.reset();
        await el.updateComplete;
        expect(el.value).to.equal('changed');
      });

      it('follows a later change of its form owner', async () => {
        const wrapper = await fixture<HTMLDivElement>(html`
          <div>
            <form id="owner-a"></form>
            <form id="owner-b"></form>
            <aui-input name="moved" value="start" form="owner-a"></aui-input>
          </div>
        `);
        const [formA, formB] = wrapper.querySelectorAll('form');
        const el = wrapper.querySelector<AuiInput>('aui-input')!;
        el.setAttribute('form', 'owner-b');
        el.value = 'changed';
        await el.updateComplete;

        formA.reset();
        await el.updateComplete;
        expect(el.value, 'the old owner no longer resets it').to.equal('changed');
        formB.reset();
        await el.updateComplete;
        expect(el.value).to.equal('start');
      });

      it('submits once after being cloned with its hidden input', async () => {
        const form = await fixture<HTMLFormElement>(html`
          <form><aui-input name="copy" value="A"></aui-input></form>
        `);
        const clone = form.querySelector('aui-input')!.cloneNode(true) as AuiInput;
        form.append(clone);
        await clone.updateComplete;
        expect(clone.querySelectorAll('input[type="hidden"]')).to.have.length(1);
        expect(new FormData(form).getAll('copy')).to.deep.equal(['A', 'A']);
      });

      it('validates through the inner control', async () => {
        const el = await fixture<AuiInput>(html`<aui-input required></aui-input>`);
        expect(el.willValidate).to.be.true;
        expect(el.checkValidity()).to.be.false;
        expect(el.reportValidity()).to.be.false;
        expect(el.validity?.valueMissing).to.be.true;

        el.value = 'done';
        await el.updateComplete;
        expect(el.checkValidity()).to.be.true;
      });
    });

  describe('type="number"', () => {
    const numberInput = (attrs = '') => {
      const host = document.createElement('div');
      host.innerHTML = `<aui-input type="number" ${attrs}></aui-input>`;
      return fixture<AuiInput>(host.firstElementChild as AuiInput);
    };

    it('renders a native number input with min, max and step', async () => {
      const el = await numberInput('min="1" max="10" step="0.5" value="2.5"');
      const control = controlOf(el) as HTMLInputElement;
      expect(control.type).to.equal('number');
      expect(control.min).to.equal('1');
      expect(control.max).to.equal('10');
      expect(control.step).to.equal('0.5');
      expect(el.min).to.equal(1);
      expect(el.max).to.equal(10);
      expect(el.step).to.equal(0.5);
      expect(el.value).to.equal('2.5');
      expect(el.valueAsNumber).to.equal(2.5);
    });

    it('treats an empty min or max as no limit, like the native attribute', async () => {
      const el = await numberInput('min="" max="" value="-5"');
      const control = controlOf(el) as HTMLInputElement;
      expect(el.min).to.be.undefined;
      expect(el.max).to.be.undefined;
      expect(control.hasAttribute('min')).to.be.false;
      expect(control.hasAttribute('max')).to.be.false;
      expect(el.checkValidity()).to.be.true;
    });

    it('accepts step="any" and ignores an unparsable step', async () => {
      const el = await numberInput('step="any" value="0.123"');
      expect(el.step).to.equal('any');
      expect(controlOf(el).getAttribute('step')).to.equal('any');
      expect(el.checkValidity()).to.be.true;

      el.setAttribute('step', 'nope');
      await el.updateComplete;
      expect(el.step).to.be.undefined;
      expect(controlOf(el).hasAttribute('step')).to.be.false;
    });

    it('keeps value a string and treats anything that is not a number as empty', async () => {
      const el = await numberInput('name="n" value="abc"');
      expect(el.value).to.equal('');
      expect(Number.isNaN(el.valueAsNumber)).to.be.true;

      for (const [input, expected] of [
        ['42', '42'],
        ['-0.5', '-0.5'],
        ['.5', '.5'],
        ['1e3', '1e3'],
        ['1.', ''],
        ['12px', ''],
        [' 7', ''],
      ]) {
        el.value = input;
        expect(el.value, input).to.equal(expected);
        expect(controlOf(el).value, input).to.equal(expected);
      }
    });

    it('reads and writes valueAsNumber', async () => {
      const el = await numberInput();
      el.valueAsNumber = 12.5;
      expect(el.value).to.equal('12.5');
      expect(el.valueAsNumber).to.equal(12.5);

      el.valueAsNumber = NaN;
      expect(el.value).to.equal('');
      expect(Number.isNaN(el.valueAsNumber)).to.be.true;
    });

    it('submits the typed number and dispatches input with the value updated', async () => {
      const form = await fixture<HTMLFormElement>(
        html`<form><aui-input type="number" name="steps"></aui-input></form>`,
      );
      const el = form.querySelector<AuiInput>('aui-input')!;
      const seen: string[] = [];
      el.addEventListener('input', () => seen.push(el.value));

      await typeInto(el, '25');
      expect(seen).to.deep.equal(['2', '25']);
      expect(new FormData(form).get('steps')).to.equal('25');
    });

    it('keeps what the user is typing while it is not yet a number', async () => {
      const el = await numberInput('name="n"');
      await typeInto(el, '-');
      expect(el.value).to.equal('');
      expect(el.validity!.badInput).to.be.true;

      await sendKeys({ type: '3' });
      await el.updateComplete;
      expect(el.value).to.equal('-3');
      expect(el.checkValidity()).to.be.true;
    });

    it('validates the range and the step', async () => {
      const el = await numberInput('min="1" max="10"');
      el.value = '0';
      expect(el.validity!.rangeUnderflow).to.be.true;
      el.value = '11';
      expect(el.validity!.rangeOverflow).to.be.true;
      el.value = '2.5';
      expect(el.validity!.stepMismatch).to.be.true;
      el.value = '5';
      expect(el.checkValidity()).to.be.true;

      el.max = 4;
      await el.updateComplete;
      expect(el.validity!.rangeOverflow).to.be.true;
    });

    it('clears a non-numeric value when the type changes to number', async () => {
      const form = await fixture<HTMLFormElement>(
        html`<form><aui-input name="n" value="abc"></aui-input></form>`,
      );
      const el = form.querySelector<AuiInput>('aui-input')!;
      el.type = 'number';
      await el.updateComplete;
      expect(el.value).to.equal('');
      expect(new FormData(form).get('n')).to.equal('');

      el.type = 'text';
      el.value = '12px';
      await el.updateComplete;
      expect(el.value).to.equal('12px');
    });

    it('does not sanitize a multiline input', async () => {
      const el = await numberInput('multiline value="abc"');
      expect(el.value).to.equal('abc');
    });
  });
});

describe('AuiInput size custom properties', () => {
  it('applies padding, font size and radius to the single-line and multiline control', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div
        style="--aui-input-padding-block: 6px; --aui-input-padding-inline: 10px; --aui-input-font-size: 16px; --aui-input-radius: 4px"
      >
        <aui-input label="A"></aui-input>
        <aui-input label="B" multiline rows="1"></aui-input>
      </div>
    `);
    const [single, multi] = [...wrapper.querySelectorAll<AuiInput>('aui-input')];
    const control = single.shadowRoot!.querySelector<HTMLElement>('.control')!;
    const style = getComputedStyle(control);
    expect(style.paddingTop).to.equal('6px');
    expect(style.paddingLeft).to.equal('10px');
    expect(style.fontSize).to.equal('16px');
    expect(style.borderTopLeftRadius).to.equal('4px');
    // 一行文字（16px × 1.5）+ 上下內距 6px + 邊框
    expect(control.getBoundingClientRect().height).to.equal(38);
    const textarea = multi.shadowRoot!.querySelector<HTMLElement>('textarea')!;
    expect(getComputedStyle(textarea).minHeight).to.equal('38px');
  });

  it('keeps the default metrics without custom properties', async () => {
    const el = await fixture<AuiInput>(html`<aui-input label="A"></aui-input>`);
    const control = el.shadowRoot!.querySelector<HTMLElement>('.control')!;
    expect(control.getBoundingClientRect().height).to.equal(47);
    expect(getComputedStyle(control).borderTopLeftRadius).to.equal('8px');
  });
});
