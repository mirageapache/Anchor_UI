import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,m as n}from"./iframe-zuWZEy7E.js";import{t as r}from"./button-BEyjYote.js";import{t as i}from"./field-yuxfrJVb.js";import{t as a}from"./segmented-BFMaXNYA.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{t(),a(),i(),r(),o=[{value:`encode`,label:`編碼`},{value:`decode`,label:`解碼`}],s={title:`Components/Segmented Control`,component:`aui-segmented`,parameters:{docs:{description:{component:'\n**Anchor UI — Segmented Control 分段控制器 (`<aui-segmented>`)**\n\n> **`label` 不會顯示在畫面上**，它只是給螢幕閱讀器的無障礙名稱。需要看得見的標題時，請用 `<aui-field label="…">` 包住元件。\n\n膠囊軌道單選切換器，選中項以品牌色實心高亮並平滑過渡，常用於編碼／解碼、格式或檢視模式切換。\n採 WAI-ARIA radiogroup 模式：Tab 只停留在選中項，方向鍵、Home、End 巡覽並自動選取，停用的選項會被略過。\n選項可用 `options` 屬性（資料）給，也可以直接寫原生的 `<option>` 子元素（見「Declarative options」）。\n為 form-associated custom element，於 host 分派 `input` / `change`（觸發時 `value` 已更新），可直接搭配 Vue `v-model` 與 Angular `ngModel`。\n        '}}},argTypes:{options:{control:`object`,description:`選項清單：{ value, label, disabled? }[]`},value:{control:`text`,description:`預設選取的值（HTML 的 value 屬性）`},label:{control:`text`,description:`無障礙名稱（不顯示）`},disabled:{control:`boolean`,table:{defaultValue:{summary:`false`}}},required:{control:`boolean`,table:{defaultValue:{summary:`false`}}}},args:{options:[...o,{value:`auto`,label:`自動偵測`}],value:`encode`,label:`轉換模式`,disabled:!1,required:!1}},c={render:e=>n`
    <aui-segmented
      .options=${e.options}
      value=${e.value}
      label=${e.label}
      ?disabled=${e.disabled}
      ?required=${e.required}
    ></aui-segmented>
  `},l={name:`Declarative options`,render:()=>n`
    <aui-segmented label="轉換模式" value="decode">
      <option value="encode">編碼</option>
      <option value="decode">解碼</option>
      <option value="auto" disabled>自動偵測</option>
    </aui-segmented>
  `},u={render:()=>n`
    <div style="display: flex; flex-direction: column; gap: 16px; align-items: flex-start;">
      <aui-segmented label="已選取" .options=${o} value="encode"></aui-segmented>
      <aui-segmented label="未選取" .options=${o}></aui-segmented>
      <aui-segmented
        label="含停用選項"
        .options=${[{value:`json`,label:`JSON`},{value:`yaml`,label:`YAML`},{value:`xml`,label:`XML`,disabled:!0}]}
        value="json"
      ></aui-segmented>
      <aui-segmented label="整組停用" .options=${o} value="decode" disabled></aui-segmented>
    </div>
  `},d={name:`Inside <aui-field>`,render:()=>n`
    <div style="max-width: 480px;">
      <aui-field label="Mode" description="點擊標題會聚焦選中項">
        <aui-segmented .options=${o} value="encode"></aui-segmented>
      </aui-field>
    </div>
  `},f={name:`Form participation`,render:()=>n`
      <form
        style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;"
        @submit=${e=>{e.preventDefault();let t=e.target;t.querySelector(`output`).textContent=JSON.stringify(Object.fromEntries(new FormData(t)))}}
      >
        <aui-segmented
          name="mode"
          label="轉換模式（必填）"
          .options=${o}
          required
        ></aui-segmented>
        <aui-segmented
          name="format"
          label="輸出格式"
          .options=${[{value:`text`,label:`Text`},{value:`hex`,label:`Hex`}]}
          value="text"
        ></aui-segmented>
        <div style="display: flex; gap: 8px;">
          <aui-button type="submit">提交</aui-button>
          <aui-button type="reset" variant="ghost">重設</aui-button>
        </div>
        <output style="font-family: var(--font-mono); font-size: 12px;"></output>
      </form>
    `},p=[`Default`,`DeclarativeOptions`,`States`,`InField`,`FormParticipation`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <aui-segmented
      .options=\${args.options}
      value=\${args.value}
      label=\${args.label}
      ?disabled=\${args.disabled}
      ?required=\${args.required}
    ></aui-segmented>
  \`
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Declarative options',
  render: () => html\`
    <aui-segmented label="轉換模式" value="decode">
      <option value="encode">編碼</option>
      <option value="decode">解碼</option>
      <option value="auto" disabled>自動偵測</option>
    </aui-segmented>
  \`
}`,...l.parameters?.docs?.source},description:{story:"宣告式選項：直接寫原生的 `<option>`，不必準備 `options` 陣列（與 `<aui-select>` 相同的寫法）",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; flex-direction: column; gap: 16px; align-items: flex-start;">
      <aui-segmented label="已選取" .options=\${MODES} value="encode"></aui-segmented>
      <aui-segmented label="未選取" .options=\${MODES}></aui-segmented>
      <aui-segmented
        label="含停用選項"
        .options=\${[{
    value: 'json',
    label: 'JSON'
  }, {
    value: 'yaml',
    label: 'YAML'
  }, {
    value: 'xml',
    label: 'XML',
    disabled: true
  }]}
        value="json"
      ></aui-segmented>
      <aui-segmented label="整組停用" .options=\${MODES} value="decode" disabled></aui-segmented>
    </div>
  \`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Inside <aui-field>',
  render: () => html\`
    <div style="max-width: 480px;">
      <aui-field label="Mode" description="點擊標題會聚焦選中項">
        <aui-segmented .options=\${MODES} value="encode"></aui-segmented>
      </aui-field>
    </div>
  \`
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Form participation',
  render: () => {
    const showData = (event: Event) => {
      event.preventDefault();
      const form = event.target as HTMLFormElement;
      form.querySelector('output')!.textContent = JSON.stringify(Object.fromEntries(new FormData(form)));
    };
    return html\`
      <form
        style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;"
        @submit=\${showData}
      >
        <aui-segmented
          name="mode"
          label="轉換模式（必填）"
          .options=\${MODES}
          required
        ></aui-segmented>
        <aui-segmented
          name="format"
          label="輸出格式"
          .options=\${[{
      value: 'text',
      label: 'Text'
    }, {
      value: 'hex',
      label: 'Hex'
    }]}
          value="text"
        ></aui-segmented>
        <div style="display: flex; gap: 8px;">
          <aui-button type="submit">提交</aui-button>
          <aui-button type="reset" variant="ghost">重設</aui-button>
        </div>
        <output style="font-family: var(--font-mono); font-size: 12px;"></output>
      </form>
    \`;
  }
}`,...f.parameters?.docs?.source}}}})))()}m();export{l as DeclarativeOptions,c as Default,f as FormParticipation,d as InField,u as States,p as __namedExportsOrder,s as default};