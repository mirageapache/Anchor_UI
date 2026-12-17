import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { html } from 'lit';
import '../components/breadcrumb/index.js';
import '../components/button/index.js';
import '../components/favorite-btn/index.js';
import '../components/icon-button/index.js';
import '../components/page-header/index.js';
import '../components/tag/index.js';
import type { AuiPageHeader } from '../components/page-header/page-header.js';
import type { PageHeaderHeadingLevel } from '../components/page-header/page-header.types.js';

interface PageHeaderStoryArgs {
  heading: string;
  description: string;
  headingLevel: PageHeaderHeadingLevel;
}

const backIcon = html`<svg
  viewBox="0 0 24 24"
  width="18"
  height="18"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M19 12H5M12 19l-7-7 7-7" />
</svg>`;

const tabs = html`<nav
  slot="footer"
  aria-label="訂單分頁"
  style="display: flex; gap: 20px; font-size: var(--text-sm); border-bottom: 1px solid var(--color-border);"
>
  <a
    href="#detail"
    aria-current="page"
    style="padding-bottom: 8px; border-bottom: 2px solid var(--color-brand);"
    >明細</a
  >
  <a href="#history" style="padding-bottom: 8px;">處理紀錄</a>
  <a href="#invoice" style="padding-bottom: 8px;">發票</a>
</nav>`;

const meta: Meta<PageHeaderStoryArgs> = {
  title: 'Components/Page Header',
  component: 'aui-page-header',
  parameters: {
    docs: {
      description: {
        component: `
**Anchor UI — Page Header 頁面標題區 (\`<aui-page-header>\`)**

頁面頂部的標題區：主標題（預設為 \`<h1>\`）與簡述，四周的附加內容一律以 slot 放入，元件只負責版面與字級節奏，不依賴其他元件。

- \`breadcrumb\`、\`tags\`：最上方的階層導覽與標籤。
- \`prefix\`：標題左側（返回鈕、圖示、頭像），與標題第一行垂直置中；簡述與標題左緣對齊。
- \`suffix\`：緊接在標題文字之後（收藏鈕、狀態徽章）。
- \`actions\`：標題列右側的操作，空間不足時換到下一行。
- \`footer\`：最下方（分頁、更新時間等）。
- 沒有內容的 slot 不佔空間；一個頁面應只有一個 \`<h1>\`，其他位置以 \`heading-level\` 調整層級。
- 主標題字級可用 \`--aui-page-header-heading-size\` 調整，prefix / suffix / 操作會跟著對齊。

取代已棄用的 \`<aui-header>\`：\`hot\` 改為在 \`tags\` slot 放入 \`<aui-tag variant="warning">HOT</aui-tag>\`，
\`favoritable\` 改為在 \`suffix\` slot 放入 \`<aui-favorite-btn>\`（見「從 Header 遷移」）。
`,
      },
    },
  },
  argTypes: {
    heading: { control: 'text', description: '主標題（或使用 heading slot）' },
    description: { control: 'text', description: '簡述文字（或使用預設 slot）' },
    headingLevel: {
      control: 'inline-radio',
      options: [1, 2, 3, 4, 5, 6],
      description: '主標題的標題層級',
      table: { defaultValue: { summary: '1' } },
    },
  },
  args: {
    heading: '專案總覽',
    description: '檢視所有專案的進度、成員與近期活動。',
    headingLevel: 1,
  },
};

export default meta;
type Story = StoryObj<PageHeaderStoryArgs>;

export const Default: Story = {
  render: (args) => html`
    <aui-page-header
      heading=${args.heading}
      description=${args.description}
      heading-level=${args.headingLevel}
    ></aui-page-header>
  `,
};

/** 所有 slot：詳細頁常見的返回鈕、狀態、操作與分頁 */
export const AllSlots: Story = {
  render: () => html`
    <aui-page-header heading="訂單 #1024" description="2026-12-16 建立，等待出貨。">
      <aui-breadcrumb
        slot="breadcrumb"
        .items=${[{ label: '首頁', href: '#' }, { label: '訂單', href: '#orders' }, { label: '#1024' }]}
      ></aui-breadcrumb>
      <aui-tag slot="tags" variant="info">處理中</aui-tag>
      <aui-icon-button slot="prefix" label="返回訂單列表" tooltip="返回"
        >${backIcon}</aui-icon-button
      >
      <aui-tag slot="suffix" variant="danger">急件</aui-tag>
      <aui-button slot="actions" variant="ghost">取消訂單</aui-button>
      <aui-button slot="actions" variant="primary">編輯</aui-button>
      ${tabs}
    </aui-page-header>
  `,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<AuiPageHeader>('aui-page-header')!;
    await el.updateComplete;
    for (const name of ['breadcrumb', 'tags', 'prefix', 'suffix', 'actions', 'footer']) {
      const container = el.shadowRoot!.querySelector<HTMLElement>(`[part="${name}"]`)!;
      await expect(container.hidden).toBe(false);
    }
  },
};

/** 設定頁：放在頁面內的第二層標題，以 CSS 變數縮小字級 */
export const SettingsSection: Story = {
  render: () => html`
    <aui-page-header
      heading="通知設定"
      heading-level="2"
      description="選擇要以電子郵件或推播接收的通知。"
      style="--aui-page-header-heading-size: var(--text-xl);"
    >
      <aui-button slot="actions" variant="primary">儲存</aui-button>
    </aui-page-header>
  `,
};

/** 個人頁：prefix 放頭像，suffix 放狀態 */
export const Profile: Story = {
  render: () => html`
    <aui-page-header heading="王小明" description="前端工程師 · 台北">
      <span
        slot="prefix"
        aria-hidden="true"
        style="display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%;
          background: var(--color-brand); color: var(--color-text-inverse); font-weight: 700;"
        >王</span
      >
      <aui-tag slot="suffix" variant="success">線上</aui-tag>
      <aui-button slot="actions">傳送訊息</aui-button>
    </aui-page-header>
  `,
};

/** 從已棄用的 `<aui-header>` 遷移：HOT 與收藏鈕改由使用端放入 slot */
export const MigratingFromHeader: Story = {
  name: '從 Header 遷移',
  render: () => html`
    <div style="display: grid; gap: 32px;">
      <!-- 舊寫法：<aui-header heading="JSON Formatter" hot favoritable></aui-header> -->
      <aui-page-header heading="JSON Formatter" description="格式化、驗證並壓縮 JSON 文件。">
        <aui-tag slot="tags" variant="brand">json</aui-tag>
        <aui-tag slot="tags" variant="warning">HOT</aui-tag>
        <aui-favorite-btn slot="suffix" size="lg" label="我的最愛"></aui-favorite-btn>
      </aui-page-header>
    </div>
  `,
};
