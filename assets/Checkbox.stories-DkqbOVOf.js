import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{g as t,l as n,m as r,x as i}from"./iframe-BVvImPCW.js";import{d as a,r as o,t as s}from"./decorate-Hz3j9n3L.js";import{t as c}from"./button-C7ggDRLF.js";import{i as l,n as u,r as d,t as f}from"./checkable.styles-DPlpUvI7.js";import{t as p}from"./field-DnsVg1rs.js";var m;function h(){return(h=e((()=>{n(),m=i`
  /* 方塊寬 18px：隱形的原生 input 左右各多出 3px，點擊目標為 24×24（WCAG 2.5.8） */
  .control {
    inset: 0 -3px;
    width: calc(100% + 6px);
  }

  /* ─── 方塊：未勾選為中性灰邊框（與頁面背景的對比達 3:1），勾選或部分選取為品牌色實心加白色勾號 ─── */
  .mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    color: var(--color-on-solid, #ffffff);
    background: var(--color-base, #ffffff);
    border: 1.5px solid var(--color-neutral, #64748b);
    border-radius: 4px;
  }

  .mark svg {
    width: 12px;
    height: 12px;
    visibility: hidden;
  }

  .base--checked .mark,
  .base--mixed .mark {
    background: var(--color-brand-600, #0f4c81);
    border-color: var(--color-brand-600, #0f4c81);
  }

  .base--checked .mark svg,
  .base--mixed .mark svg {
    visibility: visible;
  }

  .base--invalid .mark {
    border-color: var(--color-danger, #ef4444);
    box-shadow: 0 0 0 1px var(--color-danger, #ef4444);
  }

  /* 強制色彩模式：背景色會被移除，改以系統色呈現勾選狀態 */
  @media (forced-colors: active) {
    .mark {
      color: HighlightText;
      background: Canvas;
      border-color: CanvasText;
    }

    .base--checked .mark,
    .base--mixed .mark {
      background: Highlight;
      border-color: Highlight;
    }

    .base--disabled .mark {
      border-color: GrayText;
    }
  }
`})))()}var g,_,v;function y(){return(y=e((()=>{n(),o(),l(),u(),h(),g=t`<polyline points="20 6 9 17 4 12"></polyline>`,_=t`<line x1="5" y1="12" x2="19" y2="12"></line>`,v=class extends d{constructor(...e){super(...e),this.indeterminate=!1}static{this.styles=[f,m]}get mixed(){return this.indeterminate}userToggled(){this.indeterminate=!1}renderIndicator(){return r`
      <span part="mark" class="indicator mark">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          ${this.indeterminate?_:g}
        </svg>
      </span>
    `}},s([a({type:Boolean,reflect:!0})],v.prototype,`indeterminate`,void 0),customElements.get(`aui-checkbox`)||customElements.define(`aui-checkbox`,v)})))()}function b(){return(b=e((()=>{y()})))()}var x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),b(),c(),p(),x={title:`Components/Checkbox`,component:`aui-checkbox`,parameters:{docs:{description:{component:'\n**Anchor UI — Checkbox 核取方塊 (`<aui-checkbox>`)**\n\n隨表單送出的勾選項目（同意條款、多選清單）。立即生效的開／關設定請用 [Switch](?path=/docs/components-switch--docs)。\n內部是原生 checkbox：Tab 聚焦、Space 切換。`indeterminate` 為「部分選取」，只影響外觀與播報，使用者點擊後自動清除。\n\n文字放在預設 slot，點擊文字也會切換；不顯示文字時請設定 `label` 作為無障礙名稱。\n為 form-associated custom element：勾選時以 `value`（預設 `on`）提交、未勾選時不提交，支援 `required`、`form.reset()` 與 `<fieldset disabled>`。\n\n> **框架綁定的是 `checked`，不是 `value`**：Vue 的 `v-model` 與 Angular 的 `ngModel`（`ngDefaultControl`）綁的是 `value`，不適用。\n> 請以屬性加事件綁定——Vue：`:checked="flag" @change="flag = $event.target.checked"`；Angular：`[checked]="flag" (change)="flag = $event.target.checked"`；\n> React 19：`checked={flag} onChange={(e) => setFlag(e.currentTarget.checked)}`。\n        '}}},argTypes:{text:{control:`text`,description:`預設 slot 的文字`},checked:{control:`boolean`,description:`預設是否勾選（HTML 的 checked 屬性）`,table:{defaultValue:{summary:`false`}}},indeterminate:{control:`boolean`,description:`部分選取（顯示橫線，不影響 checked）`,table:{defaultValue:{summary:`false`}}},disabled:{control:`boolean`,table:{defaultValue:{summary:`false`}}},required:{control:`boolean`,table:{defaultValue:{summary:`false`}}},invalid:{control:`boolean`,description:`以錯誤狀態呈現（紅色邊框與 aria-invalid）`,table:{defaultValue:{summary:`false`}}}},args:{text:`啟用自動同步`,checked:!1,indeterminate:!1,disabled:!1,required:!1,invalid:!1}},S={render:e=>r`
    <aui-checkbox
      ?checked=${e.checked}
      ?indeterminate=${e.indeterminate}
      ?disabled=${e.disabled}
      ?required=${e.required}
      ?invalid=${e.invalid}
      >${e.text}</aui-checkbox
    >
  `},C={render:()=>r`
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
  `},w={render:()=>r`
      <div
        data-group
        style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start;"
        @change=${e=>{let t=e.currentTarget.closest(`[data-group]`),n=t.querySelector(`[data-all]`),r=[...t.querySelectorAll(`[data-item]`)];if(e.target===n){for(let e of r)e.checked=n.checked;return}let i=r.filter(e=>e.checked).length;n.checked=i===r.length,n.indeterminate=i>0&&i<r.length}}
      >
        <aui-checkbox data-all indeterminate>全選</aui-checkbox>
        <div style="display: flex; flex-direction: column; gap: 8px; padding-left: 26px;">
          <aui-checkbox data-item checked>文件</aui-checkbox>
          <aui-checkbox data-item>圖片</aui-checkbox>
          <aui-checkbox data-item>程式碼</aui-checkbox>
        </div>
      </div>
    `},T={name:`Inside <aui-field>`,render:()=>r`
    <div style="max-width: 480px;">
      <aui-field label="Auto Retrieval" description="每次提問時自動檢索知識庫">
        <aui-checkbox checked></aui-checkbox>
      </aui-field>
    </div>
  `},E={render:()=>r`
    <form
      style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;"
      @submit=${e=>{e.preventDefault();let t=e.currentTarget,n=[...new FormData(t).entries()].map(([e,t])=>`${e}=${String(t)}`);t.querySelector(`output`).textContent=n.join(`&`)||`（沒有提交任何值）`}}
    >
      <aui-checkbox name="sync" value="yes" checked>自動同步</aui-checkbox>
      <aui-checkbox name="terms" required>我已閱讀並同意條款（必填）</aui-checkbox>
      <div style="display: flex; gap: 8px;">
        <aui-button type="submit">提交</aui-button>
        <aui-button type="reset" variant="ghost">重設</aui-button>
      </div>
      <output style="font-family: var(--font-mono); font-size: 12px;"></output>
    </form>
  `},D=[`Default`,`States`,`SelectAll`,`InField`,`FormParticipation`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <aui-checkbox
      ?checked=\${args.checked}
      ?indeterminate=\${args.indeterminate}
      ?disabled=\${args.disabled}
      ?required=\${args.required}
      ?invalid=\${args.invalid}
      >\${args.text}</aui-checkbox
    >
  \`
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => html\`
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
  \`
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => {
    const sync = (event: Event) => {
      const root = (event.currentTarget as HTMLElement).closest('[data-group]')!;
      const all = root.querySelector<AuiCheckbox>('[data-all]')!;
      const items = [...root.querySelectorAll<AuiCheckbox>('[data-item]')];
      if (event.target === all) {
        for (const item of items) item.checked = all.checked;
        return;
      }
      const count = items.filter(item => item.checked).length;
      all.checked = count === items.length;
      all.indeterminate = count > 0 && count < items.length;
    };
    return html\`
      <div
        data-group
        style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start;"
        @change=\${sync}
      >
        <aui-checkbox data-all indeterminate>全選</aui-checkbox>
        <div style="display: flex; flex-direction: column; gap: 8px; padding-left: 26px;">
          <aui-checkbox data-item checked>文件</aui-checkbox>
          <aui-checkbox data-item>圖片</aui-checkbox>
          <aui-checkbox data-item>程式碼</aui-checkbox>
        </div>
      </div>
    \`;
  }
}`,...w.parameters?.docs?.source},description:{story:`全選方塊：依子項目的勾選數量呈現未選、部分選取或全選`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Inside <aui-field>',
  render: () => html\`
    <div style="max-width: 480px;">
      <aui-field label="Auto Retrieval" description="每次提問時自動檢索知識庫">
        <aui-checkbox checked></aui-checkbox>
      </aui-field>
    </div>
  \`
}`,...T.parameters?.docs?.source},description:{story:"放進 `<aui-field>`：欄位標題顯示在上方，並成為沒有文字的控制項的無障礙名稱",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
      <aui-checkbox name="sync" value="yes" checked>自動同步</aui-checkbox>
      <aui-checkbox name="terms" required>我已閱讀並同意條款（必填）</aui-checkbox>
      <div style="display: flex; gap: 8px;">
        <aui-button type="submit">提交</aui-button>
        <aui-button type="reset" variant="ghost">重設</aui-button>
      </div>
      <output style="font-family: var(--font-mono); font-size: 12px;"></output>
    </form>
  \`
}`,...E.parameters?.docs?.source},description:{story:"表單參與：勾選時提交 `value`，`required` 未通過時擋下送出並顯示錯誤狀態",...E.parameters?.docs?.description}}}})))()}O();export{S as Default,E as FormParticipation,T as InField,w as SelectAll,C as States,D as __namedExportsOrder,x as default};