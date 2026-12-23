import { expect, fixture, html } from '@open-wc/testing';
import { emulateMedia } from '@web/test-runner-commands';
import './components/index.js';
import { ToastService } from './components/toast/index.js';
import type { AuiField } from './components/field/field.js';
import type { AuiFooter } from './components/footer/footer.js';
import type { AuiNavbar } from './components/navbar/navbar.js';
import { formatMessage, localeState } from './internal/locale.js';
import { setTheme } from './theme.js';
import { DEFAULT_LOCALE_STRINGS, registerLocale } from './locale.js';
import { en } from './locales/en.js';
import { zhTW } from './locales/zh-tw.js';

const html_ = document.documentElement;
const CJK = /[　-〿一-鿿＀-￯]/;

/** 等待 MutationObserver（<html lang>）的通知與重新渲染 */
const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

/** 收集元素樹（含所有 shadow root）中可見或提供給輔助科技的文字 */
function collectText(root: Node, out: string[] = []): string[] {
  if (root.nodeType === Node.TEXT_NODE) {
    const text = root.textContent?.trim();
    if (text) out.push(text);
    return out;
  }
  if (root instanceof Element) {
    // <style> 的內容不是文字
    if (root.localName === 'style') return out;
    for (const name of [
      'aria-label',
      'aria-description',
      'title',
      'placeholder',
      'aria-roledescription',
    ]) {
      const value = root.getAttribute(name);
      if (value) out.push(`${root.localName}[${name}]=${value}`);
    }
    if (root.shadowRoot) collectText(root.shadowRoot, out);
  }
  for (const child of root.childNodes) collectText(child, out);
  return out;
}

const searchButton = (el: AuiNavbar) =>
  el.shadowRoot!.querySelector<HTMLElement>('[part="search-button"]')!;

