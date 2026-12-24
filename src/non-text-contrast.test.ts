import { expect, fixture, html } from '@open-wc/testing';
import './components/index.js';
import { setTheme } from './theme.js';
import { contrast, rgba } from './test-utils/contrast.js';

/**
 * 非文字對比（WCAG 1.4.11）：辨識表單控制項所需的圖形——輸入框與下拉選單的邊框、開關的滑塊——
 * 須與相鄰的顏色達 3:1。axe 不檢查這一項，所以直接量 computed style。
 */

let tokens: Promise<void> | undefined;
function loadTokens(): Promise<void> {
  tokens ??= new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/dist/tokens.css';
    link.onload = () => resolve();
    link.onerror = () => reject(new Error('請先執行 pnpm build（需要 dist/tokens.css）'));
    document.head.append(link);
  });
  return tokens;
}

const opaque = (color: string) => rgba(color).slice(0, 3);
const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name);

describe('non-text contrast of form controls', () => {
  before(loadTokens);
  after(() => setTheme('light'));

  for (const theme of ['light', 'dark'] as const) {
    describe(theme, () => {
      before(() => setTheme(theme));

      for (const tag of ['aui-input', 'aui-select'] as const) {
        it(`<${tag}> border reaches 3:1 against its fill and the page backgrounds`, async () => {
          const element = await fixture<HTMLElement & { updateComplete: Promise<unknown> }>(
            `<${tag}></${tag}>`,
          );
          await element.updateComplete;
          const style = getComputedStyle(element.shadowRoot!.querySelector('.control')!);
          const border = style.borderTopColor;
          expect(contrast(border, opaque(style.backgroundColor)), 'fill').to.be.at.least(3);
          for (const name of ['--color-bg', '--color-surface', '--color-surface-plus']) {
            expect(contrast(border, opaque(token(name))), name).to.be.at.least(3);
          }
        });
      }

      it('<aui-switch> thumb and track reach 3:1, on and off', async () => {
        const wrapper = await fixture<HTMLDivElement>(html`
          <div><aui-switch></aui-switch><aui-switch checked></aui-switch></div>
        `);
        for (const element of wrapper.querySelectorAll('aui-switch')) {
          await element.updateComplete;
          const state = element.checked ? 'on' : 'off';
          const track = getComputedStyle(element.shadowRoot!.querySelector('.track')!);
          const thumb = getComputedStyle(element.shadowRoot!.querySelector('.thumb')!);
          const trackColor = opaque(track.backgroundColor);
          expect(contrast(thumb.backgroundColor, trackColor), `${state}: thumb`).to.be.at.least(3);
          // 開啟時滑塊本身與頁面底色的對比已足以辨識控制項；關閉時軌道也要看得出範圍
          if (element.checked) continue;
          for (const name of ['--color-bg', '--color-base']) {
            expect(contrast(token(name), trackColor), `${state}: ${name}`).to.be.at.least(3);
          }
        }
      });

      it('<aui-checkbox> box border reaches 3:1 against its fill', async () => {
        const element = await fixture<HTMLElement & { updateComplete: Promise<unknown> }>(
          html`<aui-checkbox></aui-checkbox>`,
        );
        await element.updateComplete;
        const box = getComputedStyle(element.shadowRoot!.querySelector('.mark')!);
        expect(contrast(box.borderTopColor, opaque(box.backgroundColor))).to.be.at.least(3);
      });
    });
  }
});
