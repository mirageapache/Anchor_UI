import { expect, fixture, html } from '@open-wc/testing';
import './index.js';
import type { AuiPageHeader } from './page-header.js';

const part = <T extends Element = HTMLElement>(el: AuiPageHeader, name: string) =>
  el.shadowRoot!.querySelector<T>(`[part="${name}"]`)!;
const rect = (el: AuiPageHeader, name: string) => part(el, name).getBoundingClientRect();

/** 等待 light DOM 變動（MutationObserver）觸發的重新渲染 */
async function settle(el: AuiPageHeader): Promise<void> {
  await el.updateComplete;
  await new Promise((resolve) => requestAnimationFrame(resolve));
  await el.updateComplete;
}

const SLOT_PARTS = ['breadcrumb', 'tags', 'prefix', 'suffix', 'actions', 'footer'] as const;

describe('AuiPageHeader (<aui-page-header>)', () => {
  describe('rendering', () => {
    it('renders the heading as an h1 with the description below it', async () => {
      const el = await fixture<AuiPageHeader>(
        html`<aui-page-header
          heading="Settings"
          description="Manage your account"
        ></aui-page-header>`,
      );
      expect(el.headingLevel).to.equal(1);
      const heading = part(el, 'heading');
      expect(heading.tagName).to.equal('H1');
      expect(heading.textContent!.trim()).to.equal('Settings');
      expect(part(el, 'description').textContent!.trim()).to.equal('Manage your account');
      expect(part(el, 'description').hidden).to.be.false;
    });

    it('uses heading-level for the heading element and falls back to h1 for invalid values', async () => {
      const el = await fixture<AuiPageHeader>(
        html`<aui-page-header heading="Orders" heading-level="2"></aui-page-header>`,
      );
      expect(part(el, 'heading').tagName).to.equal('H2');
      el.headingLevel = 9 as never;
      await el.updateComplete;
      expect(part(el, 'heading').tagName).to.equal('H1');
    });

    it('does not render an empty heading element without heading content', async () => {
      const el = await fixture<AuiPageHeader>(html`<aui-page-header></aui-page-header>`);
      expect(part(el, 'heading')).to.be.null;
      expect(part(el, 'description').hidden).to.be.true;
    });

    it('prefers slotted heading and description over the properties', async () => {
      const el = await fixture<AuiPageHeader>(html`
        <aui-page-header heading="Property" description="Property text">
          <span slot="heading">Slotted <em>heading</em></span>
          <p>Slotted description</p>
        </aui-page-header>
      `);
      const headingSlot = part(el, 'heading').querySelector('slot')!;
      expect(headingSlot.assignedElements()[0].textContent).to.equal('Slotted heading');
      // 有 slot 內容時不再顯示 description 屬性
      expect(part(el, 'description').textContent!.trim()).to.equal('');
      expect(
        el.shadowRoot!.querySelector<HTMLSlotElement>('slot:not([name])')!.assignedElements(),
      ).to.have.length(1);
    });

    it('wraps the header in a plain div so it does not become a banner landmark', async () => {
      const el = await fixture<AuiPageHeader>(
        html`<aui-page-header heading="A"></aui-page-header>`,
      );
      expect(part(el, 'base').tagName).to.equal('DIV');
      expect(el.shadowRoot!.querySelector('header')).to.be.null;
    });

    it('does not register any other component', async () => {
      await fixture(html`<aui-page-header heading="A"></aui-page-header>`);
      expect(customElements.get('aui-tag')).to.be.undefined;
      expect(customElements.get('aui-favorite-btn')).to.be.undefined;
      expect(customElements.get('aui-header')).to.be.undefined;
    });
  });

  describe('slots', () => {
    it('hides every slot container without content', async () => {
      const el = await fixture<AuiPageHeader>(
        html`<aui-page-header heading="A"></aui-page-header>`,
      );
      for (const name of SLOT_PARTS) {
        expect(part(el, name).hidden, name).to.be.true;
      }
    });

    it('shows each slot container once it has content', async () => {
      const el = await fixture<AuiPageHeader>(html`
        <aui-page-header heading="A">
          <nav slot="breadcrumb">Home</nav>
          <span slot="tags">tag</span>
          <button slot="prefix">Back</button>
          <span slot="suffix">Beta</span>
          <button slot="actions">Edit</button>
          <div slot="footer">Tabs</div>
        </aui-page-header>
      `);
      for (const name of SLOT_PARTS) {
        expect(part(el, name).hidden, name).to.be.false;
        const slot = part(el, name).querySelector<HTMLSlotElement>(`slot[name="${name}"]`)!;
        expect(slot.assignedElements(), name).to.have.length(1);
      }
    });

    it('updates the containers when slotted content is added or removed later', async () => {
      const el = await fixture<AuiPageHeader>(
        html`<aui-page-header heading="A"></aui-page-header>`,
      );
      const button = document.createElement('button');
      button.slot = 'prefix';
      button.textContent = 'Back';
      el.append(button);
      await settle(el);
      expect(part(el, 'prefix').hidden).to.be.false;

      button.remove();
      await settle(el);
      expect(part(el, 'prefix').hidden).to.be.true;
    });

    it('follows text bound into the default slot (framework text bindings)', async () => {
      const el = await fixture<AuiPageHeader>(
        html`<aui-page-header heading="A"> </aui-page-header>`,
      );
      expect(part(el, 'description').hidden).to.be.true;
      el.firstChild!.textContent = 'Now with a description';
      await settle(el);
      expect(part(el, 'description').hidden).to.be.false;
    });
  });

  describe('layout', () => {
    it('leaves no gap for empty slots above the title row', async () => {
      const el = await fixture<AuiPageHeader>(
        html`<aui-page-header style="width: 400px" heading="A"></aui-page-header>`,
      );
      expect(rect(el, 'title-row').top).to.equal(rect(el, 'base').top);
      // 標題組佔滿整列，沒有被空的 suffix / actions 容器與間距擠掉
      const group = el.shadowRoot!.querySelector('.page-header__title-group')!;
      expect(group.getBoundingClientRect().width).to.equal(400);
    });

    it('aligns the description with the heading, not under the prefix', async () => {
      const el = await fixture<AuiPageHeader>(html`
        <aui-page-header style="width: 480px" heading="Order #1024" description="Placed yesterday">
          <button slot="prefix" style="width: 40px; height: 24px">←</button>
        </aui-page-header>
      `);
      const prefix = rect(el, 'prefix');
      const heading = rect(el, 'heading');
      expect(heading.left).to.be.greaterThan(prefix.right);
      expect(rect(el, 'description').left).to.equal(heading.left);
    });

    it('centres prefix and suffix on the first line of a wrapping heading', async () => {
      const el = await fixture<AuiPageHeader>(html`
        <aui-page-header style="width: 260px" heading="A heading long enough to wrap onto lines">
          <span slot="prefix" style="display: block; width: 24px; height: 24px"></span>
          <span slot="suffix" style="display: block; width: 24px; height: 24px"></span>
        </aui-page-header>
      `);
      const heading = part(el, 'heading');
      const lineHeight = parseFloat(getComputedStyle(heading).lineHeight);
      const top = heading.getBoundingClientRect().top;
      expect(heading.getBoundingClientRect().height).to.be.greaterThan(lineHeight * 1.5);
      for (const name of ['prefix', 'suffix'] as const) {
        const item = part(el, name).querySelector('slot')!.assignedElements()[0];
        const box = item.getBoundingClientRect();
        expect(box.top + box.height / 2, name).to.be.closeTo(top + lineHeight / 2, 1);
      }
    });

    it('places the suffix right after the heading text and the actions at the far end', async () => {
      const el = await fixture<AuiPageHeader>(html`
        <aui-page-header style="width: 600px" heading="Short">
          <span slot="suffix">Beta</span>
          <button slot="actions">Edit</button>
        </aui-page-header>
      `);
      const heading = rect(el, 'heading');
      const suffix = rect(el, 'suffix');
      expect(suffix.left - heading.right).to.be.closeTo(8, 1);
      expect(rect(el, 'actions').right).to.be.closeTo(rect(el, 'base').right, 1);
    });

    it('moves actions to their own line in a narrow container instead of crushing the title', async () => {
      const el = await fixture<AuiPageHeader>(html`
        <aui-page-header style="width: 300px" heading="Dashboard">
          <button slot="actions" style="width: 90px">Share</button>
          <button slot="actions" style="width: 90px">Export</button>
        </aui-page-header>
      `);
      const heading = rect(el, 'heading');
      const lineHeight = parseFloat(getComputedStyle(part(el, 'heading')).lineHeight);
      expect(heading.height).to.be.closeTo(lineHeight, 1);
      expect(rect(el, 'actions').top).to.be.at.least(heading.bottom - 1);
    });

    it('wraps overflowing actions inside the container instead of overflowing it', async () => {
      const el = await fixture<AuiPageHeader>(html`
        <aui-page-header style="width: 280px" heading="Orders">
          ${[1, 2, 3, 4].map((n) => html`<button slot="actions" style="width: 90px">A${n}</button>`)}
        </aui-page-header>
      `);
      const base = rect(el, 'base');
      const actions = rect(el, 'actions');
      expect(actions.right).to.be.at.most(base.right + 0.5);
      expect(part(el, 'base').scrollWidth).to.be.at.most(280);
      const buttons = [...el.querySelectorAll('button')].map((b) => b.getBoundingClientRect());
      expect(buttons.every((b) => b.right <= base.right + 0.5)).to.be.true;
      expect(buttons[3].top, 'last button wrapped').to.be.greaterThan(buttons[0].top);
    });

    it('keeps at least half of the title group for the heading when the suffix is long', async () => {
      const el = await fixture<AuiPageHeader>(html`
        <aui-page-header style="width: 280px" heading="Release notes">
          <span slot="prefix" style="display: block; width: 40px; height: 24px"></span>
          ${['Draft', 'Internal', 'Needs review'].map(
            (text) => html`<span slot="suffix" style="white-space: nowrap">${text}</span>`,
          )}
        </aui-page-header>
      `);
      const group = el.shadowRoot!.querySelector('.page-header__title-group')!;
      const groupWidth = group.getBoundingClientRect().width;
      expect(rect(el, 'heading').width).to.be.at.least(groupWidth / 2 - 8);
      expect(rect(el, 'suffix').right).to.be.at.most(group.getBoundingClientRect().right + 0.5);
    });

    it('leaves no blank title row when there is only a description', async () => {
      const el = await fixture<AuiPageHeader>(
        html`<aui-page-header description="Only text"></aui-page-header>`,
      );
      expect(part(el, 'title-row').hidden).to.be.true;
      expect(rect(el, 'description').top).to.equal(rect(el, 'base').top);
    });

    it('spaces the title row and description with the gap set on ::part(base)', async () => {
      const el = await fixture<AuiPageHeader>(
        html`<aui-page-header heading="A" description="B"></aui-page-header>`,
      );
      part(el, 'base').style.gap = '20px';
      expect(rect(el, 'description').top - rect(el, 'title-row').bottom).to.be.closeTo(20, 0.5);
    });

    it('puts the footer below everything at full width', async () => {
      const el = await fixture<AuiPageHeader>(html`
        <aui-page-header style="width: 400px" heading="A" description="B">
          <button slot="prefix">←</button>
          <div slot="footer">Tabs</div>
        </aui-page-header>
      `);
      const footer = rect(el, 'footer');
      expect(footer.top).to.be.at.least(rect(el, 'description').bottom);
      expect(footer.left).to.equal(rect(el, 'base').left);
      expect(footer.width).to.equal(400);
    });

    it('scales the heading and the first-line alignment with --aui-page-header-heading-size', async () => {
      const el = await fixture<AuiPageHeader>(html`
        <aui-page-header heading="Small" style="--aui-page-header-heading-size: 20px">
          <span slot="prefix"></span>
        </aui-page-header>
      `);
      const heading = getComputedStyle(part(el, 'heading'));
      expect(heading.fontSize).to.equal('20px');
      expect(parseFloat(getComputedStyle(part(el, 'prefix')).minHeight)).to.be.closeTo(
        parseFloat(heading.lineHeight),
        0.5,
      );
    });
  });
});
