import { expect, fixture, html } from '@open-wc/testing';
import { resetMouse, sendMouse } from '@web/test-runner-commands';
import { setTheme } from './theme.js';

/**
 * styles.css 的表格樣式（src/base/_table.scss）：加在原生 <table> 上的 .aui-table 與捲動容器 .aui-table-scroll。
 * 需先執行 pnpm build（dist/styles.css）。
 */

let sheet: Promise<void> | undefined;
function loadStyles(): Promise<void> {
  sheet ??= new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/dist/styles.css';
    link.onload = () => resolve();
    link.onerror = () => reject(new Error('請先執行 pnpm build（需要 dist/styles.css）'));
    document.head.append(link);
  });
  return sheet;
}

const rows = (count: number) =>
  Array.from(
    { length: count },
    (_, index) => html`
      <tr>
        <th scope="row">ORD-${1000 + index}</th>
        <td>王小明</td>
        <td>已出貨</td>
        <td class="aui-table__numeric">${(index + 1) * 1250}</td>
      </tr>
    `,
  );

const table = (modifiers = '', count = 3) => html`
  <table class="aui-table ${modifiers}">
    <caption id="orders-caption">
      訂單
    </caption>
    <thead>
      <tr>
        <th scope="col">編號</th>
        <th scope="col">客戶</th>
        <th scope="col">狀態</th>
        <th scope="col" class="aui-table__numeric">金額</th>
      </tr>
    </thead>
    <tbody>
      ${rows(count)}
    </tbody>
  </table>
`;

const cell = (root: Element, selector: string) => getComputedStyle(root.querySelector(selector)!);

/** rgb / rgba 字串的不透明度 */
const alpha = (color: string) => Number(color.match(/[\d.]+/g)![3] ?? 1);
const TRANSPARENT = 'rgba(0, 0, 0, 0)';

/** 以瀏覽器把任一色彩字串轉成 sRGB 的 [r, g, b, a] */
function rgba(color: string): number[] {
  const canvas = document.createElement('canvas').getContext('2d')!;
  canvas.fillStyle = color.trim();
  canvas.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
  return [r, g, b, a / 255];
}

/** 半透明的前景色疊在不透明的底色上 */
function blend(top: string, bottom: string): number[] {
  const [r, g, b, a] = rgba(top);
  const under = rgba(bottom);
  return [r, g, b].map((value, index) => value * a + under[index] * (1 - a));
}

