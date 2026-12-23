import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/tabs/index.js';
import '../components/field/index.js';
import '../components/input/index.js';
import '../components/switch/index.js';
import type { TabsActivation } from '../components/tabs/tabs.types.js';

interface TabsStoryArgs {
  value: string;
  label: string;
  activation: TabsActivation;
}

const meta: Meta<TabsStoryArgs> = {
  title: 'Components/Tabs',
  component: 'aui-tabs',
  parameters: {
    docs: {
      description: {
        component: `
**Anchor UI — Tabs 分頁 (\`<aui-tabs>\`)**

在同一個位置切換多組內容。分頁按鈕以 \`slot="tab"\` 放入，其餘的直接子元素依序是各分頁的面板（第 n 個分頁對應第 n 個面板）：

\`\`\`html
<aui-tabs label="助理設定" value="model">
  <button slot="tab" value="basic">基本資料</button>
  <button slot="tab" value="model">模型</button>
  <div>基本資料的內容…</div>
  <div>模型的內容…</div>
</aui-tabs>
\`\`\`

元件為它們加上 WAI-ARIA Tabs 的角色、狀態與鍵盤操作：Tab 只停在選取的分頁，← → 與 Home / End 移動並切換，停用的分頁會被略過。
未選取的面板仍在頁面中（\`hidden="until-found"\`）：表單內容不會遺失，瀏覽器的「在頁面中尋找」找得到其中的文字並自動切到該分頁。

- 切換時觸發 \`aui-change\`（\`detail.value\` / \`detail.previousValue\`）。框架以屬性加事件綁定，例如 Vue：\`:value="tab" @aui-change="tab = $event.detail.value"\`。
- 面板的內距、邊框請寫在面板**裡面**的元素上；寫在面板本身的，隱藏時會被歸零。
- SSR：請在未選取的面板上先寫 \`hidden\`，JS 載入前才不會全部顯示（載入 \`styles.css\` 時，升級前預設只顯示第一個面板）。
- 分頁是切換同一頁的內容用的；頁面之間的導覽請用連結。
        `,
      },
    },
  },
  argTypes: {
    value: { control: 'text', description: '選取的分頁值' },
    label: { control: 'text', description: '分頁列的無障礙名稱（不顯示）' },
    activation: {
      control: 'inline-radio',
      options: ['auto', 'manual'],
      description: '方向鍵移動焦點時是否同時切換',
      table: { defaultValue: { summary: 'auto' } },
    },
  },
  args: { value: 'model', label: '助理設定', activation: 'auto' },
};

export default meta;
type Story = StoryObj<TabsStoryArgs>;

export const Default: Story = {
  render: (args) => html`
    <aui-tabs value=${args.value} label=${args.label} activation=${args.activation}>
      <button slot="tab" value="basic">基本資料</button>
      <button slot="tab" value="model">模型</button>
      <button slot="tab" value="kb">知識庫</button>
      <button slot="tab" value="adv" disabled>進階（未開放）</button>
      <div>助理的名稱、說明與頭像。</div>
      <div>回答時使用的模型與參數。</div>
      <div>助理可以檢索的知識庫。</div>
      <div>進階設定。</div>
    </aui-tabs>
  `,
};

/** 面板裡放表單：切換分頁不會清掉其他分頁已輸入的內容 */
export const WithForm: Story = {
  name: 'Form in panels',
  render: () => html`
    <aui-tabs label="助理設定" style="max-width: 480px;">
      <button slot="tab" value="basic">基本資料</button>
      <button slot="tab" value="behaviour">行為</button>
      <div>
        <div style="display: grid; gap: 16px;">
          <aui-field label="Name"><aui-input placeholder="助理名稱"></aui-input></aui-field>
          <aui-field label="Description">
            <aui-input multiline rows="3" placeholder="這個助理做什麼"></aui-input>
          </aui-field>
        </div>
      </div>
      <div>
        <div style="display: grid; gap: 12px; justify-items: start;">
          <aui-switch checked>回答前先檢索知識庫</aui-switch>
          <aui-switch>顯示引用來源</aui-switch>
        </div>
      </div>
    </aui-tabs>
  `,
};

/** 分頁放不下時，分頁列水平捲動，兩端以漸層提示還有分頁；選取的分頁會自動捲進可視範圍 */
export const Overflow: Story = {
  render: () => html`
    <aui-tabs label="章節" style="max-width: 320px;">
      ${['總覽', '安裝', '快速開始', '元件', '主題', '無障礙', '常見問題'].map(
        (name, index) => html`<button slot="tab" value=${String(index)}>${name}</button>`,
      )}
      ${['總覽', '安裝', '快速開始', '元件', '主題', '無障礙', '常見問題'].map(
        (name) => html`<div>${name}的內容</div>`,
      )}
    </aui-tabs>
  `,
};

/** `activation="manual"`：方向鍵只移動焦點，按 Enter / Space 才切換（面板內容需要另外載入時使用） */
export const ManualActivation: Story = {
  name: 'Manual activation',
  render: () => html`
    <aui-tabs label="報表" activation="manual">
      <button slot="tab">本週</button>
      <button slot="tab">本月</button>
      <button slot="tab">本季</button>
      <div>本週的報表</div>
      <div>本月的報表</div>
      <div>本季的報表</div>
    </aui-tabs>
  `,
};
