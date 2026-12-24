import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/checkbox/index.js';
import '../components/button/index.js';
import '../components/field/index.js';
import type { AuiCheckbox } from '../components/checkbox/checkbox.js';

interface AuiCheckboxStoryArgs {
  text: string;
  checked: boolean;
  indeterminate: boolean;
  disabled: boolean;
  required: boolean;
  invalid: boolean;
}

const meta: Meta<AuiCheckboxStoryArgs> = {
  title: 'Components/Checkbox',
  component: 'aui-checkbox',
  parameters: {
    docs: {
      description: {
        component: `
**Anchor UI — Checkbox 核取方塊 (\`<aui-checkbox>\`)**

隨表單送出的勾選項目（同意條款、多選清單）。立即生效的開／關設定請用 [Switch](?path=/docs/components-switch--docs)。
內部是原生 checkbox：Tab 聚焦、Space 切換。\`indeterminate\` 為「部分選取」，只影響外觀與播報，使用者點擊後自動清除。

文字放在預設 slot，點擊文字也會切換；不顯示文字時請設定 \`label\` 作為無障礙名稱。
為 form-associated custom element：勾選時以 \`value\`（預設 \`on\`）提交、未勾選時不提交，支援 \`required\`、\`form.reset()\` 與 \`<fieldset disabled>\`。

> **框架綁定的是 \`checked\`，不是 \`value\`**：Vue 的 \`v-model\` 與 Angular 的 \`ngModel\`（\`ngDefaultControl\`）綁的是 \`value\`，不適用。
> 請以屬性加事件綁定——Vue：\`:checked="flag" @change="flag = $event.target.checked"\`；Angular：\`[checked]="flag" (change)="flag = $event.target.checked"\`；
> React 19：\`checked={flag} onChange={(e) => setFlag(e.currentTarget.checked)}\`。
        `,
      },
    },
  },
  argTypes: {
    text: { control: 'text', description: '預設 slot 的文字' },
    checked: {
      control: 'boolean',
      description: '預設是否勾選（HTML 的 checked 屬性）',
      table: { defaultValue: { summary: 'false' } },
    },
    indeterminate: {
      control: 'boolean',
      description: '部分選取（顯示橫線，不影響 checked）',
      table: { defaultValue: { summary: 'false' } },
    },
    disabled: { control: 'boolean', table: { defaultValue: { summary: 'false' } } },
    required: { control: 'boolean', table: { defaultValue: { summary: 'false' } } },
    invalid: {
      control: 'boolean',
      description: '以錯誤狀態呈現（紅色邊框與 aria-invalid）',
      table: { defaultValue: { summary: 'false' } },
    },
  },
  args: {
    text: '啟用自動同步',
    checked: false,
    indeterminate: false,
    disabled: false,
    required: false,
    invalid: false,
  },
};

export default meta;
type Story = StoryObj<AuiCheckboxStoryArgs>;

export const Default: Story = {
  render: (args) => html`
    <aui-checkbox
      ?checked=${args.checked}
      ?indeterminate=${args.indeterminate}
      ?disabled=${args.disabled}
      ?required=${args.required}
      ?invalid=${args.invalid}
      >${args.text}</aui-checkbox
    >
  `,
};

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;">
      <aui-checkbox>未勾選</aui-checkbox>
      <aui-checkbox checked>勾選</aui-checkbox>
      <aui-checkbox indeterminate>部分選取</aui-checkbox>
      <aui-checkbox disabled>停用（未勾選）</aui-checkbox>
      <aui-checkbox checked disabled>停用（勾選）</aui-checkbox>
      <aui-checkbox invalid>錯誤狀態</aui-checkbox>
      <aui-checkbox label="沒有可見文字，以 label 命名"></aui-checkbox>
      <aui-checkbox style="max-width: 260px;">
        文字較長時會換行，指示圖形對齊第一行，整段文字都可以點擊。
      </aui-checkbox>
    </div>
  `,
};

/** 全選方塊：依子項目的勾選數量呈現未選、部分選取或全選 */
export const SelectAll: Story = {
  render: () => {
    const sync = (event: Event) => {
      const root = (event.currentTarget as HTMLElement).closest('[data-group]')!;
      const all = root.querySelector<AuiCheckbox>('[data-all]')!;
      const items = [...root.querySelectorAll<AuiCheckbox>('[data-item]')];
      if (event.target === all) {
        for (const item of items) item.checked = all.checked;
        return;
      }
      const count = items.filter((item) => item.checked).length;
      all.checked = count === items.length;
      all.indeterminate = count > 0 && count < items.length;
    };
    return html`
      <div
        data-group
        style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start;"
        @change=${sync}
      >
        <aui-checkbox data-all indeterminate>全選</aui-checkbox>
        <div style="display: flex; flex-direction: column; gap: 8px; padding-left: 26px;">
          <aui-checkbox data-item checked>文件</aui-checkbox>
          <aui-checkbox data-item>圖片</aui-checkbox>
          <aui-checkbox data-item>程式碼</aui-checkbox>
        </div>
      </div>
    `;
  },
};

/** 放進 `<aui-field>`：欄位標題顯示在上方，並成為沒有文字的控制項的無障礙名稱 */
export const InField: Story = {
  name: 'Inside <aui-field>',
  render: () => html`
    <div style="max-width: 480px;">
      <aui-field label="Auto Retrieval" description="每次提問時自動檢索知識庫">
        <aui-checkbox checked></aui-checkbox>
      </aui-field>
    </div>
  `,
};

/** 表單參與：勾選時提交 `value`，`required` 未通過時擋下送出並顯示錯誤狀態 */
export const FormParticipation: Story = {
  render: () => html`
    <form
      style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;"
      @submit=${(event: SubmitEvent) => {
        event.preventDefault();
        const form = event.currentTarget as HTMLFormElement;
        const data = [...new FormData(form).entries()].map(
          ([key, value]) => `${key}=${String(value)}`,
        );
        form.querySelector('output')!.textContent = data.join('&') || '（沒有提交任何值）';
      }}
    >
      <aui-checkbox name="sync" value="yes" checked>自動同步</aui-checkbox>
      <aui-checkbox name="terms" required>我已閱讀並同意條款（必填）</aui-checkbox>
      <div style="display: flex; gap: 8px;">
        <aui-button type="submit">提交</aui-button>
        <aui-button type="reset" variant="ghost">重設</aui-button>
      </div>
      <output style="font-family: var(--font-mono); font-size: 12px;"></output>
    </form>
  `,
};
