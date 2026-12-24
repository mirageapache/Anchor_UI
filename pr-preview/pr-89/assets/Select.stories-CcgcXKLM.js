import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r,u as i,x as a}from"./iframe-DadvVdGs.js";import{d as o,l as s,o as c,r as l,t as u}from"./decorate-DWUboQJi.js";import{a as d,i as f,n as p,r as m}from"./fonts-C12n8JM9.js";import{r as h,t as g}from"./if-defined-7smCGSdv.js";import{t as _}from"./button-D2Ixa-ZR.js";import{s as v}from"./implicit-submit-CWhJ_s9w.js";import{n as y,t as b}from"./sr-only-UlTIiMsc.js";import{n as x,t as S}from"./form-control-J-Wo55IK.js";import{n as C,t as w}from"./native-validity-Dmyl1Nxg.js";import{t as T}from"./field-Br2T-HiM.js";import{n as E,t as D}from"./child-options-BO2H5T9l.js";var O;function k(){return(k=e((()=>{n(),b(),m(),O=a`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  .base {
    position: relative;
  }

  /* ─── 選單本體：外觀與 <aui-input> 一致（邊框、圓角、內距、焦點光環） ─── */
  .control {
    display: block;
    box-sizing: border-box;
    width: 100%;
    /* 還沒有選項（稍後才載入）時沒有文字可以撐出高度：維持一行文字的高度，選項到了不會把下方內容推開 */
    min-height: calc(
      var(--aui-select-font-size, var(--text-sm, 0.875rem)) * var(--leading-normal, 1.5) +
        var(--aui-select-padding-block, 12px) * 2 + 2px
    );
    margin: 0;
    /* 右側留給箭頭圖示 */
    padding-block: var(--aui-select-padding-block, 12px);
    padding-inline: var(--aui-select-padding-inline, 14px)
      calc(var(--aui-select-padding-inline, 14px) + 26px);
    font-family: var(--aui-select-font-family, ${p});
    font-size: var(--aui-select-font-size, var(--text-sm, 0.875rem));
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-primary, #0f172a);
    text-overflow: ellipsis;
    /* 選取的文字維持單行：過長時在內距的內緣截斷（不蓋到箭頭），高度不變 */
    white-space: nowrap;
    overflow: clip;
    overflow-clip-margin: content-box;
    appearance: none;
    cursor: pointer;
    background: var(--color-base, #ffffff);
    border: 1px solid var(--color-control-border, #7c8ca2);
    border-radius: var(--aui-select-radius, var(--radius-md, 8px));
    outline: none;
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-base, 150ms ease),
      box-shadow var(--transition-base, 150ms ease),
      color var(--transition-theme, 200ms ease);
  }

  .control--placeholder {
    color: var(--color-text-muted, #64748b);
  }

  /* ─── Focus 雙層光環：品牌色邊框 + 3px 淡色光暈 ─── */
  /* :is() 會略過不認得的選擇器：不支援 :open 的瀏覽器仍保有焦點光環 */
  .control:is(:focus-visible, :open) {
    border-color: var(--color-brand-600, #0f4c81);
    box-shadow: 0 0 0 3px var(--color-brand-dim, color-mix(in srgb, #0f4c81 12%, transparent));
  }

  /* ─── 錯誤狀態 ─── */
  .control--invalid {
    border-color: var(--color-danger, #ef4444);
  }

  .control--invalid:is(:focus-visible, :open) {
    border-color: var(--color-danger, #ef4444);
    box-shadow: 0 0 0 3px var(--color-danger-dim, color-mix(in srgb, #ef4444 10%, transparent));
  }

  .control:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* ─── 箭頭圖示：畫在控制項上方、不攔截點擊 ─── */
  .icon {
    position: absolute;
    inset-block-start: 50%;
    inset-inline-end: var(--aui-select-padding-inline, 14px);
    color: var(--color-text-muted, #64748b);
    pointer-events: none;
    translate: 0 -50%;
    transition: rotate var(--transition-base, 150ms ease);
  }

  .control:is(:open) + .icon {
    rotate: 180deg;
  }

  .control:disabled + .icon {
    opacity: 0.5;
  }

  /* 原生下拉選單（不支援 base-select 的瀏覽器）裡的選項：至少跟著主題的底色與文字色 */
  option,
  optgroup {
    color: var(--color-text-primary, #0f172a);
    background: var(--color-base, #ffffff);
  }

  /*
   * ─── 自訂下拉面板（appearance: base-select；Chrome / Edge 135、Safari 27 起） ───
   * 面板在 top layer，由瀏覽器定位在控制項旁並於視窗邊緣翻轉；不支援時以上方的樣式顯示系統原生選單
   */
  @supports (appearance: base-select) {
    .control,
    .control::picker(select) {
      appearance: base-select;
    }

    /* 箭頭改用自己的圖示（與不支援的瀏覽器一致） */
    .control::picker-icon {
      display: none;
    }

    .control::picker(select) {
      box-sizing: border-box;
      min-width: anchor-size(width);
      max-height: var(--aui-select-picker-max-height, 320px);
      padding: var(--space-xs, 4px);
      margin-block: var(--space-xs, 4px);
      overflow-y: auto;
      font-family: var(--aui-select-font-family, ${p});
      font-size: var(--aui-select-font-size, var(--text-sm, 0.875rem));
      color: var(--color-text-primary, #0f172a);
      background: var(--color-base, #ffffff);
      border: 1px solid var(--color-border, #e2e8f0);
      border-radius: var(--radius-md, 8px);
      box-shadow: var(--shadow-popover, 0 4px 12px rgb(0 0 0 / 28%));
    }

    option {
      display: flex;
      white-space: normal;
      gap: var(--space-sm, 8px);
      align-items: center;
      min-height: 24px;
      padding: 6px 10px;
      line-height: var(--leading-normal, 1.5);
      cursor: pointer;
      background: transparent;
      border-radius: var(--radius-sm, 6px);
      outline: none;
    }

    option:hover,
    option:focus-visible {
      background: var(--color-surface, #f1f5f9);
    }

    option:focus-visible {
      outline: 2px solid var(--color-brand-500, #1b6ca8);
      outline-offset: -2px;
    }

    /* 品牌文字色（--color-brand-text）在深色主題是較亮的顏色，--color-brand-600 在深色底上對比不足 */
    option:checked {
      font-weight: var(--weight-medium, 500);
      color: var(--color-brand-text, #0f4c81);
    }

    option:disabled {
      color: var(--color-text-muted, #64748b);
      cursor: not-allowed;
      opacity: 0.6;
    }

    /* 勾號放在文字後方靠右 */
    option::checkmark {
      order: 1;
      margin-inline-start: auto;
      color: var(--color-brand-text, #0f4c81);
    }

    /* 上方的 display: flex 會蓋過瀏覽器預設的 [hidden]：提示選項與使用者標記 hidden 的選項都不顯示 */
    option[hidden] {
      display: none;
    }

    optgroup {
      padding-block: var(--space-xs, 4px);
      font-size: var(--text-xs, 0.75rem);
      font-weight: var(--weight-medium, 500);
      color: var(--color-text-muted, #64748b);
      background: transparent;
    }

    optgroup option {
      font-size: var(--aui-select-font-size, var(--text-sm, 0.875rem));
      font-weight: var(--weight-regular, 400);
      color: var(--color-text-primary, #0f172a);
    }

    hr {
      margin: var(--space-xs, 4px) 0;
      border: 0;
      border-block-start: 1px solid var(--color-border, #e2e8f0);
    }
  }

  ${y}

  @media (prefers-reduced-motion: reduce) {
    .control,
    .icon {
      transition: none;
    }
  }

  /* 強制色彩（Windows 高對比）：box-shadow 會被移除，焦點改以 outline 呈現（WCAG 2.4.7） */
  @media (forced-colors: active) {
    .control:focus-visible {
      outline: 2px solid Highlight;
      outline-offset: 1px;
    }

    option:checked {
      color: Highlight;
    }
  }
`})))()}var A,j;function M(){return(M=e((()=>{n(),l(),f(),g(),E(),x(),C(),k(),A=`:scope > option, :scope > optgroup, :scope > hr`,j=class extends i{constructor(...e){super(...e),this.formControl=new S(this,()=>this.formResetCallback()),this.validation=new w(this,this.formControl.internals,()=>this.control),this.desired=null,this.dirty=!1,this.hasSynced=!1,this.optionObserver=new D(this,[`value`,`disabled`,`label`,`selected`,`hidden`],()=>this.syncOptions()),this.formDisabled=!1,this.name=``,this.placeholder=``,this.label=``,this.description=``,this.disabled=!1,this.required=!1,this.invalid=!1,this.handleInput=e=>{this.value=e.target.value},this.handleChange=e=>{this.value=e.target.value,this.dispatchEvent(new Event(`change`,{bubbles:!0}))}}static{this.styles=O}static{this.shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0}}static{this.formAssociated=!0}get value(){return this.desired??this.control?.value??``}set value(e){this.dirty=!0,this.applyValue(e==null?``:String(e))}get form(){return this.formControl.form}get selectedIndex(){let e=this.control?.selectedIndex??-1;return this.placeholder?e<=0?-1:e-1:e}get validity(){return this.validation.validity}get validationMessage(){return this.validation.validationMessage}get willValidate(){return this.validation.willValidate}checkValidity(){return this.validation.checkValidity()}reportValidity(){return this.validation.reportValidity()}setCustomValidity(e){this.validation.setCustomValidity(e)}showPicker(){this.control?.showPicker()}formResetCallback(){this.dirty=!1,this.validation.reset(),this.desired=this.defaultValue??null,this.syncOptions(!1),this.requestUpdate()}formDisabledCallback(e){this.formDisabled=e,v(this)}formStateRestoreCallback(e){typeof e==`string`&&(this.value=e)}connectedCallback(){super.connectedCallback(),this.optionObserver.connect(),this.hasUpdated&&this.syncOptions()}disconnectedCallback(){super.disconnectedCallback(),this.optionObserver.disconnect()}get isDisabled(){return this.disabled||this.formDisabled}applyValue(e){this.desired=e,this.applyToControl()}applyToControl(){let e=this.control;e&&this.desired!==null&&(e.value=this.desired,e.value!==this.desired&&(e.selectedIndex=this.placeholder?0:-1)),e?.classList.toggle(`control--placeholder`,!!this.placeholder&&(e.selectedIndex<=0||e.value===``)),this.syncFormValue(),this.validation.sync()}syncOptions(e=!0){let t=this.control;if(!t)return;let n=e&&this.desired===null&&this.hasSynced&&t.selectedIndex>=0?t.value:null;this.hasSynced=!0;let r=[];if(this.placeholder){let e=document.createElement(`option`);e.value=``,e.textContent=this.placeholder,e.disabled=!0,e.hidden=!0,e.defaultSelected=!this.querySelector(`:scope > option[selected], optgroup > option[selected]`),e.className=`placeholder`,r.push(e)}for(let e of this.querySelectorAll(A))r.push(e.cloneNode(!0));t.replaceChildren(...r),n!==null&&[...t.options].some(e=>e.value===n)&&(t.value=n),this.applyToControl()}syncFormValue(){let e=this.control;if(!e){this.formControl.setValue(this.desired);return}let t=e.selectedOptions[0];this.formControl.setValue(t&&!t.disabled?e.value:null)}willUpdate(e){e.has(`defaultValue`)&&!this.dirty&&(this.desired=this.defaultValue??null)}firstUpdated(){this.syncOptions()}updated(e){e.has(`placeholder`)&&e.get(`placeholder`)!==void 0?this.syncOptions():this.applyToControl()}render(){let e=this.invalid||this.validation.shown,n=d({control:!0,"control--invalid":e});return r`
      <div class="base">
        <select
          id="control"
          part="control"
          class=${n}
          aria-label=${h(this.label||void 0)}
          aria-describedby=${h(this.description?`description`:void 0)}
          aria-invalid=${h(e?`true`:void 0)}
          ?disabled=${this.isDisabled}
          ?required=${this.required}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @invalid=${this.validation.markInvalid}
        ></select>
        <svg
          part="icon"
          class="icon"
          viewBox="0 0 16 16"
          width="16"
          height="16"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M4 6l4 4 4-4"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      ${this.description?r`<span id="description" class="sr-only">${this.description}</span>`:t}
    `}},u([c(`.control`)],j.prototype,`control`,void 0),u([s()],j.prototype,`formDisabled`,void 0),u([o({attribute:!1})],j.prototype,`value`,null),u([o({type:String,attribute:`value`})],j.prototype,`defaultValue`,void 0),u([o({type:String,reflect:!0})],j.prototype,`name`,void 0),u([o({type:String})],j.prototype,`placeholder`,void 0),u([o({type:String})],j.prototype,`label`,void 0),u([o({type:String})],j.prototype,`description`,void 0),u([o({type:Boolean,reflect:!0})],j.prototype,`disabled`,void 0),u([o({type:Boolean,reflect:!0})],j.prototype,`required`,void 0),u([o({type:Boolean,reflect:!0})],j.prototype,`invalid`,void 0),customElements.get(`aui-select`)||customElements.define(`aui-select`,j)})))()}function N(){return(N=e((()=>{M()})))()}var P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),N(),_(),T(),P={title:`Components/Select`,component:`aui-select`,parameters:{docs:{description:{component:'\n**Anchor UI — Select 下拉選單 (`<aui-select>`)**\n\n從多個選項中選一個。選項直接寫原生的 `<option>`（可用 `<optgroup>` 分組、`<hr>` 分隔），框架的清單渲染（`v-for`、`@for`、`map`）照常使用，之後的增減會自動同步：\n\n```html\n<aui-select name="model" value="b" placeholder="請選擇模型">\n  <option value="a">Model A</option>\n  <option value="b">Model B</option>\n</aui-select>\n```\n\n> **`label` 不會顯示在畫面上**，它只是給螢幕閱讀器的無障礙名稱。需要看得見的標題時，請用 `<aui-field label="…">` 包住元件。\n\n內部是原生 `<select>`：鍵盤操作、輸入字元跳到選項、行動裝置的選單與驗證訊息都是瀏覽器的行為。\nChrome / Edge 135、Safari 27 起，下拉面板套用元件庫的樣式；其餘瀏覽器（如 Firefox）顯示系統原生的下拉選單，功能相同。\n\n為 form-associated custom element，於 host 分派 `input` / `change`（觸發時 `value` 已更新），可直接搭配 Vue `v-model`、Angular `ngModel`（加 `ngDefaultControl`）與 React 的 `value` + `onInput`。\n        '}}},argTypes:{value:{control:`text`,description:`預設選取的值（HTML 的 value 屬性）`},placeholder:{control:`text`,description:`尚未選擇時的提示文字`},label:{control:`text`,description:`無障礙名稱（不顯示）`},disabled:{control:`boolean`,table:{defaultValue:{summary:`false`}}},required:{control:`boolean`,table:{defaultValue:{summary:`false`}}},invalid:{control:`boolean`,description:`以錯誤狀態呈現（紅色邊框與 aria-invalid）`,table:{defaultValue:{summary:`false`}}}},args:{value:`sonnet`,placeholder:``,label:`模型`,disabled:!1,required:!1,invalid:!1}},F=()=>r`
  <option value="fable">Claude Fable</option>
  <option value="opus">Claude Opus</option>
  <option value="sonnet">Claude Sonnet</option>
  <option value="haiku">Claude Haiku</option>
`,I={render:e=>r`
    <div style="max-width: 320px; min-height: 240px;">
      <aui-select
        value=${e.value}
        placeholder=${e.placeholder}
        label=${e.label}
        ?disabled=${e.disabled}
        ?required=${e.required}
        ?invalid=${e.invalid}
        >${F()}</aui-select
      >
    </div>
  `},L={render:()=>r`
    <div style="display: grid; gap: 12px; max-width: 320px;">
      <aui-select label="模型" value="opus">${F()}</aui-select>
      <aui-select label="模型" placeholder="請選擇模型">${F()}</aui-select>
      <aui-select label="模型" disabled>${F()}</aui-select>
      <aui-select label="模型" invalid>${F()}</aui-select>
    </div>
  `},R={render:()=>r`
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
  `},z={name:`Inside <aui-field>`,render:()=>r`
    <div style="max-width: 480px; min-height: 260px;">
      <aui-field label="Embedding Model" description="建立向量索引時使用的模型">
        <aui-select placeholder="請選擇模型">${F()}</aui-select>
      </aui-field>
    </div>
  `},B={render:()=>r`
    <form
      style="display: grid; gap: 12px; max-width: 320px; min-height: 280px; align-content: start;"
      @submit=${e=>{e.preventDefault();let t=e.currentTarget,n=[...new FormData(t).entries()].map(([e,t])=>`${e}=${String(t)}`);t.querySelector(`output`).textContent=n.join(`&`)||`（沒有提交任何值）`}}
    >
      <aui-select name="model" label="模型" placeholder="請選擇模型（必填）" required
        >${F()}</aui-select
      >
      <div style="display: flex; gap: 8px;">
        <aui-button type="submit">提交</aui-button>
        <aui-button type="reset" variant="ghost">重設</aui-button>
      </div>
      <output style="font-family: var(--font-mono); font-size: 12px;"></output>
    </form>
  `},V=[`Default`,`States`,`Groups`,`InField`,`FormParticipation`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <div style="max-width: 320px; min-height: 240px;">
      <aui-select
        value=\${args.value}
        placeholder=\${args.placeholder}
        label=\${args.label}
        ?disabled=\${args.disabled}
        ?required=\${args.required}
        ?invalid=\${args.invalid}
        >\${models()}</aui-select
      >
    </div>
  \`
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: grid; gap: 12px; max-width: 320px;">
      <aui-select label="模型" value="opus">\${models()}</aui-select>
      <aui-select label="模型" placeholder="請選擇模型">\${models()}</aui-select>
      <aui-select label="模型" disabled>\${models()}</aui-select>
      <aui-select label="模型" invalid>\${models()}</aui-select>
    </div>
  \`
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => html\`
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
  \`
}`,...R.parameters?.docs?.source},description:{story:"以 `<optgroup>` 分組、`<hr>` 分隔，個別選項可以 `disabled`",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Inside <aui-field>',
  render: () => html\`
    <div style="max-width: 480px; min-height: 260px;">
      <aui-field label="Embedding Model" description="建立向量索引時使用的模型">
        <aui-select placeholder="請選擇模型">\${models()}</aui-select>
      </aui-field>
    </div>
  \`
}`,...z.parameters?.docs?.source},description:{story:"放進 `<aui-field>`：欄位標題顯示在上方，並成為下拉選單的無障礙名稱",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form
      style="display: grid; gap: 12px; max-width: 320px; min-height: 280px; align-content: start;"
      @submit=\${(event: SubmitEvent) => {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const data = [...new FormData(form).entries()].map(([key, value]) => \`\${key}=\${String(value)}\`);
    form.querySelector('output')!.textContent = data.join('&') || '（沒有提交任何值）';
  }}
    >
      <aui-select name="model" label="模型" placeholder="請選擇模型（必填）" required
        >\${models()}</aui-select
      >
      <div style="display: flex; gap: 8px;">
        <aui-button type="submit">提交</aui-button>
        <aui-button type="reset" variant="ghost">重設</aui-button>
      </div>
      <output style="font-family: var(--font-mono); font-size: 12px;"></output>
    </form>
  \`
}`,...B.parameters?.docs?.source},description:{story:"表單參與：`required` 加 `placeholder` 即為「必須選一個」，未選擇時擋下送出並顯示錯誤狀態",...B.parameters?.docs?.description}}}})))()}H();export{I as Default,B as FormParticipation,R as Groups,z as InField,L as States,V as __namedExportsOrder,P as default};