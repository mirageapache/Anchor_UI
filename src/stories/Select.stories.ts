import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/select/index.js';
import '../components/button/index.js';
import '../components/field/index.js';

interface SelectStoryArgs {
  value: string;
  placeholder: string;
  label: string;
  disabled: boolean;
  required: boolean;
  invalid: boolean;
}

const meta: Meta<SelectStoryArgs> = {
  title: 'Components/Select',
  component: 'aui-select',
  parameters: {
    docs: {
      description: {
        component: `
**Anchor UI — Select 下拉選單 (\`<aui-select>\`)**

從多個選項中選一個。選項直接寫原生的 \`<option>\`（可用 \`<optgroup>\` 分組、\`<hr>\` 分隔），框架的清單渲染（\`v-for\`、\`@for\`、\`map\`）照常使用，之後的增減會自動同步：

\`\`\`html
<aui-select name="model" value="b" placeholder="請選擇模型">
  <option value="a">Model A</option>
  <option value="b">Model B</option>
</aui-select>
\`\`\`

> **\`label\` 不會顯示在畫面上**，它只是給螢幕閱讀器的無障礙名稱。需要看得見的標題時，請用 \`<aui-field label="…">\` 包住元件。

內部是原生 \`<select>\`：鍵盤操作、輸入字元跳到選項、行動裝置的選單與驗證訊息都是瀏覽器的行為。
Chrome / Edge 135、Safari 27 起，下拉面板套用元件庫的樣式；其餘瀏覽器（如 Firefox）顯示系統原生的下拉選單，功能相同。

為 form-associated custom element，於 host 分派 \`input\` / \`change\`（觸發時 \`value\` 已更新），可直接搭配 Vue \`v-model\`、Angular \`ngModel\`（加 \`ngDefaultControl\`）與 React 的 \`value\` + \`onInput\`。
        `,
      },
    },
  },
  argTypes: {
    value: { control: 'text', description: '預設選取的值（HTML 的 value 屬性）' },
    placeholder: { control: 'text', description: '尚未選擇時的提示文字' },
    label: { control: 'text', description: '無障礙名稱（不顯示）' },
    disabled: { control: 'boolean', table: { defaultValue: { summary: 'false' } } },
    required: { control: 'boolean', table: { defaultValue: { summary: 'false' } } },
    invalid: {
      control: 'boolean',
      description: '以錯誤狀態呈現（紅色邊框與 aria-invalid）',
      table: { defaultValue: { summary: 'false' } },
    },
  },
  args: {
    value: 'sonnet',
    placeholder: '',
    label: '模型',
    disabled: false,
    required: false,
    invalid: false,
  },
};

export default meta;
type Story = StoryObj<SelectStoryArgs>;

const models = () => html`
  <option value="fable">Claude Fable</option>
  <option value="opus">Claude Opus</option>
  <option value="sonnet">Claude Sonnet</option>
  <option value="haiku">Claude Haiku</option>
`;

export const Default: Story = {
  render: (args) => html`
    <div style="max-width: 320px; min-height: 240px;">
      <aui-select
        value=${args.value}
        placeholder=${args.placeholder}
        label=${args.label}
        ?disabled=${args.disabled}
        ?required=${args.required}
        ?invalid=${args.invalid}
        >${models()}</aui-select
      >
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div style="display: grid; gap: 12px; max-width: 320px;">
      <aui-select label="模型" value="opus">${models()}</aui-select>
      <aui-select label="模型" placeholder="請選擇模型">${models()}</aui-select>
      <aui-select label="模型" disabled>${models()}</aui-select>
      <aui-select label="模型" invalid>${models()}</aui-select>
    </div>
  `,
};

/** 以 `<optgroup>` 分組、`<hr>` 分隔，個別選項可以 `disabled` */
export const Groups: Story = {
  render: () => html`
    <div style="max-width: 320px; min-height: 320px;">
      <aui-select label="知識庫" value="faq">
        <optgroup label="公開">
          <option value="faq">常見問題</option>
          <option value="docs">產品文件</option>
        </optgroup>
        <optgroup label="內部">
          <option value="sop">作業流程</option>
          <option value="hr" disabled>人事規章（無權限）</option>
        </optgroup>
        <hr />
        <option value="all">全部知識庫</option>
      </aui-select>
    </div>
  `,
};

/** 放進 `<aui-field>`：欄位標題顯示在上方，並成為下拉選單的無障礙名稱 */
export const InField: Story = {
  name: 'Inside <aui-field>',
  render: () => html`
    <div style="max-width: 480px; min-height: 260px;">
      <aui-field label="Embedding Model" description="建立向量索引時使用的模型">
        <aui-select placeholder="請選擇模型">${models()}</aui-select>
      </aui-field>
    </div>
  `,
};

/** 表單參與：`required` 加 `placeholder` 即為「必須選一個」，未選擇時擋下送出並顯示錯誤狀態 */
export const FormParticipation: Story = {
  render: () => html`
    <form
      style="display: grid; gap: 12px; max-width: 320px; min-height: 280px; align-content: start;"
      @submit=${(event: SubmitEvent) => {
        event.preventDefault();
        const form = event.currentTarget as HTMLFormElement;
        const data = [...new FormData(form).entries()].map(
          ([key, value]) => `${key}=${String(value)}`,
        );
        form.querySelector('output')!.textContent = data.join('&') || '（沒有提交任何值）';
      }}
    >
      <aui-select name="model" label="模型" placeholder="請選擇模型（必填）" required
        >${models()}</aui-select
      >
      <div style="display: flex; gap: 8px;">
        <aui-button type="submit">提交</aui-button>
        <aui-button type="reset" variant="ghost">重設</aui-button>
      </div>
      <output style="font-family: var(--font-mono); font-size: 12px;"></output>
    </form>
  `,
};
