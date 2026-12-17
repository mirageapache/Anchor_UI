import { expect, fixture, html } from '@open-wc/testing';
import { emulateMedia } from '@web/test-runner-commands';
import type { TemplateResult } from 'lit';
import './index.js';

/**
 * Phase 1 驗收條件：
 * 「元件內部樣式受 Shadow DOM 保護，同時能正常讀取外部全域 CSS Custom Properties（主題變數切換正常）」
 * 以各元件逐一驗證（Phase 2 起新增的元件一併納入）：外部樣式不滲入、內部樣式不外洩、可由外部 token 覆寫、data-theme 切換生效。
 * 需先執行 pnpm build 產生 dist/tokens.css。
 */

interface Case {
  tag: string;
  template: TemplateResult;
  /** 取得 shadow root 內實際呈現樣式的元素 */
  inner: (host: Element) => HTMLElement;
  /** 受 token 控制的 CSS 屬性 */
  property: 'color' | 'backgroundColor';
  token: string;
}

const cases: Case[] = [
  {
    tag: 'aui-button',
    template: html`<aui-button variant="primary">Action</aui-button>`,
    inner: (host) => host.shadowRoot!.querySelector('button')!,
    property: 'backgroundColor',
    token: '--color-brand-600',
  },
  {
    tag: 'aui-tag',
    template: html`<aui-tag variant="brand">label</aui-tag>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.tag')!,
    property: 'color',
    token: '--color-brand-text',
  },
  {
    tag: 'aui-tooltip',
    template: html`<aui-tooltip content="Tip" open><button>Target</button></aui-tooltip>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.tooltip__popup')!,
    property: 'backgroundColor',
    token: '--color-tooltip-bg',
  },
  {
    tag: 'aui-icon-button',
    template: html`<aui-icon-button preset="copy" variant="ghost"></aui-icon-button>`,
    inner: (host) => host.shadowRoot!.querySelector('button')!,
    property: 'color',
    token: '--color-text-secondary',
  },
  {
    tag: 'aui-input',
    template: html`<aui-input label="Value"></aui-input>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.control')!,
    property: 'backgroundColor',
    token: '--color-base',
  },
  {
    tag: 'aui-field',
    template: html`<aui-field label="Field"><aui-input></aui-input></aui-field>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.field__label')!,
    property: 'color',
    token: '--color-text-secondary',
  },
  {
    tag: 'aui-output',
    template: html`<aui-output value="Result"></aui-output>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.output')!,
    property: 'backgroundColor',
    token: '--color-output-bg',
  },
  {
    tag: 'aui-segmented',
    template: html`<aui-segmented
      label="Mode"
      .options=${[{ value: 'a', label: 'A' }]}
      value="a"
    ></aui-segmented>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.option')!,
    property: 'backgroundColor',
    token: '--color-brand-600',
  },
  {
    tag: 'aui-modal',
    template: html`<aui-modal heading="Modal">Body</aui-modal>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.modal__panel')!,
    property: 'backgroundColor',
    token: '--color-base',
  },
  {
    tag: 'aui-drawer',
    template: html`<aui-drawer heading="Drawer">Body</aui-drawer>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.drawer__panel')!,
    property: 'backgroundColor',
    token: '--color-base',
  },
  {
    tag: 'aui-navbar',
    template: html`<aui-navbar brand="Navbar"></aui-navbar>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.navbar')!,
    property: 'backgroundColor',
    token: '--color-base',
  },
  {
    tag: 'aui-footer',
    template: html`<aui-footer copyright-holder="Footer"></aui-footer>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.footer')!,
    property: 'backgroundColor',
    token: '--color-surface',
  },
  {
    tag: 'aui-code-view',
    template: html`<aui-code-view code="x = 1"></aui-code-view>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.code-view')!,
    property: 'backgroundColor',
    token: '--color-surface',
  },
  {
    tag: 'aui-alert',
    template: html`<aui-alert heading="Alert" message="Body"></aui-alert>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.alert__title')!,
    property: 'color',
    token: '--color-text-primary',
  },
  {
    tag: 'aui-toast',
    template: html`<aui-toast message="Toast"></aui-toast>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.toast')!,
    property: 'backgroundColor',
    token: '--color-base',
  },
  {
    tag: 'aui-card',
    template: html`<aui-card heading="Card" description="Body"></aui-card>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.card')!,
    property: 'backgroundColor',
    token: '--color-base',
  },
  {
    tag: 'aui-accordion',
    template: html`<aui-accordion heading="Accordion" open><p>Body</p></aui-accordion>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.accordion')!,
    property: 'backgroundColor',
    token: '--color-base',
  },
  {
    tag: 'aui-dropzone',
    template: html`<aui-dropzone></aui-dropzone>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.dropzone')!,
    property: 'backgroundColor',
    token: '--color-base',
  },
  {
    tag: 'aui-favorite-btn',
    template: html`<aui-favorite-btn favorite></aui-favorite-btn>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.fav-btn')!,
    property: 'color',
    token: '--color-accent-hover',
  },
  {
    tag: 'aui-header',
    template: html`<aui-header heading="Header" description="Body"></aui-header>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.page-header__title')!,
    property: 'color',
    token: '--color-text-primary',
  },
  {
    tag: 'aui-page-header',
    template: html`<aui-page-header heading="Page header" description="Body"></aui-page-header>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.page-header__title')!,
    property: 'color',
    token: '--color-text-primary',
  },
  {
    tag: 'aui-kbd',
    template: html`<aui-kbd>K</aui-kbd>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('.kbd')!,
    property: 'backgroundColor',
    token: '--color-surface',
  },
  {
    tag: 'aui-breadcrumb',
    template: html`<aui-breadcrumb
      .items=${[{ label: 'Home', href: '/' }, { label: 'Here' }]}
    ></aui-breadcrumb>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('[aria-current="page"]')!,
    property: 'color',
    token: '--color-text-primary',
  },
  {
    tag: 'aui-popover',
    template: html`<aui-popover><button slot="trigger">Open</button>Body</aui-popover>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('[part="panel"]')!,
    property: 'backgroundColor',
    token: '--color-base',
  },
  {
    tag: 'aui-menu',
    template: html`<aui-menu><button slot="trigger">Open</button><button>Item</button></aui-menu>`,
    inner: (host) => host.shadowRoot!.querySelector<HTMLElement>('[part="panel"]')!,
    property: 'backgroundColor',
    token: '--color-base',
  },
];

