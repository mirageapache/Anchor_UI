import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/progress/index.js';

interface ProgressStoryArgs {
  indeterminate: boolean;
  value: number;
  max: number;
  label: string;
}

const meta: Meta<ProgressStoryArgs> = {
  title: 'Components/Progress',
  component: 'aui-progress',
  parameters: {
    docs: {
      description: {
        component: `
**Anchor UI — Progress 進度條 (\`<aui-progress>\`)**

水平進度條，內部是原生 \`<progress>\`。\`value\` 是 0 到 \`max\`（預設 100）之間的數字；沒有 \`value\` 時是不確定狀態。

- 請以 \`label\` 說明是什麼的進度（預設名稱為「進度」）。
- 寬度填滿容器；在 flex 列等依內容決定寬度的位置是 160px，需要時自行指定寬度或 \`flex: 1\`。
- Vue 中請以 \`indeterminate\` 切換不確定狀態（\`:value\` 從數字改回 \`null\` 時 Vue 會寫入 \`0\`）。
- 百分比文字與完成後的訊息由使用端自行顯示；完成時要通知使用者請用 \`role="status"\` 的區域或 \`ToastService\`。
- 高度、顏色、軌道與圓角以 \`--aui-progress-*\` 調整。
`,
      },
    },
  },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 }, description: '目前的進度' },
    max: { control: 'number', description: '完成時的數值' },
    indeterminate: { control: 'boolean', description: '不論 value 為何都顯示為不確定狀態' },
    label: { control: 'text', description: '無障礙名稱' },
  },
  args: { value: 40, max: 100, indeterminate: false, label: '上傳檔案' },
  render: ({ value, max, indeterminate, label }) => html`
    <aui-progress
      .value=${value}
      .max=${max}
      ?indeterminate=${indeterminate}
      label=${label}
      style="max-width: 320px"
    ></aui-progress>
  `,
};

export default meta;
type Story = StoryObj<ProgressStoryArgs>;

export const Default: Story = {};

/** 沒有 `value`：還不知道進度（例如上傳前的準備） */
export const Indeterminate: Story = {
  render: () => html`<aui-progress label="準備中" style="max-width: 320px"></aui-progress>`,
};

/** 搭配文字：標題與百分比由使用端排版 */
export const WithText: Story = {
  render: () => html`
    <div style="display: grid; gap: 6px; max-width: 320px; font-size: 14px;">
      <div style="display: flex; justify-content: space-between;">
        <span>上傳 report.pdf</span>
        <span style="color: var(--color-text-secondary); font-variant-numeric: tabular-nums;">
          64%
        </span>
      </div>
      <aui-progress value="64" label="上傳 report.pdf"></aui-progress>
    </div>
  `,
};

/** 以 CSS 變數調整高度與顏色 */
export const Customized: Story = {
  render: () => html`
    <div style="display: grid; gap: 16px; max-width: 320px;">
      <aui-progress value="80" style="--aui-progress-height: 4px"></aui-progress>
      <aui-progress
        value="100"
        label="完成"
        style="--aui-progress-color: var(--color-success-solid)"
      ></aui-progress>
      <aui-progress
        value="45"
        style="--aui-progress-height: 12px; --aui-progress-radius: 4px"
      ></aui-progress>
    </div>
  `,
};
