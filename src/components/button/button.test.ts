import { aTimeout, expect, fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import './index.js';
import type { AuiButton } from './button.js';
import { emulateFormFallback, FORM_FALLBACK_ENVIRONMENTS } from '../../test-utils/form-fallback.js';

describe('AuiButton (<aui-button>)', () => {
  it('renders with default attributes and shadow DOM structure', async () => {
    const el = await fixture<AuiButton>(html`<aui-button>Click Me</aui-button>`);
    expect(el).to.exist;
    expect(el.variant).to.equal('primary');
    expect(el.size).to.equal('md');
    expect(el.type).to.equal('button');
    expect(el.disabled).to.be.false;
    expect(el.loading).to.be.false;
    expect(el.fullWidth).to.be.false;

    const innerBtn = el.shadowRoot?.querySelector('button');
    expect(innerBtn).to.exist;
    expect(innerBtn?.getAttribute('part')).to.equal('button');
    expect(innerBtn?.classList.contains('btn--primary')).to.be.true;
    expect(innerBtn?.classList.contains('btn--md')).to.be.true;
    expect(innerBtn?.getAttribute('aria-disabled')).to.equal('false');
    expect(innerBtn?.getAttribute('aria-busy')).to.equal('false');
  });

  it('reflects variant and size property changes to attribute and classes', async () => {
    const el = await fixture<AuiButton>(
      html`<aui-button variant="danger" size="lg">Delete</aui-button>`,
    );
    expect(el.getAttribute('variant')).to.equal('danger');
    expect(el.getAttribute('size')).to.equal('lg');

    const innerBtn = el.shadowRoot?.querySelector('button');
    expect(innerBtn?.classList.contains('btn--danger')).to.be.true;
    expect(innerBtn?.classList.contains('btn--lg')).to.be.true;

    el.variant = 'ghost';
    el.size = 'sm';
    await el.updateComplete;

    expect(el.getAttribute('variant')).to.equal('ghost');
    expect(el.getAttribute('size')).to.equal('sm');
    expect(innerBtn?.classList.contains('btn--ghost')).to.be.true;
    expect(innerBtn?.classList.contains('btn--sm')).to.be.true;
  });

  it('reflects full-width property to host attribute', async () => {
    const el = await fixture<AuiButton>(html`<aui-button full-width>Full Width</aui-button>`);
    expect(el.hasAttribute('full-width')).to.be.true;
    expect(el.fullWidth).to.be.true;

    el.fullWidth = false;
    await el.updateComplete;
    expect(el.hasAttribute('full-width')).to.be.false;
  });

  it('handles click events under normal active state', async () => {
    const el = await fixture<AuiButton>(html`<aui-button>Submit</aui-button>`);
    let clicked = false;
    el.addEventListener('click', () => {
      clicked = true;
    });

    el.click();
    expect(clicked).to.be.true;
  });

  it('blocks click events when disabled', async () => {
    const el = await fixture<AuiButton>(html`<aui-button disabled>Disabled</aui-button>`);
    let clicked = false;
    el.addEventListener('click', () => {
      clicked = true;
    });

    const innerBtn = el.shadowRoot?.querySelector('button');
    expect(innerBtn?.hasAttribute('disabled')).to.be.true;
    expect(innerBtn?.getAttribute('aria-disabled')).to.equal('true');

    el.click();
    expect(clicked).to.be.false;
  });

  it('renders spinner and blocks click events when loading', async () => {
    const el = await fixture<AuiButton>(html`<aui-button loading>Loading...</aui-button>`);
    let clicked = false;
    el.addEventListener('click', () => {
      clicked = true;
    });

    const innerBtn = el.shadowRoot?.querySelector('button');
    expect(innerBtn?.getAttribute('aria-busy')).to.equal('true');
    expect(innerBtn?.getAttribute('aria-disabled')).to.equal('true');

    const spinner = el.shadowRoot?.querySelector('.btn__spinner');
    expect(spinner).to.exist;

    el.click();
    innerBtn?.click();
    expect(clicked).to.be.false;
  });

  it('keeps keyboard focus on the button while loading', async () => {
    const el = await fixture<AuiButton>(html`<aui-button>Save</aui-button>`);
    const innerBtn = el.shadowRoot!.querySelector('button')!;
    el.focus();
    expect(el.shadowRoot!.activeElement).to.equal(innerBtn);

    // 進入 loading 時若把原生 button 設為 disabled，焦點會掉回 body
    el.loading = true;
    await el.updateComplete;
    expect(innerBtn.hasAttribute('disabled')).to.be.false;
    expect(el.shadowRoot!.activeElement).to.equal(innerBtn);
    expect(document.activeElement).to.equal(el);

    // 鍵盤在 loading 期間仍無法觸發
    let clicked = false;
    el.addEventListener('click', () => {
      clicked = true;
    });
    await sendKeys({ press: 'Enter' });
    expect(clicked).to.be.false;

    el.loading = false;
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement).to.equal(innerBtn);
  });

  it('does not submit the form while loading', async () => {
    let formSubmitted = false;
    const form = await fixture<HTMLFormElement>(html`
      <form
        @submit=${(e: Event) => {
          e.preventDefault();
          formSubmitted = true;
        }}
      >
        <aui-button type="submit" loading>Submit</aui-button>
      </form>
    `);
    form.querySelector<AuiButton>('aui-button')!.click();
    await aTimeout(0);
    expect(formSubmitted).to.be.false;
  });

  it('supports prefix and suffix slots', async () => {
    const el = await fixture<AuiButton>(html`
      <aui-button>
        <span slot="prefix" id="test-prefix">★</span>
        Action
        <span slot="suffix" id="test-suffix">→</span>
      </aui-button>
    `);

    const prefixSlot = el.shadowRoot?.querySelector('slot[name="prefix"]');
    const suffixSlot = el.shadowRoot?.querySelector('slot[name="suffix"]');
    expect(prefixSlot).to.exist;
    expect(suffixSlot).to.exist;
  });

  it('delegates focus and blur correctly', async () => {
    const el = await fixture<AuiButton>(html`<aui-button>Focusable</aui-button>`);
    const innerBtn = el.shadowRoot?.querySelector('button');

    el.focus();
    expect(el.shadowRoot?.activeElement).to.equal(innerBtn);

    el.blur();
    expect(el.shadowRoot?.activeElement).to.be.null;
  });

  it('submits surrounding form when type is submit', async () => {
    let formSubmitted = false;
    const form = await fixture<HTMLFormElement>(html`
      <form
        @submit=${(e: Event) => {
          e.preventDefault();
          formSubmitted = true;
        }}
      >
        <aui-button type="submit">Submit Form</aui-button>
      </form>
    `);

    const btn = form.querySelector('aui-button') as AuiButton;
    btn.click();
    // 表單動作是點擊的預設行為，事件分派完畢後才執行
    expect(formSubmitted, 'not submitted during dispatch').to.be.false;
    await aTimeout(0);
    expect(formSubmitted).to.be.true;
  });

  it('does not submit or reset when a click listener calls preventDefault()', async () => {
    // 與原生按鈕相同：使用端在 click 監聽器中 preventDefault() 即可取消表單動作，
    // 不論監聽器掛在按鈕本身或祖先上
    let submitted = 0;
    let resets = 0;
    const form = await fixture<HTMLFormElement>(html`
      <form
        @submit=${(e: Event) => {
          e.preventDefault();
          submitted++;
        }}
        @reset=${() => resets++}
      >
        <aui-button id="own" type="submit" @click=${(e: Event) => e.preventDefault()}>A</aui-button>
        <div @click=${(e: Event) => e.preventDefault()}>
          <aui-button id="ancestor" type="submit">B</aui-button>
          <aui-button id="reset" type="reset">C</aui-button>
        </div>
      </form>
    `);
    for (const id of ['own', 'ancestor', 'reset']) form.querySelector<AuiButton>(`#${id}`)!.click();
    await aTimeout(0);
    expect(submitted).to.equal(0);
    expect(resets).to.equal(0);
  });

  it('does not submit when removed or disabled before the click finished dispatching', async () => {
    let submitted = 0;
    const form = await fixture<HTMLFormElement>(html`
      <form
        @submit=${(e: Event) => {
          e.preventDefault();
          submitted++;
        }}
      >
        <aui-button id="a" type="submit">A</aui-button>
        <aui-button id="b" type="submit">B</aui-button>
      </form>
    `);
    const [a, b] = [...form.querySelectorAll<AuiButton>('aui-button')];
    a.addEventListener('click', () => a.remove());
    b.addEventListener('click', () => (b.disabled = true));
    a.click();
    b.click();
    await aTimeout(0);
    expect(submitted).to.equal(0);
  });

  it('is disabled by a surrounding <fieldset disabled>', async () => {
    let submitted = 0;
    let clicks = 0;
    const form = await fixture<HTMLFormElement>(html`
      <form
        @submit=${(e: Event) => {
          e.preventDefault();
          submitted++;
        }}
      >
        <fieldset disabled>
          <aui-button type="submit" @click=${() => clicks++}>Submit</aui-button>
        </fieldset>
      </form>
    `);
    const btn = form.querySelector<AuiButton>('aui-button')!;
    await btn.updateComplete;
    const inner = btn.shadowRoot!.querySelector('button')!;
    expect(inner.disabled).to.be.true;
    expect(inner.getAttribute('aria-disabled')).to.equal('true');
    expect(inner.classList.contains('btn--disabled')).to.be.true;
    // 自身的 disabled 屬性不受影響
    expect(btn.disabled).to.be.false;

    btn.click();
    await aTimeout(0);
    expect(clicks, 'click is intercepted').to.equal(0);
    expect(submitted).to.equal(0);

    form.querySelector('fieldset')!.disabled = false;
    await btn.updateComplete;
    expect(inner.disabled).to.be.false;
    btn.click();
    await aTimeout(0);
    expect(submitted).to.equal(1);
  });

  it('resets surrounding form when type is reset', async () => {
    let formReset = false;
    const form = await fixture<HTMLFormElement>(html`
      <form
        @reset=${() => {
          formReset = true;
        }}
      >
        <input name="test" value="original" />
        <aui-button type="reset">Reset Form</aui-button>
      </form>
    `);

    const btn = form.querySelector('aui-button') as AuiButton;
    btn.click();
    await aTimeout(0);
    expect(formReset).to.be.true;
  });

  describe('design tokens', () => {
    // 本測試檔未載入 tokens.css，可驗證每個 var() 都有字面 fallback
    it('renders every variant from literal fallbacks when tokens are not loaded', async () => {
      const expected = {
        primary: { bg: 'rgb(15, 76, 129)', color: 'rgb(255, 255, 255)' },
        accent: { bg: 'rgb(245, 158, 11)', color: 'rgb(15, 23, 42)' },
        ghost: { bg: 'rgba(0, 0, 0, 0)', color: 'rgb(71, 85, 105)' },
        danger: { bg: 'rgb(220, 38, 38)', color: 'rgb(255, 255, 255)' },
        success: { bg: 'rgb(4, 120, 87)', color: 'rgb(255, 255, 255)' },
      } as const;
      for (const [variant, colors] of Object.entries(expected)) {
        const el = await fixture<AuiButton>(
          html`<aui-button .variant=${variant as AuiButton['variant']}>${variant}</aui-button>`,
        );
        const style = getComputedStyle(el.shadowRoot!.querySelector('button')!);
        expect(style.backgroundColor, `${variant} background`).to.equal(colors.bg);
        expect(style.color, `${variant} text`).to.equal(colors.color);
      }

      const ghost = await fixture<AuiButton>(html`<aui-button variant="ghost">Ghost</aui-button>`);
      const ghostStyle = getComputedStyle(ghost.shadowRoot!.querySelector('button')!);
      expect(ghostStyle.borderTopColor).to.equal('rgb(203, 213, 225)');
    });

    it('takes on-color text from tokens instead of hardcoded values', async () => {
      const wrapper = await fixture<HTMLDivElement>(html`
        <div style="--color-on-solid: rgb(1, 2, 3); --color-on-accent: rgb(4, 5, 6);">
          <aui-button variant="primary">Primary</aui-button>
          <aui-button variant="danger">Danger</aui-button>
          <aui-button variant="success">Success</aui-button>
          <aui-button variant="accent">Accent</aui-button>
        </div>
      `);
      const colors = [...wrapper.querySelectorAll<AuiButton>('aui-button')].map(
        (el) => getComputedStyle(el.shadowRoot!.querySelector('button')!).color,
      );
      expect(colors).to.deep.equal([
        'rgb(1, 2, 3)',
        'rgb(1, 2, 3)',
        'rgb(1, 2, 3)',
        'rgb(4, 5, 6)',
      ]);
    });

    it('derives the variant shadow from the variant color token', async () => {
      const wrapper = await fixture<HTMLDivElement>(html`
        <div style="--color-brand-600: rgb(0, 0, 255);">
          <aui-button variant="primary">Primary</aui-button>
        </div>
      `);
      const btn = wrapper.querySelector<AuiButton>('aui-button')!;
      const shadow = getComputedStyle(btn.shadowRoot!.querySelector('button')!).boxShadow;

      // 以相同 color-mix 算式的探針元素取得瀏覽器序列化後的預期色值
      const probe = document.createElement('span');
      probe.style.color = 'color-mix(in srgb, rgb(0, 0, 255) 20%, transparent)';
      wrapper.appendChild(probe);
      const expectedColor = getComputedStyle(probe).color;
      expect(shadow).to.contain(expectedColor);
    });
  });

  it('submits and resets even when form controls clobber form.reset / form.requestSubmit', async () => {
    // 表單控制項的 id／name 會成為 form 的同名屬性，蓋過 form.reset() 等方法（DOM clobbering）
    let submitted = 0;
    let resets = 0;
    const form = await fixture<HTMLFormElement>(html`
      <form
        @submit=${(event: Event) => {
          event.preventDefault();
          submitted++;
        }}
        @reset=${() => resets++}
      >
        <input name="requestSubmit" />
        <aui-button id="reset" type="reset">Reset</aui-button>
        <aui-button id="submit" type="submit">Submit</aui-button>
      </form>
    `);
    expect(typeof form.reset, 'form.reset is clobbered').to.not.equal('function');
    expect(typeof form.requestSubmit, 'form.requestSubmit is clobbered').to.not.equal('function');

    form.querySelector<AuiButton>('#reset')!.click();
    form.querySelector<AuiButton>('#submit')!.click();
    await aTimeout(0);
    expect(resets).to.equal(1);
    expect(submitted).to.equal(1);
  });

  it('is form-associated and exposes its form owner', async () => {
    const form = await fixture<HTMLFormElement>(html`
      <form><aui-button type="submit">Submit</aui-button></form>
    `);
    const btn = form.querySelector('aui-button') as AuiButton;
    expect(btn.form).to.equal(form);
  });

  it('submits the form referenced by the form attribute (outside the form)', async () => {
    let submitted = false;
    const wrapper = await fixture<HTMLDivElement>(html`
      <div>
        <form
          id="remote-form"
          @submit=${(e: Event) => {
            e.preventDefault();
            submitted = true;
          }}
        ></form>
        <aui-button type="submit" form="remote-form">Submit</aui-button>
      </div>
    `);
    const btn = wrapper.querySelector('aui-button') as AuiButton;
    expect(btn.form).to.equal(wrapper.querySelector('form'));
    btn.click();
    await aTimeout(0);
    expect(submitted).to.be.true;
  });

  for (const environment of FORM_FALLBACK_ENVIRONMENTS)
    it(`falls back to DOM lookup ${environment.name}`, async () => {
      const restore = emulateFormFallback(environment);
      try {
        let submitted = 0;
        const wrapper = await fixture<HTMLDivElement>(html`
          <div
            @submit=${(e: Event) => {
              e.preventDefault();
              submitted++;
            }}
          >
            <form><aui-button type="submit">Inside</aui-button></form>
            <form id="fallback-remote-form"></form>
            <aui-button type="submit" form="fallback-remote-form">Outside</aui-button>
          </div>
        `);
        const [inside, outside] = [...wrapper.querySelectorAll<AuiButton>('aui-button')];
        const forms = wrapper.querySelectorAll('form');
        expect(inside.form === forms[0], 'inside: form owner').to.be.true;
        expect(outside.form === forms[1], 'outside: form owner').to.be.true;

        inside.click();
        outside.click();
        await aTimeout(0);
        expect(submitted).to.equal(2);
      } finally {
        restore();
      }
    });

  it('respects the form validity when submitting (requestSubmit semantics)', async () => {
    let submitted = false;
    const form = await fixture<HTMLFormElement>(html`
      <form
        @submit=${(e: Event) => {
          e.preventDefault();
          submitted = true;
        }}
      >
        <input name="email" required />
        <aui-button type="submit">Submit</aui-button>
      </form>
    `);
    form.querySelector<AuiButton>('aui-button')!.click();
    await aTimeout(0);
    expect(submitted).to.be.false;
  });
});

