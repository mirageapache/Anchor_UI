import { expect, fixture, html } from '@open-wc/testing';
import './components/index.js';

/**
 * styles.css 為以屬性傳入內容的元件預留升級前的高度（src/base/_undefined.scss）。
 * 元件已註冊時 :not(:defined) 不會符合，因此把規則的宣告套到探測用的元素上，與升級後的實際高度比較。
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

function pendingRule(tag: string, extra = ''): CSSStyleRule {
  for (const styleSheet of document.styleSheets) {
    if (!styleSheet.href?.endsWith('/dist/styles.css')) continue;
    for (const rule of styleSheet.cssRules) {
      if (
        rule instanceof CSSStyleRule &&
        rule.selectorText === `:where(${tag}:not(:defined, [hidden]${extra}))`
      ) {
        return rule;
      }
    }
  }
  throw new Error(`styles.css 沒有 :where(${tag}:not(:defined, [hidden])) 的規則`);
}

/** 以升級前的規則排版的探測元素（放在與元件相同的容器中） */
function probe(tag: string, container: HTMLElement): HTMLElement {
  const element = document.createElement('div');
  element.style.cssText = pendingRule(tag).style.cssText;
  container.append(element);
  return element;
}

const height = (element: Element) => element.getBoundingClientRect().height;

/**
 * 在不載入任何 JS 的 iframe 裡排版同一段標記：裡面的元件不會升級，量到的就是升級前實際的版面
 *（虛擬元素、子元素的規則也都生效，探測元素做不到）。回傳放標記的容器。
 */
async function pendingLayout(markup: string, wrapperStyle = ''): Promise<HTMLElement> {
  const frame = document.createElement('iframe');
  frame.dataset.pendingLayout = '';
  frame.style.cssText = 'width: 600px; height: 400px; border: 0';
  frame.srcdoc = `<!doctype html><link rel="stylesheet" href="/dist/styles.css">
    <body style="margin: 0"><div id="box" style="width: 400px; ${wrapperStyle}">${markup}</div></body>`;
  const loaded = new Promise((resolve) => frame.addEventListener('load', resolve, { once: true }));
  document.body.append(frame);
  await loaded;
  return frame.contentDocument!.getElementById('box')!;
}

/** 元素相對於容器頂端的位置 */
const offsetIn = (element: Element, container: Element) =>
  element.getBoundingClientRect().top - container.getBoundingClientRect().top;