function contrast(text: string, background: number[]): number {
  const luminance = ([r, g, b]: number[]) => {
    const [R, G, B] = [r, g, b].map((value) => {
      const c = value / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * R + 0.7152 * G + 0.0722 * B;
  };
  const [light, dark] = [luminance(rgba(text)), luminance(background)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

describe('.aui-table (styles.css)', () => {
  before(loadStyles);
  afterEach(() => setTheme('light', { transition: false }));

  it('fills its container and lays cells out with padding and row separators', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`<div style="width: 600px">${table()}</div>`);
    const el = wrapper.querySelector('table')!;
    expect(el.getBoundingClientRect().width).to.equal(600);
    const td = cell(el, 'tbody td');
    expect(td.paddingTop).to.equal('12px');
    expect(td.paddingLeft).to.equal('16px');
    expect(td.borderTopWidth).to.equal('1px');
    expect(td.borderBottomWidth).to.equal('0px');
    expect(td.textAlign).to.equal('start');
    expect(cell(el, 'thead th').fontWeight).to.equal('600');
    expect(cell(el, 'thead th').whiteSpace).to.equal('nowrap');
    expect(cell(el, 'tbody th').fontWeight).to.equal('500');
  });

  it('lets row-level styles reach the cells and resets only the header cells', async () => {
    const el = await fixture<HTMLTableElement>(table());
    const row = el.querySelector<HTMLElement>('tbody tr')!;
    row.style.fontWeight = '700';
    row.style.textAlign = 'center';
    expect(cell(row, 'td').fontWeight).to.equal('700');
    expect(cell(row, 'td').textAlign).to.equal('center');
    // <th> 的瀏覽器預設（粗體、置中）由樣式重設，不跟著列
    expect(cell(row, 'th').fontWeight).to.equal('500');
    expect(cell(row, 'th').textAlign).to.equal('start');
  });

  it('leaves a table nested in a cell alone', async () => {
    const el = await fixture<HTMLTableElement>(table('aui-table--striped aui-table--nowrap', 2));
    el.querySelector('tbody tr:nth-child(2) td')!.innerHTML = `
      <table><thead><tr><th>內層</th></tr></thead>
      <tbody><tr><td>A</td></tr><tr><td>B</td></tr></tbody></table>`;
    const inner = el.querySelector('table')!;
    expect(cell(inner, 'td').paddingTop).to.equal('1px');
    expect(cell(inner, 'tbody tr:nth-child(2) td').borderTopWidth).to.equal('0px');
    expect(cell(inner, 'th').backgroundColor).to.equal(TRANSPARENT);
    expect(cell(inner, 'th').position).to.equal('static');
    expect(cell(inner, 'tbody tr:nth-child(2) td').backgroundColor).to.equal(TRANSPARENT);
  });

  it('aligns numeric cells to the end with tabular figures', async () => {
    const el = await fixture<HTMLTableElement>(table());
    for (const selector of ['thead .aui-table__numeric', 'tbody .aui-table__numeric']) {
      expect(cell(el, selector).textAlign).to.equal('end');
      expect(cell(el, selector).fontVariantNumeric).to.equal('tabular-nums');
    }
  });

  it('applies the compact modifier', async () => {
    const compact = await fixture<HTMLTableElement>(table('aui-table--compact'));
    expect(cell(compact, 'tbody td').paddingTop).to.equal('6px');
    expect(cell(compact, 'tbody td').paddingLeft).to.equal('12px');
  });

  it('tints every other row, more strongly in the dark theme', async () => {
    const striped = await fixture<HTMLTableElement>(table('aui-table--striped', 4));
    expect(cell(striped, 'tbody tr:nth-child(1) td').backgroundColor).to.equal(TRANSPARENT);
    expect(alpha(cell(striped, 'tbody tr:nth-child(2) td').backgroundColor)).to.be.closeTo(
      0.04,
      0.005,
    );
    // 欄標題不受隔列底色影響
    const plain = await fixture<HTMLTableElement>(table());
    expect(cell(striped, 'thead th').backgroundColor).to.equal(
      cell(plain, 'thead th').backgroundColor,
    );

    setTheme('dark', { transition: false });
    expect(alpha(cell(striped, 'tbody tr:nth-child(2) td').backgroundColor)).to.be.closeTo(
      0.07,
      0.005,
    );
    striped.style.setProperty('--aui-table-stripe-color', 'rgb(1, 2, 3)');
    expect(cell(striped, 'tbody tr:nth-child(2) td').backgroundColor).to.equal('rgb(1, 2, 3)');
  });

  it('highlights the hovered row, also on a striped table', async () => {
    const el = await fixture<HTMLTableElement>(table('aui-table--striped aui-table--hover', 4));
    const row = el.querySelector('tbody tr:nth-child(2)')!;
    const idle = cell(row, 'td').backgroundColor;
    const rect = row.getBoundingClientRect();
    try {
      await sendMouse({
        type: 'move',
        position: [Math.round(rect.left + 20), Math.round(rect.top + rect.height / 2)],
      });
      const hovered = cell(row, 'td').backgroundColor;
      expect(hovered).to.not.equal(idle);
      expect(hovered).to.equal(cell(row, 'th').backgroundColor);
      // 其他列與欄標題不變
      expect(cell(el, 'tbody tr:nth-child(1) td').backgroundColor).to.equal(TRANSPARENT);
    } finally {
      await resetMouse();
    }
  });

  it('keeps secondary text at 4.5:1 or more on the hovered row, and takes --aui-table-hover-color', async () => {
    for (const theme of ['light', 'dark'] as const) {
      setTheme(theme, { transition: false });
      const el = await fixture<HTMLTableElement>(table('aui-table--hover', 2));
      const row = el.querySelector('tbody tr')!;
      const td = row.querySelector('td')!;
      td.style.color = 'var(--color-text-secondary)';
      const rect = row.getBoundingClientRect();
      try {
        await sendMouse({
          type: 'move',
          position: [Math.round(rect.left + 20), Math.round(rect.top + rect.height / 2)],
        });
        const base = getComputedStyle(document.documentElement).getPropertyValue('--color-base');
        const ratio = contrast(
          getComputedStyle(td).color,
          blend(getComputedStyle(td).backgroundColor, base),
        );
        expect(ratio, theme).to.be.at.least(4.5);

        el.style.setProperty('--aui-table-hover-color', 'rgb(255, 0, 0)');
        expect(getComputedStyle(td).backgroundColor).to.equal('rgb(255, 0, 0)');
      } finally {
        await resetMouse();
      }
    }
  });

  it('lets custom properties and a single class override the cell styles', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div
        style="--aui-table-cell-padding-block: 4px; --aui-table-cell-padding-inline: 8px; --aui-table-font-size: 12px"
      >
        <style>
          .wide-cell {
            padding-inline: 40px;
            text-align: center;
          }
        </style>
        ${table()}
      </div>
    `);
    const el = wrapper.querySelector('table')!;
    expect(cell(el, 'tbody td').paddingTop).to.equal('4px');
    expect(cell(el, 'tbody td').paddingLeft).to.equal('8px');
    expect(cell(el, 'tbody td').fontSize).to.equal('12px');
    // 子層規則的權重只有一個 class：使用端的一個 class 就能覆寫
    el.querySelector('tbody td')!.classList.add('wide-cell');
    expect(cell(el, 'tbody td').paddingLeft).to.equal('40px');
    expect(cell(el, 'tbody td').textAlign).to.equal('center');
  });

  it('keeps cells on one line with the nowrap modifier', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="width: 200px">
        <div class="aui-table-scroll">${table('aui-table--nowrap')}</div>
        <div class="aui-table-scroll">${table()}</div>
      </div>
    `);
    const [nowrap, wrapping] = wrapper.querySelectorAll('table');
    const lineHeight = 21 + 24 + 1; // 一行文字 + 上下內距 + 底線
    expect(nowrap.querySelector('tbody tr')!.getBoundingClientRect().height).to.equal(lineHeight);
    expect(nowrap.getBoundingClientRect().width).to.be.greaterThan(200);
    // 預設：儲存格可換行，但列標題維持單行
    expect(cell(wrapping, 'tbody td').whiteSpace).to.equal('normal');
    expect(cell(wrapping, 'tbody th').whiteSpace).to.equal('nowrap');
  });

  it('does not style tables without the class', async () => {
    const el = await fixture<HTMLTableElement>(html`
      <table>
        <tbody>
          <tr>
            <td>A</td>
          </tr>
        </tbody>
      </table>
    `);
    expect(cell(el, 'td').borderTopWidth).to.equal('0px');
    expect(cell(el, 'td').paddingTop).to.equal('1px');
  });

  describe('.aui-table-scroll', () => {
    const scroller = (style = '', count = 3) => html`
      <div
        class="aui-table-scroll"
        tabindex="0"
        role="region"
        aria-labelledby="orders-caption"
        style=${style}
      >
        ${table('', count)}
      </div>
    `;

    it('scrolls horizontally instead of widening the page', async () => {
      const wrapper = await fixture<HTMLDivElement>(html`
        <div style="width: 240px">${scroller()}</div>
      `);
      const region = wrapper.querySelector<HTMLElement>('.aui-table-scroll')!;
      expect(region.getBoundingClientRect().width).to.equal(240);
      expect(region.scrollWidth).to.be.greaterThan(region.clientWidth);
      expect(wrapper.scrollWidth).to.equal(wrapper.clientWidth);
    });

    it('keeps the column headers visible while scrolling vertically', async () => {
      const region = await fixture<HTMLElement>(scroller('--aui-table-max-height: 160px', 20));
      expect(region.getBoundingClientRect().height).to.equal(160);
      const header = region.querySelector('thead th')!;
      region.scrollTop = 300;
      await new Promise((resolve) => requestAnimationFrame(resolve));
      expect(region.scrollTop).to.equal(300);
      // 標題（<caption>）跟著捲走，欄標題貼在容器的內緣頂端
      expect(header.getBoundingClientRect().top).to.equal(
        region.getBoundingClientRect().top + region.clientTop,
      );
      // 欄標題的底色不透明，捲到下方的列不會透出來
      expect(alpha(getComputedStyle(header).backgroundColor)).to.equal(1);
    });

    it('keeps the header above positioned content in the rows', async () => {
      const region = await fixture<HTMLElement>(scroller('--aui-table-max-height: 160px', 20));
      for (const td of region.querySelectorAll<HTMLElement>('tbody td')) {
        td.style.position = 'relative';
      }
      region.scrollTop = 300;
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const header = region.querySelector('thead th:nth-child(2)')!;
      const rect = header.getBoundingClientRect();
      const hit = document.elementFromPoint(rect.left + 4, rect.top + 4);
      expect(hit === header, 'header is on top').to.be.true;
    });

    it('keeps a two-row header together', async () => {
      const region = await fixture<HTMLElement>(scroller('--aui-table-max-height: 200px', 20));
      region
        .querySelector('thead')!
        .insertAdjacentHTML(
          'afterbegin',
          '<tr><th colspan="2">訂單</th><th colspan="2">付款</th></tr>',
        );
      region.scrollTop = 300;
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const [group, column] = [...region.querySelectorAll('thead tr')].map((row) =>
        row.getBoundingClientRect(),
      );
      expect(group.top).to.equal(region.getBoundingClientRect().top + region.clientTop);
      expect(column.top).to.equal(group.bottom);
    });

    it('draws separators between rows only, so the last row needs no special case', async () => {
      const region = await fixture<HTMLElement>(scroller('', 3));
      const el = region.querySelector('table')!;
      // 容器剛好包住表格：沒有多餘的捲動，最後一列下方沒有線與容器的邊框重疊
      expect(region.clientHeight).to.equal(el.getBoundingClientRect().height);
      expect(region.scrollHeight).to.equal(region.clientHeight);
      for (const selector of ['tbody tr:last-child td', 'tbody tr:first-child td', 'thead th']) {
        expect(cell(el, selector).borderBottomWidth, selector).to.equal('0px');
      }
      expect(cell(el, 'tbody tr:first-child td').borderTopWidth).to.equal('1px');
      // 欄標題下緣的線在儲存格外側，內容捲動時留在欄標題底下
      expect(cell(el, 'thead th').boxShadow).to.match(/0px 1px 0px 0px$/);
      // 分組的欄標題：第二列上方有分隔線
      el.querySelector('thead')!.insertAdjacentHTML('beforeend', '<tr><th>A</th></tr>');
      expect(cell(el, 'thead tr:nth-child(2) th').borderTopWidth).to.equal('1px');
      expect(cell(el, 'thead tr:nth-child(1) th').borderTopWidth).to.equal('0px');
    });

    it('draws no line above the first row of a table without a header', async () => {
      const el = await fixture<HTMLTableElement>(table('', 2));
      el.querySelector('thead')!.remove();
      expect(cell(el, 'tbody tr:first-child td').borderTopWidth).to.equal('0px');
      expect(cell(el, 'tbody tr:nth-child(2) td').borderTopWidth).to.equal('1px');
      el.querySelector('caption')!.remove();
      expect(cell(el, 'tbody tr:first-child td').borderTopWidth).to.equal('0px');
    });

    it('reserves the header height when scrolling focused content into view', async () => {
      const region = await fixture<HTMLElement>(scroller('--aui-table-max-height: 160px', 20));
      const headerHeight = region.querySelector('thead')!.getBoundingClientRect().height;
      expect(parseFloat(getComputedStyle(region).scrollPaddingBlockStart)).to.equal(headerHeight);
      const target = region.querySelector<HTMLElement>('tbody tr:nth-child(2) td')!;
      target.innerHTML = '<a href="#">詳情</a>';
      region.scrollTop = 400;
      target.querySelector('a')!.focus();
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const headerBottom = region.querySelector('thead')!.getBoundingClientRect().bottom;
      expect(target.querySelector('a')!.getBoundingClientRect().top).to.be.at.least(headerBottom);
    });

    it('reserves the height of a compact header, and of one with a larger font set on the wrapper', async () => {
      for (const [modifiers, style] of [
        ['aui-table--compact', ''],
        ['', '--aui-table-font-size: 20px'],
      ]) {
        const region = await fixture<HTMLElement>(html`
          <div
            class="aui-table-scroll"
            tabindex="0"
            style="--aui-table-max-height: 160px; ${style}"
          >
            ${table(modifiers, 20)}
          </div>
        `);
        const headerHeight = region.querySelector('thead')!.getBoundingClientRect().height;
        expect(
          parseFloat(getComputedStyle(region).scrollPaddingBlockStart),
          modifiers || style,
        ).to.equal(headerHeight);
      }
    });

    it('has no height limit by default', async () => {
      const region = await fixture<HTMLElement>(scroller('', 20));
      expect(region.scrollHeight).to.equal(region.clientHeight);
    });

    for (const theme of ['light', 'dark'] as const) {
      it(`is accessible, including contrast (${theme})`, async () => {
        setTheme(theme, { transition: false });
        const wrapper = await fixture<HTMLDivElement>(html`
          <div style="background: var(--color-bg); padding: 16px">
            <div
              class="aui-table-scroll"
              tabindex="0"
              role="region"
              aria-labelledby="orders-caption"
            >
              ${table('aui-table--striped aui-table--hover', 4)}
            </div>
            ${table('aui-table--striped')}
          </div>
        `);
        // 第二個表格只為了檢查「不在捲動容器裡」的配色：id 重複與本測試無關
        wrapper.querySelectorAll('caption')[1].removeAttribute('id');
        await expect(wrapper).to.be.accessible();
      });
    }
  });
});
