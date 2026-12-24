import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,m as n}from"./iframe-DadvVdGs.js";import{t as r}from"./button-D2Ixa-ZR.js";import{t as i}from"./field-Br2T-HiM.js";import{t as a}from"./switch-DUrTyCJb.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{t(),a(),r(),i(),o={title:`Components/Switch`,component:`aui-switch`,parameters:{docs:{description:{component:'\n**Anchor UI — Switch 開關 (`<aui-switch>`)**\n\n立即生效的開／關設定（如「自動同步」「深色模式」）。需要按下送出才生效的選項請用 [Checkbox](?path=/docs/components-checkbox--docs)。\n內部是 `role="switch"` 的原生 checkbox：Tab 聚焦、Space 切換。\n\n文字放在預設 slot，點擊文字也會切換；不顯示文字時請設定 `label` 作為無障礙名稱。\n為 form-associated custom element：開啟時以 `value`（預設 `on`）提交、關閉時不提交，支援 `required`、`form.reset()` 與 `<fieldset disabled>`。\n\n> **框架綁定的是 `checked`，不是 `value`**：Vue 的 `v-model` 與 Angular 的 `ngModel`（`ngDefaultControl`）綁的是 `value`，不適用。\n> 請以屬性加事件綁定——Vue：`:checked="flag" @change="flag = $event.target.checked"`；Angular：`[checked]="flag" (change)="flag = $event.target.checked"`；\n> React 19：`checked={flag} onChange={(e) => setFlag(e.currentTarget.checked)}`。\n        '}}},argTypes:{text:{control:`text`,description:`預設 slot 的文字`},checked:{control:`boolean`,description:`預設是否開啟（HTML 的 checked 屬性）`,table:{defaultValue:{summary:`false`}}},disabled:{control:`boolean`,table:{defaultValue:{summary:`false`}}},required:{control:`boolean`,table:{defaultValue:{summary:`false`}}},invalid:{control:`boolean`,description:`以錯誤狀態呈現（紅色邊框與 aria-invalid）`,table:{defaultValue:{summary:`false`}}}},args:{text:`啟用自動同步`,checked:!1,disabled:!1,required:!1,invalid:!1}},s={render:e=>n`
    <aui-switch
      ?checked=${e.checked}
      ?disabled=${e.disabled}
      ?required=${e.required}
      ?invalid=${e.invalid}
      >${e.text}</aui-switch
    >
  `},c={render:()=>n`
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
  `},l={name:`Inside <aui-field>`,render:()=>n`
    <div style="max-width: 480px;">
      <aui-field label="Auto Retrieval" description="每次提問時自動檢索知識庫">
        <aui-switch checked></aui-switch>
      </aui-field>
    </div>
  `},u={render:()=>n`
    <form
      style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;"
      @submit=${e=>{e.preventDefault();let t=e.currentTarget,n=[...new FormData(t).entries()].map(([e,t])=>`${e}=${String(t)}`);t.querySelector(`output`).textContent=n.join(`&`)||`（沒有提交任何值）`}}
    >
      <aui-switch name="sync" value="yes" checked>自動同步</aui-switch>
      <aui-switch name="terms" required>我已閱讀並同意條款（必填）</aui-switch>
      <div style="display: flex; gap: 8px;">
        <aui-button type="submit">提交</aui-button>
        <aui-button type="reset" variant="ghost">重設</aui-button>
      </div>
      <output style="font-family: var(--font-mono); font-size: 12px;"></output>
    </form>
  `},d=[`Default`,`States`,`InField`,`FormParticipation`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <aui-switch
      ?checked=\${args.checked}
      ?disabled=\${args.disabled}
      ?required=\${args.required}
      ?invalid=\${args.invalid}
      >\${args.text}</aui-switch
    >
  \`
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => html\`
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
  \`
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Inside <aui-field>',
  render: () => html\`
    <div style="max-width: 480px;">
      <aui-field label="Auto Retrieval" description="每次提問時自動檢索知識庫">
        <aui-switch checked></aui-switch>
      </aui-field>
    </div>
  \`
}`,...l.parameters?.docs?.source},description:{story:"放進 `<aui-field>`：欄位標題顯示在上方，並成為沒有文字的控制項的無障礙名稱",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form
      style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;"
      @submit=\${(event: SubmitEvent) => {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const data = [...new FormData(form).entries()].map(([key, value]) => \`\${key}=\${String(value)}\`);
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
  \`
}`,...u.parameters?.docs?.source},description:{story:"表單參與：開啟時提交 `value`，`required` 未通過時擋下送出並顯示錯誤狀態",...u.parameters?.docs?.description}}}})))()}f();export{s as Default,u as FormParticipation,l as InField,c as States,d as __namedExportsOrder,o as default};