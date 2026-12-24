import { expect } from '@open-wc/testing';
import { fontCjk, fontMono, fontUi } from './fonts.js';

/** 讀出 token 檔中某個自訂屬性的值（可能跨行） */
function tokenValue(scss: string, name: string): string {
  const match = new RegExp(`${name}:([^;]+);`).exec(scss);
  if (!match) throw new Error(`找不到 ${name}`);
  return match[1].replace(/\s+/g, ' ').trim();
}

describe('internal/fonts', () => {
  let scss = '';

  before(async () => {
    scss = await (await fetch('/src/tokens/_typography.scss')).text();
  });

  it('uses the same CJK list as the --font-cjk token', () => {
    expect(fontCjk.cssText).to.equal(`var(--font-cjk, ${tokenValue(scss, '--font-cjk')})`);
  });

  for (const [name, stack] of [
    ['--font-ui', fontUi],
    ['--font-mono', fontMono],
  ] as const) {
    it(`uses the same fallback list as the ${name} token`, () => {
      const token = tokenValue(scss, name).replace('var(--font-cjk)', fontCjk.cssText);
      expect(stack.cssText).to.equal(`var(${name}, ${token})`);
    });
  }

  it('lists the CJK fonts before system-ui, and monospace fonts before the CJK fonts', () => {
    const ui = tokenValue(scss, '--font-ui');
    expect(ui.indexOf('var(--font-cjk)')).to.be.below(ui.indexOf('system-ui'));
    const mono = tokenValue(scss, '--font-mono');
    expect(mono.indexOf('Consolas')).to.be.below(mono.indexOf('var(--font-cjk)'));
    expect(mono.endsWith('monospace')).to.be.true;
  });
});
