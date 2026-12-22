import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/switch/index.js';
import '../components/button/index.js';
import '../components/field/index.js';

interface AuiSwitchStoryArgs {
  text: string;
  checked: boolean;
  disabled: boolean;
  required: boolean;
  invalid: boolean;
}

const meta: Meta<AuiSwitchStoryArgs> = {
  title: 'Components/Switch',
  component: 'aui-switch',
  parameters: {
    docs: {
      description: {
        component: `
**Anchor UI — Switch 開關 (\`<aui-switch>\`)**

立即生效的開／關設定（如「自動同步」「深色模式」）。需要按下送出才生效的選項請用 [Checkbox](?path=/docs/components-checkbox--docs)。
內部是 \`role="switch"\` 的原生 checkbox：Tab 聚焦、Space 切換。

文字放在預設 slot，點擊文字也會切換；不顯示文字時請設定 \`label\` 作為無障礙名稱。
為 form-associated custom element：開啟時以 \`value\`（預設 \`on\`）提交、關閉時不提交，支援 \`required\`、\`form.reset()\` 與 \`<fieldset disabled>\`。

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
      description: '預設是否開啟（HTML 的 checked 屬性）',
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
    disabled: false,
    required: false,
    invalid: false,
  },
};

export default meta;
type Story = StoryObj<AuiSwitchStoryArgs>;

export const Default: Story = {
  render: (args) => html`
    <aui-switch
      ?checked=${args.checked}
      ?disabled=${args.disabled}
      ?required=${args.required}
      ?invalid=${args.invalid}
      >${args.text}</aui-switch
    >
  `,
};

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;">
      <aui-switch>關閉</aui-switch>
      <aui-switch checked>開啟</aui-switch>
      <aui-switch disabled>停用（關閉）</aui-switch>
      <aui-switch checked disabled>停用（開啟）</aui-switch>
      <aui-switch invalid>錯誤狀態</aui-switch>
      <aui-switch label="沒有可見文字，以 label 命名"></aui-switch>
      <aui-switch style="max-width: 260px;">
        文字較長時會換行，指示圖形對齊第一行，整段文字都可以點擊。
      </aui-switch>
    </div>
  `,
};

/** 放進 `<aui-field>`：欄位標題顯示在上方，並成為沒有文字的控制項的無障礙名稱 */
export const InField: Story = {
  name: 'Inside <aui-field>',
  render: () => html`
    <div style="max-width: 480px;">
      <aui-field label="Auto Retrieval" description="每次提問時自動檢索知識庫">
        <aui-switch checked></aui-switch>
      </aui-field>
    </div>
  `,
};

/** 表單參與：開啟時提交 `value`，`required` 未通過時擋下送出並顯示錯誤狀態 */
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
      <aui-switch name="sync" value="yes" checked>自動同步</aui-switch>
      <aui-switch name="terms" required>我已閱讀並同意條款（必填）</aui-switch>
      <div style="display: flex; gap: 8px;">
        <aui-button type="submit">提交</aui-button>
        <aui-button type="reset" variant="ghost">重設</aui-button>
      </div>
      <output style="font-family: var(--font-mono); font-size: 12px;"></output>
    </form>
  `,
};
