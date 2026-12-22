import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/spinner/index.js';
import type { SpinnerSize } from '../components/spinner/spinner.types.js';

interface SpinnerStoryArgs {
  size: SpinnerSize;
  label: string;
}

const meta: Meta<SpinnerStoryArgs> = {
  title: 'Components/Spinner',
  component: 'aui-spinner',
  parameters: {
    docs: {
      description: {
        component: `
**Anchor UI — Spinner 載入指示 (\`<aui-spinner>\`)**

不知道要等多久時的載入指示，圖形與 \`<aui-button loading>\` 相同。知道進度時請改用 \`<aui-progress>\`。

- 對輔助科技是沒有數值的進度指示，名稱預設為「載入中」，可用 \`label\` 說明正在等什麼。
- 旁邊已有文字說明時設為 \`label=""\`，圖形只是裝飾，不會被重複讀出。
- 顏色跟著文字色；大小用 \`size\` 或 \`--aui-spinner-size\`。
`,
      },
    },
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: '尺寸規格（16px / 24px / 40px）',
      table: { defaultValue: { summary: 'md' } },
    },
    label: { control: 'text', description: '無障礙名稱；空字串時為裝飾' },
  },
  args: { size: 'md', label: '載入中' },
  render: ({ size, label }) => html`<aui-spinner size=${size} label=${label}></aui-spinner>`,
};

export default meta;
type Story = StoryObj<SpinnerStoryArgs>;

export const Default: Story = {};

/** 三種尺寸 */
export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      <aui-spinner size="sm"></aui-spinner>
      <aui-spinner></aui-spinner>
      <aui-spinner size="lg"></aui-spinner>
    </div>
  `,
};

/** 搭配文字：文字已經說明狀態，圖形設為裝飾（`label=""`），整段放在 `role="status"` 的區域裡 */
export const WithText: Story = {
  render: () => html`
    <p
      role="status"
      style="display: flex; align-items: center; gap: 8px; margin: 0; font-size: 14px; color: var(--color-text-secondary);"
    >
      <aui-spinner size="sm" label=""></aui-spinner> 載入訂單中…
    </p>
  `,
};

/** 顏色跟著文字色，也可用 `--aui-spinner-color` 指定 */
export const Colors: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      <aui-spinner style="color: var(--color-brand-500)"></aui-spinner>
      <aui-spinner style="--aui-spinner-color: var(--color-success)"></aui-spinner>
      <aui-spinner style="--aui-spinner-size: 32px"></aui-spinner>
    </div>
  `,
};
