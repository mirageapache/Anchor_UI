import { expect, fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { getAxNode } from '../../test-utils/ax.js';
import './index.js';
import type { AuiTabs } from './tabs.js';
import type { TabsChangeDetail } from './tabs.types.js';

const tabsOf = (el: AuiTabs) => [...el.querySelectorAll<HTMLElement>(':scope > [slot="tab"]')];
const panelsOf = (el: AuiTabs) => [...el.querySelectorAll<HTMLElement>(':scope > :not([slot])')];
const selectedOf = (el: AuiTabs) =>
  tabsOf(el).map((tab) => tab.getAttribute('aria-selected') === 'true');
const visibleOf = (el: AuiTabs) => panelsOf(el).map((panel) => !panel.hasAttribute('hidden'));

/** MutationObserver 的回呼在 microtask 執行 */
async function settle(el: AuiTabs): Promise<void> {
  await Promise.resolve();
  await el.updateComplete;
}

const basic = (attrs: { value?: string; activation?: string } = {}) => html`
  <aui-tabs label="Settings" value=${attrs.value ?? ''} activation=${attrs.activation ?? 'auto'}>
    <button slot="tab" value="one">One</button>
    <button slot="tab" value="two">Two</button>
    <button slot="tab" value="three">Three</button>
    <div>Panel one</div>
    <div>Panel two <a href="#x">link</a></div>
    <div>Panel three</div>
  </aui-tabs>
`;

describe('AuiTabs (<aui-tabs>)', () => {
  describe('structure', () => {
    it('adds tab roles and states and shows only the first panel by default', async () => {
      const el = await fixture<AuiTabs>(basic());
      const tabs = tabsOf(el);
      const panels = panelsOf(el);
      expect(el.shadowRoot!.querySelector('[role="tablist"]')!.getAttribute('aria-label')).to.equal(
        'Settings',
      );
      expect(tabs.map((tab) => tab.getAttribute('role'))).to.deep.equal(['tab', 'tab', 'tab']);
      expect(tabs.map((tab) => tab.getAttribute('type'))).to.deep.equal([
        'button',
        'button',
        'button',
      ]);
      expect(selectedOf(el)).to.deep.equal([true, false, false]);
      expect(tabs.map((tab) => tab.tabIndex)).to.deep.equal([0, -1, -1]);
      expect(el.value).to.equal('one');
      // 只有顯示中的面板帶角色與名稱：隱藏的面板不該成為一個個空的 tabpanel
      expect(panels.map((panel) => panel.getAttribute('role'))).to.deep.equal([
        'tabpanel',
        null,
        null,
      ]);
      expect(panels[0].getAttribute('aria-labelledby')).to.equal(tabs[0].id);
      expect(new Set(tabs.map((tab) => tab.id)).size).to.equal(3);
      expect(visibleOf(el)).to.deep.equal([true, false, false]);
      expect(panels[1].getAttribute('hidden')).to.equal('until-found');
      expect(panels[1].getBoundingClientRect().height).to.equal(0);
    });

    it('selects the tab named by value and falls back to the first enabled tab', async () => {
      const el = await fixture<AuiTabs>(basic({ value: 'two' }));
      expect(selectedOf(el)).to.deep.equal([false, true, false]);
      expect(visibleOf(el)).to.deep.equal([false, true, false]);

      const fallback = await fixture<AuiTabs>(html`
        <aui-tabs value="missing">
          <button slot="tab" value="a" disabled>A</button>
          <button slot="tab" value="b">B</button>
          <div>a</div>
          <div>b</div>
        </aui-tabs>
      `);
      expect(fallback.value).to.equal('b');
      expect(selectedOf(fallback)).to.deep.equal([false, true]);
    });

    it('uses the position as the value of a tab without one', async () => {
      const el = await fixture<AuiTabs>(html`
        <aui-tabs value="1">
          <button slot="tab">A</button>
          <button slot="tab">B</button>
          <div>a</div>
          <div>b</div>
        </aui-tabs>
      `);
      expect(selectedOf(el)).to.deep.equal([false, true]);
    });

    it('keeps the ids and the type of tabs that already have them', async () => {
      const el = await fixture<AuiTabs>(html`
        <aui-tabs>
          <button slot="tab" id="mine" type="submit">A</button>
          <div>a</div>
        </aui-tabs>
      `);
      expect(tabsOf(el)[0].id).to.equal('mine');
      expect(tabsOf(el)[0].getAttribute('type')).to.equal('submit');
      expect(panelsOf(el)[0].getAttribute('aria-labelledby')).to.equal('mine');
    });

    it('makes the selected panel a Tab stop only when it has no focusable content', async () => {
      const el = await fixture<AuiTabs>(basic());
      expect(panelsOf(el)[0].getAttribute('tabindex')).to.equal('0');
      el.value = 'two';
      await el.updateComplete;
      expect(panelsOf(el)[0].hasAttribute('tabindex')).to.be.false;
      expect(panelsOf(el)[1].hasAttribute('tabindex')).to.be.false;
    });

    it('updates the panel Tab stop when focusable content is added, disabled or removed later', async () => {
      const el = await fixture<AuiTabs>(basic());
      const panel = panelsOf(el)[0];
      const flush = async () => {
        await new Promise((resolve) => setTimeout(resolve));
        await el.updateComplete;
      };
      expect(panel.getAttribute('tabindex')).to.equal('0');

      const wrapper = document.createElement('p');
      const button = document.createElement('button');
      wrapper.append(button);
      panel.append(wrapper);
      await flush();
      expect(panel.hasAttribute('tabindex'), 'button added').to.be.false;

      button.disabled = true;
      await flush();
      expect(panel.getAttribute('tabindex'), 'button disabled').to.equal('0');

      button.disabled = false;
      await flush();
      expect(panel.hasAttribute('tabindex')).to.be.false;
      wrapper.remove();
      await flush();
      expect(panel.getAttribute('tabindex'), 'button removed').to.equal('0');
    });

    it('follows value set from script without dispatching aui-change', async () => {
      const el = await fixture<AuiTabs>(basic());
      let count = 0;
      el.addEventListener('aui-change', () => count++);
      el.value = 'three';
      await el.updateComplete;
      expect(selectedOf(el)).to.deep.equal([false, false, true]);
      expect(visibleOf(el)).to.deep.equal([false, false, true]);
      expect(count).to.equal(0);
    });

    it('follows tabs and panels that are added or removed, and restores removed elements', async () => {
      const el = await fixture<AuiTabs>(basic({ value: 'three' }));
      const [first] = tabsOf(el);
      const [firstPanel, , lastPanel] = panelsOf(el);
      tabsOf(el)[2].remove();
      lastPanel.remove();
      await settle(el);
      expect(el.value, 'falls back when the selected tab is removed').to.equal('one');
      expect(visibleOf(el)).to.deep.equal([true, false]);
      expect(lastPanel.hasAttribute('role')).to.be.false;
      expect(lastPanel.hasAttribute('hidden')).to.be.false;

      first.remove();
      firstPanel.remove();
      await settle(el);
      expect(first.hasAttribute('role')).to.be.false;
      expect(first.hasAttribute('aria-selected')).to.be.false;
      expect(el.value).to.equal('two');

      const tab = document.createElement('button');
      tab.slot = 'tab';
      tab.setAttribute('value', 'new');
      tab.textContent = 'New';
      const panel = document.createElement('div');
      el.append(tab, panel);
      await settle(el);
      expect(tab.getAttribute('role')).to.equal('tab');
      expect(visibleOf(el)).to.deep.equal([true, false]);
      tab.click();
      expect(panel.getAttribute('aria-labelledby')).to.equal(tab.id);
    });

    it('reacts when a tab is renamed later, and selects a tab that arrives after value was set', async () => {
      const el = await fixture<AuiTabs>(basic({ value: 'two' }));
      tabsOf(el)[1].setAttribute('value', 'renamed');
      await settle(el);
      expect(el.value, 'the selected tab no longer matches').to.equal('one');

      // 指定的值仍然記著：對應的分頁出現時就選取它（框架稍後才渲染的分頁）
      tabsOf(el)[2].setAttribute('value', 'two');
      await settle(el);
      expect(el.value).to.equal('two');
      expect(visibleOf(el)).to.deep.equal([false, false, true]);

      const late = await fixture<AuiTabs>(html`
        <aui-tabs value="b"
          ><button slot="tab" value="a">A</button>
          <div>a</div></aui-tabs
        >
      `);
      expect(late.value).to.equal('a');
      const tab = document.createElement('button');
      tab.slot = 'tab';
      tab.setAttribute('value', 'b');
      late.append(tab, document.createElement('div'));
      await settle(late);
      expect(late.value).to.equal('b');
    });

    it('applies a value set from script synchronously', async () => {
      const el = await fixture<AuiTabs>(basic());
      el.value = 'two';
      expect(el.value).to.equal('two');
      expect(visibleOf(el)).to.deep.equal([false, true, false]);
      el.value = 'missing';
      expect(el.value, 'falls back to the first tab').to.equal('one');
    });

    it('keeps the tab list reachable when the selected tab is disabled', async () => {
      const el = await fixture<AuiTabs>(basic({ value: 'two' }));
      tabsOf(el)[1].setAttribute('disabled', '');
      await settle(el);
      expect(el.value).to.equal('two');
      expect(tabsOf(el).map((tab) => tab.getAttribute('tabindex'))).to.deep.equal([
        '0',
        '-1',
        '-1',
      ]);
    });

    it('restores the attributes that elements had before, and leaves a panel tabindex alone', async () => {
      const el = await fixture<AuiTabs>(html`
        <aui-tabs>
          <button slot="tab" value="a">A</button>
          <button slot="tab" value="b" tabindex="5" role="button">B</button>
          <div tabindex="-1">a</div>
          <div hidden role="region" aria-labelledby="x">b</div>
        </aui-tabs>
      `);
      const [, tab] = tabsOf(el);
      const [first, panel] = panelsOf(el);
      expect(first.getAttribute('tabindex'), 'user tabindex on a panel').to.equal('-1');
      el.value = 'b';
      expect(panel.hasAttribute('hidden')).to.be.false;
      expect(panel.getAttribute('role')).to.equal('tabpanel');

      tab.remove();
      panel.remove();
      await settle(el);
      expect(tab.getAttribute('tabindex')).to.equal('5');
      expect(tab.getAttribute('role')).to.equal('button');
      expect(tab.hasAttribute('aria-selected')).to.be.false;
      expect(tab.hasAttribute('type')).to.be.false;
      expect(tab.id).to.equal('');
      expect(panel.getAttribute('hidden')).to.equal('');
      expect(panel.getAttribute('role')).to.equal('region');
      expect(panel.getAttribute('aria-labelledby')).to.equal('x');
    });

    it('picks up changes made while detached', async () => {
      const el = await fixture<AuiTabs>(basic());
      const parent = el.parentElement!;
      el.remove();
      tabsOf(el)[0].setAttribute('disabled', '');
      tabsOf(el)[0].setAttribute('value', 'zero');
      parent.append(el);
      expect(el.value).to.equal('two');
    });
  });

  describe('pointer', () => {
    it('selects the clicked tab and dispatches aui-change with value already updated', async () => {
      const el = await fixture<AuiTabs>(basic());
      const seen: (TabsChangeDetail & { current: string })[] = [];
      el.addEventListener('aui-change', (event) => {
        seen.push({ ...(event as CustomEvent<TabsChangeDetail>).detail, current: el.value });
      });
      tabsOf(el)[2].click();
      expect(seen).to.deep.equal([{ value: 'three', previousValue: 'one', current: 'three' }]);
      expect(visibleOf(el)).to.deep.equal([false, false, true]);

      tabsOf(el)[2].click();
      expect(seen.length, 'clicking the selected tab again').to.equal(1);
    });

    it('selects when an element inside the tab is clicked', async () => {
      const el = await fixture<AuiTabs>(html`
        <aui-tabs>
          <button slot="tab">A</button>
          <button slot="tab"><span id="inner">B</span></button>
          <div>a</div>
          <div>b</div>
        </aui-tabs>
      `);
      el.querySelector<HTMLElement>('#inner')!.click();
      expect(el.value).to.equal('1');
    });

    it('leaves clicks and keys on an interactive element inside a tab to that element', async () => {
      const el = await fixture<AuiTabs>(html`
        <aui-tabs activation="manual">
          <div slot="tab" value="a">A</div>
          <div slot="tab" value="b">B <button id="close">x</button></div>
          <div>a</div>
          <div>b</div>
        </aui-tabs>
      `);
      const close = el.querySelector<HTMLButtonElement>('#close')!;
      let clicks = 0;
      close.addEventListener('click', () => clicks++);
      close.click();
      close.focus();
      await sendKeys({ press: 'Enter' });
      expect(clicks).to.equal(2);
      expect(el.value).to.equal('a');
    });

    it('ignores disabled and aria-disabled tabs', async () => {
      const el = await fixture<AuiTabs>(html`
        <aui-tabs>
          <button slot="tab" value="a">A</button>
          <button slot="tab" value="b" aria-disabled="true">B</button>
          <div>a</div>
          <div>b</div>
        </aui-tabs>
      `);
      tabsOf(el)[1].click();
      expect(el.value).to.equal('a');
    });

    it('does not submit an enclosing form', async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <aui-tabs>
            <button slot="tab">A</button>
            <button slot="tab">B</button>
            <div>a</div>
            <div>b</div>
          </aui-tabs>
        </form>
      `);
      let submitted = false;
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        submitted = true;
      });
      const el = form.querySelector('aui-tabs')!;
      await el.updateComplete;
      tabsOf(el)[1].click();
      expect(submitted).to.be.false;
    });
  });

  describe('keyboard', () => {
    it('keeps a single Tab stop on the selected tab, then moves into the panel', async () => {
      const wrapper = await fixture<HTMLDivElement>(html`
        <div><button id="before">before</button>${basic({ value: 'two' })}</div>
      `);
      const el = wrapper.querySelector('aui-tabs')!;
      await el.updateComplete;
      wrapper.querySelector<HTMLElement>('#before')!.focus();
      await sendKeys({ press: 'Tab' });
      expect(document.activeElement === tabsOf(el)[1]).to.be.true;
      await sendKeys({ press: 'Tab' });
      expect(document.activeElement === panelsOf(el)[1].querySelector('a')).to.be.true;
    });

    it('moves and selects with the arrow keys, Home and End, wrapping at the ends', async () => {
      const el = await fixture<AuiTabs>(basic());
      const tabs = tabsOf(el);
      const changes: string[] = [];
      el.addEventListener('aui-change', () => changes.push(el.value));
      tabs[0].focus();
      await sendKeys({ press: 'ArrowRight' });
      expect(document.activeElement === tabs[1]).to.be.true;
      expect(el.value).to.equal('two');
      await sendKeys({ press: 'End' });
      expect(el.value).to.equal('three');
      await sendKeys({ press: 'ArrowRight' });
      expect(el.value).to.equal('one');
      await sendKeys({ press: 'ArrowLeft' });
      expect(el.value).to.equal('three');
      await sendKeys({ press: 'Home' });
      expect(el.value).to.equal('one');
      expect(changes).to.deep.equal(['two', 'three', 'one', 'three', 'one']);
      expect(tabs.map((tab) => tab.tabIndex)).to.deep.equal([0, -1, -1]);
    });

    it('reverses the arrow keys in RTL', async () => {
      const wrapper = await fixture<HTMLDivElement>(html`<div dir="rtl">${basic()}</div>`);
      const el = wrapper.querySelector('aui-tabs')!;
      await el.updateComplete;
      tabsOf(el)[0].focus();
      await sendKeys({ press: 'ArrowLeft' });
      expect(el.value).to.equal('two');
      await sendKeys({ press: 'ArrowRight' });
      expect(el.value).to.equal('one');
    });

    it('skips disabled tabs and does not select aria-disabled ones', async () => {
      const el = await fixture<AuiTabs>(html`
        <aui-tabs>
          <button slot="tab" value="a">A</button>
          <button slot="tab" value="b" disabled>B</button>
          <button slot="tab" value="c" aria-disabled="true">C</button>
          <button slot="tab" value="d">D</button>
          <div>a</div>
          <div>b</div>
          <div>c</div>
          <div>d</div>
        </aui-tabs>
      `);
      const tabs = tabsOf(el);
      tabs[0].focus();
      await sendKeys({ press: 'ArrowRight' });
      expect(document.activeElement === tabs[2]).to.be.true;
      expect(el.value).to.equal('a');
      await sendKeys({ press: 'ArrowRight' });
      expect(el.value).to.equal('d');
    });

    it('only moves focus with activation="manual" until Enter or Space', async () => {
      const el = await fixture<AuiTabs>(basic({ activation: 'manual' }));
      const tabs = tabsOf(el);
      tabs[0].focus();
      await sendKeys({ press: 'ArrowRight' });
      expect(document.activeElement === tabs[1]).to.be.true;
      expect(el.value).to.equal('one');
      await sendKeys({ press: 'Enter' });
      expect(el.value).to.equal('two');
      await sendKeys({ press: 'ArrowRight' });
      await sendKeys({ press: 'Space' });
      expect(el.value).to.equal('three');
    });

    it('activates tabs that are not buttons with Enter and Space', async () => {
      const el = await fixture<AuiTabs>(html`
        <aui-tabs activation="manual">
          <span slot="tab" value="a">A</span>
          <span slot="tab" value="b">B</span>
          <div>a</div>
          <div>b</div>
        </aui-tabs>
      `);
      const tabs = tabsOf(el);
      tabs[0].focus();
      await sendKeys({ press: 'ArrowRight' });
      await sendKeys({ press: 'Enter' });
      expect(el.value).to.equal('b');
    });

    it('leaves keys with modifiers and keys from inside a panel alone', async () => {
      const el = await fixture<AuiTabs>(basic({ value: 'two' }));
      panelsOf(el)[1].querySelector('a')!.focus();
      await sendKeys({ press: 'ArrowRight' });
      expect(el.value).to.equal('two');
      tabsOf(el)[1].focus();
      await sendKeys({ press: 'Shift+ArrowRight' });
      expect(el.value).to.equal('two');
    });
  });

  describe('nested tabs', () => {
    it('handles only its own tabs', async () => {
      const el = await fixture<AuiTabs>(html`
        <aui-tabs id="outer">
          <button slot="tab" value="a">A</button>
          <button slot="tab" value="b">B</button>
          <div>
            <aui-tabs id="inner">
              <button slot="tab" value="x">X</button>
              <button slot="tab" value="y">Y</button>
              <div>x</div>
              <div>y</div>
            </aui-tabs>
          </div>
          <div>b</div>
        </aui-tabs>
      `);
      const inner = el.querySelector<AuiTabs>('#inner')!;
      await inner.updateComplete;
      const events: string[] = [];
      el.addEventListener('aui-change', (event) => events.push((event.target as Element).id));
      tabsOf(inner)[1].click();
      expect(inner.value).to.equal('y');
      expect(el.value).to.equal('a');
      expect(events).to.deep.equal(['inner']);
    });
  });

  describe('find in page', () => {
    it('switches to the panel that the browser reveals (beforematch)', async () => {
      const el = await fixture<AuiTabs>(basic());
      const changes: string[] = [];
      el.addEventListener('aui-change', () => changes.push(el.value));
      panelsOf(el)[2].dispatchEvent(new Event('beforematch', { bubbles: true }));
      expect(el.value).to.equal('three');
      expect(visibleOf(el)).to.deep.equal([false, false, true]);
      expect(changes).to.deep.equal(['three']);
    });

    it('keeps the panel of a disabled tab out of find-in-page', async () => {
      const el = await fixture<AuiTabs>(html`
        <aui-tabs>
          <button slot="tab" value="a">A</button>
          <button slot="tab" value="b" disabled>B</button>
          <button slot="tab" value="c">C</button>
          <div>a</div>
          <div>b</div>
          <div>c</div>
          <div>no tab</div>
        </aui-tabs>
      `);
      expect(panelsOf(el).map((panel) => panel.getAttribute('hidden'))).to.deep.equal([
        null,
        '',
        'until-found',
        '',
      ]);
      panelsOf(el)[1].dispatchEvent(new Event('beforematch', { bubbles: true }));
      expect(el.value).to.equal('a');
    });

    it('still finds hidden panels when the page hides [hidden] with display: none', async () => {
      const style = document.createElement('style');
      style.textContent = '[hidden] { display: none; }';
      document.head.append(style);
      try {
        const el = await fixture<AuiTabs>(basic());
        const [, hidden] = panelsOf(el);
        expect(getComputedStyle(hidden).display).to.equal('block');
        expect(getComputedStyle(hidden).contentVisibility).to.equal('hidden');
        expect(hidden.getBoundingClientRect().height).to.equal(0);
      } finally {
        style.remove();
      }
    });
  });

  describe('overflow', () => {
    it('keeps the tabs on one line, scrolls the tab list and reveals the selected tab', async () => {
      const el = await fixture<AuiTabs>(html`
        <aui-tabs style="width: 200px;">
          ${[1, 2, 3, 4, 5, 6].map(
            (n) => html`<button slot="tab" value=${String(n)}>Section number ${n}</button>`,
          )}
          ${[1, 2, 3, 4, 5, 6].map((n) => html`<div>Panel ${n}</div>`)}
        </aui-tabs>
      `);
      const list = el.shadowRoot!.querySelector<HTMLElement>('.tablist')!;
      const tabs = tabsOf(el);
      expect(list.scrollWidth).to.be.greaterThan(list.clientWidth);
      expect(new Set(tabs.map((tab) => tab.getBoundingClientRect().top)).size).to.equal(1);

      tabs[0].focus();
      await sendKeys({ press: 'End' });
      const inView = (tab: HTMLElement) => {
        const rect = tab.getBoundingClientRect();
        const box = list.getBoundingClientRect();
        return rect.left >= box.left - 1 && rect.right <= box.right + 1;
      };
      expect(inView(tabs[5])).to.be.true;

      // 以程式設定、或一開始就選取看不到的分頁，也會捲進可視範圍；頁面本身不捲動
      const pageScroll = window.scrollY;
      el.value = '1';
      expect(inView(tabs[0])).to.be.true;
      expect(window.scrollY).to.equal(pageScroll);

      const initial = await fixture<AuiTabs>(html`
        <aui-tabs style="width: 200px;" value="6">
          ${[1, 2, 3, 4, 5, 6].map(
            (n) => html`<button slot="tab" value=${String(n)}>Section number ${n}</button>`,
          )}
          <div>Panel</div>
        </aui-tabs>
      `);
      const initialList = initial.shadowRoot!.querySelector<HTMLElement>('.tablist')!;
      expect(initialList.scrollLeft).to.be.greaterThan(0);
    });
  });

  describe('layout', () => {
    it('scrolls instead of stretching a grid or flex container', async () => {
      const many = () => html`
        <aui-tabs>
          ${[1, 2, 3, 4, 5, 6].map((n) => html`<button slot="tab">Section number ${n}</button>`)}
          <div>Panel</div>
        </aui-tabs>
      `;
      const wrapper = await fixture<HTMLDivElement>(html`
        <div style="width: 200px;">
          <div id="grid" style="display: grid; grid-template-columns: 1fr;">${many()}</div>
          <div id="flex" style="display: flex;">${many()}</div>
          <div id="column" style="display: flex; flex-flow: column wrap;">${many()}</div>
        </div>
      `);
      for (const id of ['grid', 'flex', 'column']) {
        const el = wrapper.querySelector<AuiTabs>(`#${id} > aui-tabs`)!;
        await el.updateComplete;
        const list = el.shadowRoot!.querySelector<HTMLElement>('.tablist')!;
        expect(el.getBoundingClientRect().width, id).to.equal(200);
        expect(list.scrollWidth, id).to.be.greaterThan(list.clientWidth);
      }
    });
  });

  describe('accessibility tree', () => {
    it('exposes tabs inside a named tablist and a panel named by its tab', async () => {
      const el = await fixture<AuiTabs>(basic({ value: 'two' }));
      const list = await getAxNode(el.shadowRoot!.querySelector('[role="tablist"]')!);
      expect(list.role).to.equal('tablist');
      expect(list.name).to.equal('Settings');
      const tab = await getAxNode(tabsOf(el)[1]);
      expect(tab.role).to.equal('tab');
      expect(tab.name).to.equal('Two');
      expect(tab.properties.selected).to.equal(true);
      const panel = await getAxNode(panelsOf(el)[1]);
      expect(panel.role).to.equal('tabpanel');
      expect(panel.name).to.equal('Two');
    });

    it('does not expose hidden panels as empty tab panels', async () => {
      const el = await fixture<AuiTabs>(basic({ value: 'two' }));
      for (const panel of [panelsOf(el)[0], panelsOf(el)[2]]) {
        const node = await getAxNode(panel);
        expect(node.role).to.not.equal('tabpanel');
        expect(node.name ?? '').to.equal('');
      }
    });
  });
});