/** 以探針元素把 token 值正規化為瀏覽器計算後的色值 */
function resolveColor(value: string): string {
  const probe = document.createElement('span');
  probe.style.color = value;
  document.body.appendChild(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  return resolved;
}

function tokenColor(token: string): string {
  return resolveColor(getComputedStyle(document.documentElement).getPropertyValue(token).trim());
}

describe('Phase 1 acceptance: Shadow DOM encapsulation & theming', () => {
  before(async () => {
    if (!document.getElementById('aui-tokens')) {
      const link = document.createElement('link');
      link.id = 'aui-tokens';
      link.rel = 'stylesheet';
      link.href = '/dist/tokens.css';
      document.head.appendChild(link);
      await new Promise((resolve) => {
        link.onload = resolve;
        link.onerror = resolve;
      });
    }
    // 停用轉場，讓主題切換後立即讀到最終色值
    await emulateMedia({ reducedMotion: 'reduce' });
  });

  after(async () => {
    await emulateMedia({ reducedMotion: 'no-preference' });
    document.documentElement.removeAttribute('data-theme');
  });

  for (const c of cases) {
    describe(c.tag, () => {
      it('is not affected by page styles targeting its internal class names and elements', async () => {
        const hostile = document.createElement('style');
        hostile.textContent = `
          button, span, div, input, .btn, .btn--primary, .tag, .tag--brand, .tooltip__popup,
          .icon-btn, .icon-btn--ghost, .control, .field__label, .output, .output--error, .segmented, .option, .modal__panel, .alert__title, .toast, .card, .accordion, .dropzone, .fav-btn, .page-header__title, .kbd {
            color: rgb(255, 0, 0) !important;
            background-color: rgb(255, 0, 0) !important;
          }
        `;
        const el = await fixture(c.template);
        const before = getComputedStyle(c.inner(el))[c.property];
        document.head.appendChild(hostile);
        try {
          const after = getComputedStyle(c.inner(el))[c.property];
          expect(after).to.equal(before);
          expect(after).to.not.equal('rgb(255, 0, 0)');
        } finally {
          hostile.remove();
        }
      });

      it('reads a global token override through the shadow boundary', async () => {
        const wrapper = await fixture<HTMLDivElement>(html`<div>${c.template}</div>`);
        wrapper.style.setProperty(c.token, 'rgb(1, 2, 3)');
        const el = wrapper.firstElementChild!;
        expect(getComputedStyle(c.inner(el))[c.property]).to.equal('rgb(1, 2, 3)');
      });

      it('follows data-theme switching between light and dark tokens', async () => {
        const el = await fixture(c.template);
        const inner = c.inner(el);

        document.documentElement.removeAttribute('data-theme');
        const light = getComputedStyle(inner)[c.property];
        expect(light).to.equal(tokenColor(c.token));

        document.documentElement.setAttribute('data-theme', 'dark');
        try {
          const dark = getComputedStyle(inner)[c.property];
          expect(dark).to.equal(tokenColor(c.token));
          expect(dark, 'dark theme must change the rendered color').to.not.equal(light);
        } finally {
          document.documentElement.removeAttribute('data-theme');
        }
        expect(getComputedStyle(inner)[c.property]).to.equal(light);
      });
    });
  }

  it('does not leak component styles out to light-DOM elements with the same class names', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div>
        <aui-button variant="primary">Component</aui-button>
        <aui-tag variant="brand">component</aui-tag>
        <button class="btn btn--primary">Plain button</button>
        <span class="tag tag--brand">plain tag</span>
      </div>
    `);
    const plainButton = wrapper.querySelector<HTMLElement>('button.btn')!;
    const plainTag = wrapper.querySelector<HTMLElement>('span.tag')!;
    expect(getComputedStyle(plainButton).backgroundColor).to.not.equal(
      tokenColor('--color-brand-600'),
    );
    expect(getComputedStyle(plainTag).fontFamily).to.not.contain('JetBrains Mono');
  });
});
