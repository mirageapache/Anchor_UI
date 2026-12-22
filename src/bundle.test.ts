import { expect } from '@open-wc/testing';

/**
 * 不需打包工具的單一檔案（dist/anchor-ui.bundle.js，pnpm build 產生）。
 * 在空白的 iframe 中只用一個 <script type="module"> 載入，確認瀏覽器不靠 import map 或打包工具也能執行：
 * 這個測試檔本身不引入任何元件，iframe 有自己的 customElements 登錄。
 */
describe('single-file bundle (dist/anchor-ui.bundle.js)', () => {
  const BUNDLE = '/dist/anchor-ui.bundle.js';
  let frame: HTMLIFrameElement;

  before(async function () {
    // 尚未建置時略過（與 a11y 測試相同，CI 會先執行 pnpm build）
    const response = await fetch(BUNDLE, { method: 'HEAD' });
    if (!response.ok) this.skip();
  });

  afterEach(() => frame?.remove());

  async function load(body: string): Promise<Window & typeof globalThis> {
    frame = document.createElement('iframe');
    frame.srcdoc = `<!doctype html><html lang="zh-TW"><head>
      <link rel="stylesheet" href="/dist/styles.css">
      <script>window.errors = []; addEventListener('error', (e) => errors.push(String(e.message)));</script>
      <script type="module" src="${BUNDLE}"></script>
    </head><body>${body}</body></html>`;
    const loaded = new Promise((resolve) =>
      frame.addEventListener('load', resolve, { once: true }),
    );
    document.body.append(frame);
    await loaded;
    return frame.contentWindow as Window & typeof globalThis;
  }

  it('registers the components from one script tag', async () => {
    const win = await load('<aui-button>儲存</aui-button>');
    expect((win as unknown as { errors: string[] }).errors).to.deep.equal([]);
    // 是否每一個元件都註冊由 pnpm verify:package 檢查；這裡確認檔案在瀏覽器中確實能執行
    const tags = ['aui-button', 'aui-tooltip', 'aui-select', 'aui-tabs', 'aui-modal'];
    const missing = tags.filter((tag) => !win.customElements.get(tag));
    expect(missing).to.deep.equal([]);

    const button = win.document.querySelector('aui-button') as HTMLElement & {
      updateComplete: Promise<unknown>;
    };
    await button.updateComplete;
    expect(button.shadowRoot!.querySelector('button')).to.exist;
    expect(button.getBoundingClientRect().height).to.equal(40);
  });

  it('exposes the same API as the package entry to module scripts', async () => {
    const win = await load(`
      <script type="module">
        import * as api from '${BUNDLE}';
        window.api = api;
      </script>
    `);
    const { api } = win as unknown as { api: Record<string, unknown> };
    for (const name of [
      'AuiButton',
      'setTheme',
      'ToastService',
      'AlertService',
      'registerLocale',
    ]) {
      expect(api[name], name).to.exist;
    }
    expect(api.VERSION).to.be.a('string');
    // 同一個網址只執行一次：從中 import 的類別就是已註冊的那一個
    expect(api.AuiButton === win.customElements.get('aui-button')).to.be.true;
    (api.setTheme as (theme: string) => void)('dark');
    expect(win.document.documentElement.dataset.theme).to.equal('dark');
  });
});
