import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,m as n}from"./iframe-BtNJLBMc.js";import{t as r}from"./output-BrpEeFvW.js";var i,a,o,s,c;function l(){return(l=e((()=>{t(),r(),i={title:`Components/Output`,component:`aui-output`,parameters:{docs:{description:{component:'\n**Anchor UI — Output 結果輸出框 (`<aui-output>`)**\n\n展示運算或轉換結果的等寬文字框，左側 4px 語意邊條（翠綠成功／琥珀警告／珊瑚紅錯誤／灰色中性）。\n長文字保留換行並可於任意位置斷行，不產生橫向溢位。狀態除顏色外，另以圖示與螢幕閱讀器前綴文字（「成功：」／「警告：」／「錯誤：」）傳達；\n一般的結果（不是成功或失敗）請用 `status="none"`：不顯示圖示、不念狀態前綴（預設值 `success` 將於 `2.0.0` 改為 `none`）。\n結果框為 `role="status"` 的 live region，結果更新時以禮貌模式播報。可置於 `<aui-field>` 內取得標題與複製鈕。\n        '}}},argTypes:{value:{control:`text`,description:`結果文字（保留換行與空白）`},status:{control:`inline-radio`,options:[`success`,`warning`,`error`,`none`],description:`結果狀態`,table:{defaultValue:{summary:`success`}}},placeholder:{control:`text`,description:`沒有結果時的提示文字`},label:{control:`text`,description:`無障礙名稱（不顯示）`}},args:{value:`SGVsbG8sIEFuY2hvciBVSSE=`,status:`success`,placeholder:`結果會顯示在這裡`,label:`轉換結果`}},a={render:e=>n`
    <div style="max-width: 480px;">
      <aui-output
        .value=${e.value}
        .status=${e.status}
        placeholder=${e.placeholder}
        label=${e.label}
      ></aui-output>
    </div>
  `},o={render:()=>n`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 480px;">
      <aui-output value="SGVsbG8sIEFuY2hvciBVSSE="></aui-output>
      <aui-output status="warning" value="輸入含有非 ASCII 字元，已以 UTF-8 編碼"></aui-output>
      <aui-output status="error" value="無效的 Base64 輸入"></aui-output>
      <aui-output status="none" value="1,024 位元組 · 3 行"></aui-output>
      <aui-output placeholder="結果會顯示在這裡"></aui-output>
    </div>
  `},s={name:`Long text`,render:()=>n`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 360px;">
      <aui-output
        value="https://example.com/a/very/long/url/without/any/spaces/that/must/wrap/safely?token=9f8e7d6c5b4a3f2e1d0c"
      ></aui-output>
      <aui-output
        status="error"
        .value=${`SyntaxError: Unexpected token } in JSON
  at line 3, column 14`}
      ></aui-output>
    </div>
  `},c=[`Default`,`States`,`LongText`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <div style="max-width: 480px;">
      <aui-output
        .value=\${args.value}
        .status=\${args.status}
        placeholder=\${args.placeholder}
        label=\${args.label}
      ></aui-output>
    </div>
  \`
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 480px;">
      <aui-output value="SGVsbG8sIEFuY2hvciBVSSE="></aui-output>
      <aui-output status="warning" value="輸入含有非 ASCII 字元，已以 UTF-8 編碼"></aui-output>
      <aui-output status="error" value="無效的 Base64 輸入"></aui-output>
      <aui-output status="none" value="1,024 位元組 · 3 行"></aui-output>
      <aui-output placeholder="結果會顯示在這裡"></aui-output>
    </div>
  \`
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Long text',
  render: () => html\`
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 360px;">
      <aui-output
        value="https://example.com/a/very/long/url/without/any/spaces/that/must/wrap/safely?token=9f8e7d6c5b4a3f2e1d0c"
      ></aui-output>
      <aui-output
        status="error"
        .value=\${'SyntaxError: Unexpected token } in JSON\\n  at line 3, column 14'}
      ></aui-output>
    </div>
  \`
}`,...s.parameters?.docs?.source}}}})))()}l();export{a as Default,s as LongText,o as States,c as __namedExportsOrder,i as default};