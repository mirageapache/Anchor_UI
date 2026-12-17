import { html } from '@open-wc/testing';
import { describeVisual } from '../../test-utils/visual.js';
import './index.js';

const column = 'flex-direction: column; align-items: stretch; gap: 28px;';
const chip =
  'display: inline-block; padding: 2px 8px; border: 1px solid currentColor; border-radius: 999px; font-size: 12px;';

describeVisual('AuiPageHeader visual regression', [
  {
    name: 'page-header-full',
    render: () => html`
      <div class="visual-frame" style="${column} width: 600px;">
        <aui-page-header
          heading="Order #1024"
          description="Placed on 16 Dec 2026 · Awaiting shipment"
        >
          <nav slot="breadcrumb" style="font-size: 14px;">Orders / #1024</nav>
          <span slot="tags" style="${chip}">Processing</span>
          <button slot="prefix" aria-label="Back">←</button>
          <span slot="suffix" style="${chip}">Urgent</span>
          <button slot="actions">Edit</button>
          <button slot="actions">Cancel order</button>
          <div slot="footer" style="display: flex; gap: 16px; font-size: 14px;">
            <span>Details</span><span>History</span><span>Invoices</span>
          </div>
        </aui-page-header>
        <aui-page-header
          heading="Account settings"
          description="Profile, security and notifications."
        ></aui-page-header>
        <aui-page-header heading="Heading only"></aui-page-header>
      </div>
    `,
  },
  {
    name: 'page-header-narrow',
    render: () => html`
      <div class="visual-frame" style="${column} width: 280px;">
        <aui-page-header
          heading="A very long project name that wraps"
          description="Prefix and suffix stay centred on the first line of the heading."
        >
          <button slot="prefix" aria-label="Back">←</button>
          <span slot="suffix" style="${chip}">Beta</span>
        </aui-page-header>
        <aui-page-header heading="With actions" style="--aui-page-header-heading-size: 1.25rem;">
          <button slot="actions">Share</button>
          <button slot="actions">Export</button>
        </aui-page-header>
      </div>
    `,
  },
]);