describe('layout before upgrade (styles.css)', () => {
  before(loadStyles);

  afterEach(() => {
    for (const frame of document.querySelectorAll('iframe[data-pending-layout]')) frame.remove();
  });

  it('reserves the height of an input, single-line and multiline', async () => {
    const markup = '<aui-input></aui-input><aui-input multiline></aui-input>';
    for (const style of ['', '--aui-input-padding-block: 6px; --aui-input-font-size: 16px']) {
      const wrapper = await fixture<HTMLDivElement>(
        html`<div style="width: 400px; ${style}"></div>`,
      );
      wrapper.innerHTML = markup;
      const upgraded = [...wrapper.querySelectorAll('aui-input')];
      await Promise.all(upgraded.map((input) => input.updateComplete));
      const pending = [...(await pendingLayout(markup, style)).querySelectorAll('aui-input')];
      expect(pending.map(height), style || 'default').to.deep.equal(upgraded.map(height));
      expect(height(pending[0])).to.equal(style ? 38 : 47);
    }
  });

  it('shows the label and description of a field, so its control does not move', async () => {
    const cases = [
      '<aui-field label="Name" description="Shown below"><aui-input></aui-input></aui-field>',
      '<aui-field label="Name"><aui-input></aui-input></aui-field>',
      '<aui-field description="Shown below"><aui-input></aui-input></aui-field>',
      '<aui-field clearable><aui-input></aui-input></aui-field>',
      '<aui-field><aui-input></aui-input></aui-field>',
      `<aui-field label="${'A long label that wraps '.repeat(6)}"><aui-input></aui-input></aui-field>`,
    ];
    for (const markup of cases) {
      const wrapper = await fixture<HTMLDivElement>(html`<div style="width: 400px"></div>`);
      wrapper.innerHTML = markup;
      const field = wrapper.querySelector('aui-field')!;
      await field.updateComplete;
      await field.querySelector('aui-input')!.updateComplete;
      const pending = (await pendingLayout(markup)).querySelector('aui-field')!;
      const label = markup.slice(0, 60);
      expect(height(pending), label).to.equal(height(field));
      expect(offsetIn(pending.querySelector('aui-input')!, pending), label).to.equal(
        offsetIn(field.querySelector('aui-input')!, field),
      );
    }
    // 含標題與描述：32px 標題列 + 4px + 47px 輸入框 + 4px + 18px 描述
    const full = (await pendingLayout(cases[0])).querySelector('aui-field')!;
    expect(height(full)).to.equal(105);
    expect(getComputedStyle(full, '::before').content).to.equal('"Name"');
  });

  it('lays out tabs like the upgraded component', async () => {
    const markup = `<aui-tabs>
      <button slot="tab">First</button><button slot="tab">Second</button>
      <div>Panel one</div><div>Panel two</div>
    </aui-tabs><p style="margin: 0">after</p>`;
    const wrapper = await fixture<HTMLDivElement>(html`<div style="width: 400px"></div>`);
    wrapper.innerHTML = markup;
    const tabs = wrapper.querySelector('aui-tabs')!;
    await tabs.updateComplete;
    const pendingBox = await pendingLayout(markup);
    const pending = pendingBox.querySelector('aui-tabs')!;
    expect(height(pending)).to.equal(height(tabs));
    expect(offsetIn(pending.querySelector('div')!, pending)).to.equal(
      offsetIn(tabs.querySelector('div')!, tabs),
    );
    expect(offsetIn(pendingBox.querySelector('p')!, pendingBox)).to.equal(
      offsetIn(wrapper.querySelector('p')!, wrapper),
    );
    const box = (element: Element) => {
      const { width, height: blockSize } = element.getBoundingClientRect();
      return `${Math.round(width)}x${blockSize}`;
    };
    expect(box(pending.querySelector('button')!)).to.equal(box(tabs.querySelector('button')!));
    expect(pending.getBoundingClientRect().width).to.equal(400);
  });

  it('keeps the height of a select that has no options yet', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div>
        <aui-select></aui-select>
        <aui-select><option value="a">A</option></aui-select>
        <div style="--aui-select-padding-block: 6px; --aui-select-font-size: 16px">
          <aui-select></aui-select>
        </div>
      </div>
    `);
    const [empty, filled, compact] = wrapper.querySelectorAll('aui-select');
    await compact.updateComplete;
    expect(height(empty)).to.equal(height(filled)).and.to.equal(47);
    expect(height(compact)).to.equal(38);
  });

  it('reserves the height of a segmented control', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div>
        <aui-segmented
          label="Mode"
          .options=${[
            { value: 'a', label: 'Encode' },
            { value: 'b', label: 'Decode' },
          ]}
        ></aui-segmented>
      </div>
    `);
    const segmented = wrapper.querySelector('aui-segmented')!;
    await segmented.updateComplete;
    expect(height(probe('aui-segmented', wrapper))).to.equal(height(segmented));
  });

  it('keeps the segmented height independent of the inherited font', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="font-size: 24px; line-height: 2">
        <aui-segmented
          .options=${[
            { value: 'a', label: 'A' },
            { value: 'b', label: 'B' },
          ]}
        ></aui-segmented>
      </div>
    `);
    const segmented = wrapper.querySelector('aui-segmented')!;
    await segmented.updateComplete;
    expect(height(segmented)).to.equal(height(probe('aui-segmented', wrapper)));
  });

  it('reserves one line of a breadcrumb', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div>
        <aui-breadcrumb
          .items=${[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/t' }, { label: 'JSON' }]}
        ></aui-breadcrumb>
      </div>
    `);
    const breadcrumb = wrapper.querySelector('aui-breadcrumb')!;
    await breadcrumb.updateComplete;
    expect(height(probe('aui-breadcrumb', wrapper))).to.equal(height(breadcrumb));
  });

  it('lets a custom property reserve more, e.g. a footer of known height', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="--aui-footer-reserved-height: 214px; --aui-breadcrumb-reserved-height: 3lh"></div>
    `);
    expect(height(probe('aui-footer', wrapper))).to.equal(214);
    expect(height(probe('aui-breadcrumb', wrapper))).to.equal(3 * 21);
  });

  it('reserves the height of a select and hides the declarative options until upgrade', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="font-size: 20px;">
        <aui-select><option value="a">A</option></aui-select>
      </div>
    `);
    const select = wrapper.querySelector('aui-select')!;
    await select.updateComplete;
    expect(height(probe('aui-select', wrapper))).to.equal(height(select));

    // 尺寸變數會繼承：設定在祖先上時，升級前預留的高度跟著改變
    const compact = await fixture<HTMLDivElement>(html`
      <div style="--aui-select-padding-block: 6px; --aui-select-font-size: 16px">
        <aui-select><option value="a">A</option></aui-select>
      </div>
    `);
    const compactSelect = compact.querySelector('aui-select')!;
    await compactSelect.updateComplete;
    expect(height(compactSelect)).to.equal(38);
    expect(height(probe('aui-select', compact))).to.equal(38);

    // 沒有 customElements 登錄的文件：其中的自訂元素標籤一律不是 :defined
    const doc = document.implementation.createHTMLDocument();
    const rule = [...document.styleSheets]
      .filter((styleSheet) => styleSheet.href?.endsWith('/dist/styles.css'))
      .flatMap((styleSheet) => [...styleSheet.cssRules])
      .find(
        (candidate): candidate is CSSStyleRule =>
          candidate instanceof CSSStyleRule && candidate.selectorText.includes('> :where(option'),
      )!;
    expect(rule.style.display).to.equal('none');
    for (const tag of ['aui-select', 'aui-segmented']) {
      const host = doc.createElement(tag);
      const option = host.appendChild(doc.createElement('option'));
      expect(option.matches(rule.selectorText), tag).to.be.true;
    }
    expect(select.querySelector('option')!.matches(rule.selectorText), 'upgraded').to.be.false;
  });

  it('shows only the first tab panel before the upgrade', () => {
    const rule = [...document.styleSheets]
      .filter((styleSheet) => styleSheet.href?.endsWith('/dist/styles.css'))
      .flatMap((styleSheet) => [...styleSheet.cssRules])
      .find(
        (candidate): candidate is CSSStyleRule =>
          candidate instanceof CSSStyleRule &&
          candidate.selectorText.includes('aui-tabs:not(:defined, :has('),
      )!;
    expect(rule.style.display).to.equal('none');
    // 沒有 customElements 登錄的文件：其中的自訂元素標籤一律不是 :defined
    const doc = document.implementation.createHTMLDocument();
    const host = doc.createElement('aui-tabs');
    host.innerHTML =
      '<button slot="tab">A</button><button slot="tab">B</button><div>a</div><div>b</div><div>c</div>';
    const hidden = [...host.children].map((child) => child.matches(rule.selectorText));
    expect(hidden).to.deep.equal([false, false, false, true, true]);

    // 作者自己在未選取的面板上寫了 hidden（選取的不是第一個）：以作者的標記為準
    host.innerHTML =
      '<button slot="tab">A</button><button slot="tab">B</button><div hidden>a</div><div>b</div>';
    expect([...host.children].some((child) => child.matches(rule.selectorText))).to.be.false;
  });

  for (const tag of ['aui-switch', 'aui-checkbox'] as const) {
    it(`reserves the indicator and text position of <${tag}>`, async () => {
      const wrapper = await fixture<HTMLDivElement>(html`<div style="font-size: 20px;"></div>`);
      const size = (element: Element) => {
        const { width, height } = element.getBoundingClientRect();
        return `${Math.round(width)}x${height}`;
      };
      for (const text of ['', 'Enable sync']) {
        const control = document.createElement(tag) as HTMLElement & {
          updateComplete: Promise<unknown>;
        };
        control.textContent = text;
        wrapper.append(control);
        await control.updateComplete;
        const pending = probe(tag, wrapper);
        pending.textContent = text;
        if (text) pending.style.cssText += pendingRule(tag, ', :empty').style.cssText;
        expect(size(pending), text || 'no text').to.equal(size(control));
      }
    });
  }

  it('reserves the size of a spinner and the height of a progress bar', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="width: 200px; font-size: 20px">
        <aui-spinner></aui-spinner>
        <aui-progress value="40"></aui-progress>
        <div style="--aui-spinner-size: 20px; --aui-progress-height: 4px">
          <aui-spinner size="lg"></aui-spinner>
          <aui-progress></aui-progress>
        </div>
      </div>
    `);
    const custom = wrapper.querySelector('div')!;
    const box = (element: Element) => {
      const { width, height } = element.getBoundingClientRect();
      return `${width}x${height}`;
    };
    const [spinner, customSpinner] = wrapper.querySelectorAll('aui-spinner');
    const [progress, customProgress] = wrapper.querySelectorAll('aui-progress');
    await customProgress.updateComplete;
    expect(box(probe('aui-spinner', wrapper)))
      .to.equal(box(spinner))
      .and.to.equal('24x24');
    expect(box(probe('aui-progress', wrapper)))
      .to.equal(box(progress))
      .and.to.equal('200x8');
    // 尺寸變數會繼承：升級前後都套用
    expect(box(probe('aui-spinner', custom)))
      .to.equal(box(customSpinner))
      .and.to.equal('20x20');
    expect(box(probe('aui-progress', custom))).to.equal(box(customProgress));
    expect(height(customProgress)).to.equal(4);

    // 依內容決定寬度的位置：升級前後都是 160px
    const row = await fixture<HTMLDivElement>(html`
      <div style="display: flex; width: 400px"><aui-progress value="40"></aui-progress></div>
    `);
    await row.querySelector('aui-progress')!.updateComplete;
    expect(box(probe('aui-progress', row)))
      .to.equal(box(row.querySelector('aui-progress')!))
      .and.to.equal('160x8');

    // size 屬性在升級前就決定大小
    const sized = (size: string) =>
      [...document.styleSheets]
        .filter((styleSheet) => styleSheet.href?.endsWith('/dist/styles.css'))
        .flatMap((styleSheet) => [...styleSheet.cssRules])
        .find(
          (rule): rule is CSSStyleRule =>
            rule instanceof CSSStyleRule &&
            rule.selectorText === `:where(aui-spinner[size="${size}"]:not(:defined, [hidden]))`,
        )!;
    expect(sized('sm').style.width.replace(/\s/g, '')).to.equal('var(--aui-spinner-size,16px)');
    expect(sized('lg').style.height.replace(/\s/g, '')).to.equal('var(--aui-spinner-size,40px)');
  });

  it('matches only elements that are not upgraded and not hidden, with zero specificity', () => {
    // 沒有 customElements 登錄的文件：其中的自訂元素標籤一律不是 :defined
    const doc = document.implementation.createHTMLDocument();
    for (const tag of [
      'aui-segmented',
      'aui-breadcrumb',
      'aui-footer',
      'aui-switch',
      'aui-checkbox',
      'aui-select',
      'aui-input',
      'aui-field',
      'aui-tabs',
      'aui-spinner',
      'aui-progress',
    ]) {
      const { selectorText } = pendingRule(tag);
      const pending = doc.createElement(tag);
      const hidden = doc.createElement(tag);
      hidden.hidden = true;
      expect(pending.matches(selectorText), tag).to.be.true;
      expect(hidden.matches(selectorText), `${tag}[hidden]`).to.be.false;
      // :where() 的權重為 0：使用端寫的 aui-xxx { … } 也會優先（與升級後的 :host 相同）
      expect(selectorText.startsWith(':where('), tag).to.be.true;
    }
  });

  it('keeps a footer at the bottom of a flex column before the upgrade, as after it', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`
      <div style="display: flex; flex-direction: column; height: 400px">
        <p style="margin: 0">Content</p>
      </div>
    `);
    const footer = probe('aui-footer', wrapper);
    footer.style.minHeight = '20px';
    expect(footer.getBoundingClientRect().bottom).to.equal(wrapper.getBoundingClientRect().bottom);
  });
});
