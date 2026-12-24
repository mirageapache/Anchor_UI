import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,m as n}from"./iframe-DadvVdGs.js";import{t as r}from"./button-D2Ixa-ZR.js";import{t as i}from"./input-ERDMEHCM.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{t(),i(),r(),a={title:`Components/Input`,component:`aui-input`,parameters:{docs:{description:{component:'\n**Anchor UI — Input 等寬輸入框 (`<aui-input>`)**\n\n> **`label` 不會顯示在畫面上**，它只是給螢幕閱讀器的無障礙名稱。需要看得見的標題時，請用 `<aui-field label="…">` 包住輸入框\n> （標題會自動成為輸入框的無障礙名稱，不必再寫 `label`），見 [Field](?path=/docs/components-field--docs)。\n\n以 JetBrains Mono 呈現的單行／多行文字輸入框，具備 Focus 雙層光環（品牌色邊框 + 3px 淡色光暈）與錯誤狀態。\n為 form-associated custom element：可參與原生 `<form>` 提交、`required` 驗證、`form.reset()` 與 `<fieldset disabled>`，\n並於 host 分派 `input` / `change` 事件（觸發時 `value` 已更新），可直接搭配 Vue `v-model` 與 Angular `ngModel`。\n\n`type="number"` 為數值輸入（`min` / `max` / `step`）：`value` 仍是字串，數值以 `valueAsNumber` 讀寫；未設定 `step` 時只接受整數。\n名稱、說明等一般文字欄位可用 `--aui-input-font-family: var(--font-ui)` 改為一般字型（設在 `:root` 即整站套用）。\n        '}}},argTypes:{value:{control:`text`,description:`預設值（HTML 的 value 屬性）`},placeholder:{control:`text`,description:`佔位提示文字`},label:{control:`text`,description:`無障礙名稱（不顯示）`},description:{control:`text`,description:`無障礙描述（不顯示）`},type:{control:`select`,options:[`text`,`email`,`url`,`search`,`tel`,`password`,`number`],description:`單行輸入的原生類型`,table:{defaultValue:{summary:`text`}}},multiline:{control:`boolean`,description:`是否為多行輸入（textarea）`,table:{defaultValue:{summary:`false`}}},rows:{control:{type:`number`,min:1,max:20},description:`多行輸入的預設可見行數`,table:{defaultValue:{summary:`3`}}},disabled:{control:`boolean`,table:{defaultValue:{summary:`false`}}},readOnly:{control:`boolean`,table:{defaultValue:{summary:`false`}}},required:{control:`boolean`,table:{defaultValue:{summary:`false`}}},invalid:{control:`boolean`,description:`以錯誤狀態呈現（紅色邊框與 aria-invalid）`,table:{defaultValue:{summary:`false`}}}},args:{value:``,placeholder:`輸入或貼上文字…`,label:`輸入內容`,description:``,type:`text`,multiline:!1,rows:3,disabled:!1,readOnly:!1,required:!1,invalid:!1}},o={render:e=>n`
    <div style="max-width: 420px;">
      <aui-input
        value=${e.value}
        placeholder=${e.placeholder}
        label=${e.label}
        description=${e.description}
        .type=${e.type}
        ?multiline=${e.multiline}
        rows=${e.rows}
        ?disabled=${e.disabled}
        ?readonly=${e.readOnly}
        ?required=${e.required}
        ?invalid=${e.invalid}
      ></aui-input>
    </div>
  `},s={render:()=>n`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 420px;">
      <aui-input label="空值" placeholder="Placeholder 佔位提示"></aui-input>
      <aui-input label="已填寫" value="sk-live-4f9a2c7e"></aui-input>
      <aui-input label="錯誤" value="not-an-email" invalid></aui-input>
      <aui-input label="唯讀" value="唯讀內容可選取與複製" readonly></aui-input>
      <aui-input label="停用" value="停用中" disabled></aui-input>
    </div>
  `},c={render:()=>n`
    <div style="max-width: 420px;">
      <aui-input
        label="JSON"
        multiline
        rows="6"
        value=${`{
  "name": "anchor-ui",
  "version": "0.1.0-alpha"
}`}
      ></aui-input>
    </div>
  `},l={name:`Number`,render:()=>n`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 420px;">
      <aui-input
        label="最大步數（整數 1–50）"
        type="number"
        min="1"
        max="50"
        value="25"
      ></aui-input>
      <aui-input
        label="溫度（0–2，間距 0.1）"
        type="number"
        min="0"
        max="2"
        step="0.1"
        value="0.7"
      ></aui-input>
      <aui-input label="任意小數" type="number" step="any" placeholder='step="any"'></aui-input>
    </div>
  `},u={name:`UI Font`,render:()=>n`
    <div
      style="display: flex; flex-direction: column; gap: 12px; max-width: 420px; --aui-input-font-family: var(--font-ui);"
    >
      <aui-input label="名稱" value="知識庫同步設定"></aui-input>
      <aui-input label="說明" multiline value="每天凌晨同步一次，失敗時通知管理員。"></aui-input>
    </div>
  `},d={name:`Form participation`,render:()=>n`
      <form
        style="display: flex; flex-direction: column; gap: 12px; max-width: 420px;"
        @submit=${e=>{e.preventDefault();let t=e.target,n=t.querySelector(`output`);n.textContent=JSON.stringify(Object.fromEntries(new FormData(t)),null,2)}}
      >
        <aui-input
          name="email"
          type="email"
          label="Email"
          placeholder="必填：name@example.com"
          required
        ></aui-input>
        <aui-input name="note" label="備註" value="預設值，reset 後還原" multiline></aui-input>
        <div style="display: flex; gap: 8px;">
          <aui-button type="submit">提交</aui-button>
          <aui-button type="reset" variant="ghost">重設</aui-button>
        </div>
        <output style="font-family: var(--font-mono); font-size: 12px; white-space: pre;"></output>
      </form>
    `},f=[`Default`,`States`,`Multiline`,`NumberInput`,`UiFont`,`FormParticipation`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <div style="max-width: 420px;">
      <aui-input
        value=\${args.value}
        placeholder=\${args.placeholder}
        label=\${args.label}
        description=\${args.description}
        .type=\${args.type}
        ?multiline=\${args.multiline}
        rows=\${args.rows}
        ?disabled=\${args.disabled}
        ?readonly=\${args.readOnly}
        ?required=\${args.required}
        ?invalid=\${args.invalid}
      ></aui-input>
    </div>
  \`
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 420px;">
      <aui-input label="空值" placeholder="Placeholder 佔位提示"></aui-input>
      <aui-input label="已填寫" value="sk-live-4f9a2c7e"></aui-input>
      <aui-input label="錯誤" value="not-an-email" invalid></aui-input>
      <aui-input label="唯讀" value="唯讀內容可選取與複製" readonly></aui-input>
      <aui-input label="停用" value="停用中" disabled></aui-input>
    </div>
  \`
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="max-width: 420px;">
      <aui-input
        label="JSON"
        multiline
        rows="6"
        value=\${'{\\n  "name": "anchor-ui",\\n  "version": "0.1.0-alpha"\\n}'}
      ></aui-input>
    </div>
  \`
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Number',
  render: () => html\`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 420px;">
      <aui-input
        label="最大步數（整數 1–50）"
        type="number"
        min="1"
        max="50"
        value="25"
      ></aui-input>
      <aui-input
        label="溫度（0–2，間距 0.1）"
        type="number"
        min="0"
        max="2"
        step="0.1"
        value="0.7"
      ></aui-input>
      <aui-input label="任意小數" type="number" step="any" placeholder='step="any"'></aui-input>
    </div>
  \`
}`,...l.parameters?.docs?.source},description:{story:"數值輸入：範圍與間距由瀏覽器驗證，`value` 仍是字串",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'UI Font',
  render: () => html\`
    <div
      style="display: flex; flex-direction: column; gap: 12px; max-width: 420px; --aui-input-font-family: var(--font-ui);"
    >
      <aui-input label="名稱" value="知識庫同步設定"></aui-input>
      <aui-input label="說明" multiline value="每天凌晨同步一次，失敗時通知管理員。"></aui-input>
    </div>
  \`
}`,...u.parameters?.docs?.source},description:{story:"一般文字欄位：以 `--aui-input-font-family` 改用 UI 字型",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Form participation',
  render: () => {
    const showData = (event: Event) => {
      event.preventDefault();
      const form = event.target as HTMLFormElement;
      const output = form.querySelector('output')!;
      output.textContent = JSON.stringify(Object.fromEntries(new FormData(form)), null, 2);
    };
    return html\`
      <form
        style="display: flex; flex-direction: column; gap: 12px; max-width: 420px;"
        @submit=\${showData}
      >
        <aui-input
          name="email"
          type="email"
          label="Email"
          placeholder="必填：name@example.com"
          required
        ></aui-input>
        <aui-input name="note" label="備註" value="預設值，reset 後還原" multiline></aui-input>
        <div style="display: flex; gap: 8px;">
          <aui-button type="submit">提交</aui-button>
          <aui-button type="reset" variant="ghost">重設</aui-button>
        </div>
        <output style="font-family: var(--font-mono); font-size: 12px; white-space: pre;"></output>
      </form>
    \`;
  }
}`,...d.parameters?.docs?.source}}}})))()}p();export{o as Default,d as FormParticipation,c as Multiline,l as NumberInput,s as States,u as UiFont,f as __namedExportsOrder,a as default};