describe('AuiButton size custom properties', () => {
  const metrics = (el: AuiButton) => {
    const style = getComputedStyle(el.shadowRoot!.querySelector('button')!);
    return {
      height: el.getBoundingClientRect().height,
      padding: style.paddingLeft,
      fontSize: style.fontSize,
      radius: style.borderTopLeftRadius,
    };
  };

  it('keeps the per-size defaults when no custom property is set', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div>
        <aui-button size="sm">A</aui-button>
        <aui-button>A</aui-button>
        <aui-button size="lg">A</aui-button>
      </div>
    `);
    const [sm, md, lg] = [...wrapper.querySelectorAll<AuiButton>('aui-button')].map(metrics);
    expect(sm).to.deep.equal({ height: 32, padding: '12px', fontSize: '12px', radius: '6px' });
    expect(md).to.deep.equal({ height: 40, padding: '24px', fontSize: '14px', radius: '8px' });
    expect(lg).to.deep.equal({ height: 48, padding: '40px', fontSize: '16px', radius: '12px' });
  });

  it('keeps the host as tall as the button and the sizes on one baseline', async () => {
    // 基線對齊的列：三種尺寸的文字（同為 14px 的 <span>）底邊一致，host 不因繼承的字級而比按鈕高。
    // 註：按鈕的基線取自第一個 flex 項目（空的 prefix 容器），與一般文字的基線仍有落差，這是既有行為
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="display: flex; align-items: baseline; font-size: 20px; line-height: 2">
        <aui-button><span style="font-size: 14px">Label</span></aui-button>
        <aui-button size="sm"><span style="font-size: 14px">Label</span></aui-button>
        <aui-button size="lg"><span style="font-size: 14px">Label</span></aui-button>
      </div>
    `);
    const bottoms = [...wrapper.querySelectorAll('span')].map(
      (span) => span.getBoundingClientRect().bottom,
    );
    expect(Math.abs(bottoms[0] - bottoms[1])).to.be.lessThan(0.6);
    expect(Math.abs(bottoms[0] - bottoms[2])).to.be.lessThan(0.6);
    const heights = [...wrapper.querySelectorAll('aui-button')].map(
      (button) => button.getBoundingClientRect().height,
    );
    expect(heights).to.deep.equal([40, 32, 48]);
  });

  it('applies --aui-button-* set on the button or inherited from an ancestor', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="--aui-button-min-height: 36px; --aui-button-radius: 999px">
        <aui-button style="--aui-button-padding-inline: 16px; --aui-button-font-size: 13px">
          A
        </aui-button>
        <aui-button size="lg">A</aui-button>
      </div>
    `);
    const [first, large] = [...wrapper.querySelectorAll<AuiButton>('aui-button')].map(metrics);
    expect(first).to.deep.equal({ height: 36, padding: '16px', fontSize: '13px', radius: '999px' });
    // 其他尺寸也套用；未設定的變數維持該尺寸的預設值
    expect(large).to.deep.equal({ height: 36, padding: '40px', fontSize: '16px', radius: '999px' });
  });
});