describe('locale (registerLocale)', () => {
  afterEach(async () => {
    html_.removeAttribute('lang');
    localeState.tables = Object.create(null);
    localeState.version++;
    await ToastService.closeAll();
    await settle();
  });

  it('keeps the zh-TW defaults when no locale is registered for the page language', async () => {
    html_.lang = 'en';
    const el = await fixture<AuiNavbar>(html`<aui-navbar brand="X"></aui-navbar>`);
    expect(searchButton(el).getAttribute('aria-label')).to.equal('搜尋');
    expect(DEFAULT_LOCALE_STRINGS).to.equal(zhTW);
  });

  it('switches rendered components when <html lang> changes and back', async () => {
    registerLocale('en', en);
    const el = await fixture<AuiNavbar>(html`<aui-navbar brand="X"></aui-navbar>`);
    expect(searchButton(el).getAttribute('aria-label')).to.equal('搜尋');

    html_.lang = 'en';
    await settle();
    await el.updateComplete;
    expect(searchButton(el).getAttribute('aria-label')).to.equal('Search');

    html_.lang = 'zh-TW';
    await settle();
    await el.updateComplete;
    expect(searchButton(el).getAttribute('aria-label')).to.equal('搜尋');
  });

  it('updates rendered components when a locale is registered later', async () => {
    html_.lang = 'en';
    const el = await fixture<AuiNavbar>(html`<aui-navbar brand="X"></aui-navbar>`);
    registerLocale('en', { navbar: { search: 'Find' } });
    await el.updateComplete;
    expect(searchButton(el).getAttribute('aria-label')).to.equal('Find');
  });

  it('falls back from a regional tag to its primary language, preferring an exact match', async () => {
    registerLocale('en', { navbar: { search: 'Search' } });
    html_.lang = 'en-US';
    const el = await fixture<AuiNavbar>(html`<aui-navbar brand="X"></aui-navbar>`);
    expect(searchButton(el).getAttribute('aria-label')).to.equal('Search');

    registerLocale('EN_us', { navbar: { search: 'Search (US)' } });
    await el.updateComplete;
    expect(searchButton(el).getAttribute('aria-label'), 'case and _ are normalised').to.equal(
      'Search (US)',
    );
  });

  it('merges partial registrations and falls back to the defaults for missing keys', async () => {
    registerLocale('fr', { navbar: { search: 'Rechercher' } });
    registerLocale('fr', { navbar: { menu: 'Ouvrir le menu' } });
    html_.lang = 'fr';
    const el = await fixture<AuiNavbar>(html`<aui-navbar brand="X" menu-drawer="m"></aui-navbar>`);
    expect(searchButton(el).getAttribute('aria-label')).to.equal('Rechercher');
    const menu = el.shadowRoot!.querySelector('[part="menu-button"]')!;
    expect(menu.getAttribute('aria-label')).to.equal('Ouvrir le menu');
    const nav = el.shadowRoot!.querySelector('[part="nav"]')!;
    expect(nav.getAttribute('aria-label'), 'missing key uses the default').to.equal('主要導覽');
  });

  it('lets component attributes take priority over the locale', async () => {
    registerLocale('en', en);
    html_.lang = 'en';
    const el = await fixture<AuiNavbar>(
      html`<aui-navbar brand="X" search-label="Look up"></aui-navbar>`,
    );
    expect(searchButton(el).getAttribute('aria-label')).to.equal('Look up');
    el.removeAttribute('search-label');
    await el.updateComplete;
    expect(searchButton(el).getAttribute('aria-label')).to.equal('Search');
    el.searchLabel = undefined;
    await el.updateComplete;
    expect(searchButton(el).getAttribute('aria-label')).to.equal('Search');
  });

  it('keeps an explicitly empty attribute empty, as before', async () => {
    registerLocale('en', en);
    html_.lang = 'en';
    const dropzone = await fixture<HTMLElement>(
      html`<aui-dropzone accept=".json" accept-label=""></aui-dropzone>`,
    );
    const hint = dropzone.shadowRoot!.querySelector('[part="hint"]')!;
    expect(hint.textContent!.trim()).to.equal('.json');

    const footer = await fixture<AuiFooter>(html`<aui-footer external-label=""></aui-footer>`);
    footer.columns = [
      { heading: 'More', links: [{ label: 'GitHub', href: 'https://x.test', external: true }] },
    ];
    await footer.updateComplete;
    const link = footer.shadowRoot!.querySelector('a[target="_blank"]')!;
    expect(link.textContent).to.equal('GitHub');
  });

  it('ignores keys registered as undefined', async () => {
    const optional: { close?: string } = { close: undefined };
    registerLocale('en', { dialog: optional, codeView: { foldLabel: undefined } });
    html_.lang = 'en';
    const el = await fixture<HTMLElement>(
      html`<aui-code-view code=${'a {\n  b\n}\n'}></aui-code-view>`,
    );
    const fold = el.shadowRoot!.querySelector('[part="fold-button"]');
    expect(fold?.getAttribute('aria-label')).to.equal('第 1–2 行');
  });

  it('re-renders a component re-inserted after the language changed while it was detached', async () => {
    registerLocale('en', en);
    const el = await fixture<AuiNavbar>(html`<aui-navbar brand="X"></aui-navbar>`);
    const parent = el.parentElement!;
    el.remove();
    html_.lang = 'en';
    await settle();
    parent.append(el);
    await el.updateComplete;
    expect(searchButton(el).getAttribute('aria-label')).to.equal('Search');
  });

  it('localizes the modifier names of the search shortcut keycap', async () => {
    registerLocale('de', { navbar: { keyCtrl: 'Strg', keyShift: 'Umschalt' } });
    html_.lang = 'de';
    const el = await fixture<AuiNavbar>(
      html`<aui-navbar brand="X" search-shortcut="ctrl+shift+k"></aui-navbar>`,
    );
    const kbd = el.shadowRoot!.querySelector('aui-kbd')!;
    const apple = /Mac|iPhone|iPad/.test(navigator.platform);
    expect(kbd.textContent!.trim()).to.equal(apple ? '⌃⇧K' : 'Strg Umschalt K');
  });

  describe('templates instead of concatenation', () => {
    const copyName = (el: AuiField) =>
      el.shadowRoot!.querySelector('[part="copy-button"]')!.getAttribute('label');

    it('keeps the legacy prefix form of copy-label and accepts a {label} template', async () => {
      const el = await fixture<AuiField>(html`
        <aui-field label="Output" copyable copy-label="Copy"><aui-output></aui-output></aui-field>
      `);
      expect(copyName(el)).to.equal('Copy Output');
      el.copyLabel = '{label} kopieren';
      await el.updateComplete;
      expect(copyName(el)).to.equal('Output kopieren');
      el.copyLabel = undefined;
      await el.updateComplete;
      expect(copyName(el)).to.equal('複製 Output');
      // 空字串與舊版相同：回到預設文字
      el.copyLabel = '';
      await el.updateComplete;
      expect(copyName(el)).to.equal('複製 Output');
    });

    it('drops the trailing space when the field has no label', async () => {
      const el = await fixture<AuiField>(
        html`<aui-field copyable><aui-output></aui-output></aui-field>`,
      );
      expect(copyName(el)).to.equal('複製');
    });

    it('places the external link hint before or after the link text', async () => {
      const el = await fixture<AuiFooter>(html`<aui-footer></aui-footer>`);
      el.columns = [
        {
          heading: 'More',
          links: [{ label: 'GitHub', href: 'https://github.com', external: true }],
        },
      ];
      await el.updateComplete;
      const link = () => el.shadowRoot!.querySelector<HTMLAnchorElement>('a[target="_blank"]')!;
      expect(link().textContent).to.equal('GitHub（另開新視窗）');

      el.externalLabel = '(new tab) {label}';
      await el.updateComplete;
      expect(link().textContent).to.equal('(new tab) GitHub');

      // 舊寫法：不含 {label} 時接在連結文字之後
      el.externalLabel = ' (external)';
      await el.updateComplete;
      expect(link().textContent).to.equal('GitHub (external)');
    });
  });

  it('treats a registered template without its placeholder like the legacy attribute form', async () => {
    registerLocale('de', { field: { copy: 'Kopieren' }, footer: { external: ' (extern)' } });
    html_.lang = 'de';
    const field = await fixture<AuiField>(
      html`<aui-field label="Name" copyable><aui-output></aui-output></aui-field>`,
    );
    expect(field.shadowRoot!.querySelector('[part="copy-button"]')!.getAttribute('label')).to.equal(
      'Kopieren Name',
    );
    const footer = await fixture<AuiFooter>(html`<aui-footer></aui-footer>`);
    footer.columns = [
      { heading: 'More', links: [{ label: 'GitHub', href: 'https://x.test', external: true }] },
    ];
    await footer.updateComplete;
    expect(footer.shadowRoot!.querySelector('a[target="_blank"]')!.textContent).to.equal(
      'GitHub (extern)',
    );
  });

  it('keeps the status and the theme mode when their registered templates lack the placeholder', async () => {
    setTheme('light', { transition: false });
    registerLocale('de', {
      status: { error: 'Fehler', prefix: ': ' },
      navbar: { themeMode: 'Design', themeLight: 'Hell' },
    });
    html_.lang = 'de';
    const output = await fixture<HTMLElement>(
      html`<aui-output status="error" value="x"></aui-output>`,
    );
    expect(output.shadowRoot!.querySelector('.sr-only')!.textContent).to.equal('Fehler: ');
    const navbar = await fixture<AuiNavbar>(html`<aui-navbar brand="X" theme-system></aui-navbar>`);
    expect(
      navbar.shadowRoot!.querySelector('[part="theme-toggle"]')!.getAttribute('aria-label'),
    ).to.equal('Design Hell');
  });

  it('treats language tags, group names and placeholders such as __proto__ as plain keys', async () => {
    registerLocale('__proto__', { dialog: { close: 'X' } });
    registerLocale('en', JSON.parse('{"__proto__": {"x": 1}, "dialog": {"close": "Close"}}'));
    expect(Object.getPrototypeOf(localeState.tables)).to.equal(null);
    expect(Object.getPrototypeOf(localeState.tables.en)).to.equal(null);
    expect(formatMessage('{toString}', {})).to.equal('{toString}');

    html_.lang = 'constructor';
    const el = await fixture<AuiNavbar>(html`<aui-navbar brand="X"></aui-navbar>`);
    expect(searchButton(el).getAttribute('aria-label')).to.equal('搜尋');
  });

  it('re-syncs the Segmented validation message when the language changes', async () => {
    const el = await fixture<HTMLElement & { checkValidity(): boolean; validationMessage: string }>(
      html`<aui-segmented
        required
        .options=${[
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
        ]}
      ></aui-segmented>`,
    );
    registerLocale('en', { segmented: { required: 'Pick one.' } });
    html_.lang = 'en';
    await settle();
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(el.validationMessage).to.equal('Pick one.');
  });

  it('uses a registered Segmented validation message instead of the native one', async () => {
    registerLocale('en', { segmented: { required: 'Pick one.' } });
    html_.lang = 'en';
    const el = await fixture<HTMLElement & { checkValidity(): boolean; validationMessage: string }>(
      html`<aui-segmented
        required
        .options=${[
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
        ]}
      ></aui-segmented>`,
    );
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    el.checkValidity();
    expect(el.validationMessage).to.equal('Pick one.');
  });

  it('leaves no Chinese in any component with the English table (including screen reader text)', async () => {
    await emulateMedia({ reducedMotion: 'reduce' });
    registerLocale('en', en);
    html_.lang = 'en';
    const wrapper = await fixture<HTMLDivElement>(html`
      <div>
        <aui-navbar brand="Acme" menu-drawer="nav-drawer" theme-system>
          <a href="#a">Docs</a>
        </aui-navbar>
        <aui-page-header heading="Settings" description="Account"></aui-page-header>
        <aui-breadcrumb
          .items=${[{ label: 'Home', href: '/' }, { label: 'Page' }]}
        ></aui-breadcrumb>
        <aui-card heading="Item" description="Text" featured>
          <aui-tag slot="badge" removable>New</aui-tag>
        </aui-card>
        <aui-field label="Name" copyable clearable><aui-input value="x"></aui-input></aui-field>
        <aui-field label="Result"><aui-output value="Done" status="error"></aui-output></aui-field>
        <aui-segmented
          label="Size"
          .options=${[
            { value: 's', label: 'S' },
            { value: 'm', label: 'M' },
          ]}
        ></aui-segmented>
        <aui-select label="Model" placeholder="Pick one" required
          ><option value="a">A</option></aui-select
        >
        <aui-tabs label="Sections"
          ><button slot="tab">One</button>
          <div>Panel</div></aui-tabs
        >
        <aui-spinner></aui-spinner>
        <aui-progress value="40"></aui-progress>
        <aui-switch checked>Sync</aui-switch>
        <aui-checkbox indeterminate required>All</aui-checkbox>
        <aui-dropzone accept=".json,.csv"></aui-dropzone>
        <aui-favorite-btn></aui-favorite-btn>
        <aui-icon-button preset="copy" copy-value="x"></aui-icon-button>
        <aui-icon-button preset="more"></aui-icon-button>
        <aui-button>Save</aui-button>
        <aui-code-view code=${'a {\n  b\n}\n'}></aui-code-view>
        <aui-accordion heading="FAQ">Answer</aui-accordion>
        <aui-kbd>K</aui-kbd>
        <aui-modal open heading="Dialog">Body</aui-modal>
        <aui-drawer id="nav-drawer" heading="Menu">Links</aui-drawer>
        <aui-alert open mode="confirm" icon="warning" message="Sure?"></aui-alert>
        <aui-alert open icon="error" heading="Delete failed" message="Try again"></aui-alert>
        <aui-footer
          .columns=${[
            {
              heading: 'Product',
              links: [
                { label: 'Docs', href: '/docs' },
                { label: 'GitHub', href: 'https://github.com', external: true },
              ],
            },
          ]}
          copyright-holder="Acme"
        >
          <a slot="links" href="/privacy">Privacy</a>
        </aui-footer>
      </div>
    `);
    ToastService.show({ message: 'Saved', variant: 'loading' });
    ToastService.info('Heads up');
    ToastService.error('Try again', { title: 'Failed' });
    // Toast 在兩個影格後才填入播報內容
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await settle();

    const viewport = document.querySelector('[data-aui-toast-viewport]');
    const texts = [...collectText(wrapper), ...(viewport ? collectText(viewport) : [])];
    const chinese = texts.filter((text) => CJK.test(text));
    expect(chinese, chinese.join('\n')).to.deep.equal([]);
    // 抽查：英文文字確實出現（不是因為沒有渲染才沒有中文）
    expect(texts).to.include('button[aria-label]=Favorite');
    expect(texts.some((text) => text.includes('Notifications'))).to.be.true;
    const headed = wrapper.querySelector('aui-alert[heading]')!;
    const modal = headed.shadowRoot!.querySelector('aui-modal') as HTMLElement & { label: string };
    expect(modal.label, 'alert name with icon and heading').to.equal('Error: Delete failed');
    await emulateMedia({ reducedMotion: 'no-preference' });
  });
});
