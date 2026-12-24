import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r,u as i,x as a}from"./iframe-zuWZEy7E.js";import{d as o,l as s,o as c,r as l,t as u}from"./decorate-eOJGBoOk.js";import{a as d,i as f,r as p,t as m}from"./fonts-CpICMUgT.js";import{r as h,t as g}from"./if-defined-BQsRNYbp.js";import{n as _,r as v,s as y,t as b}from"./implicit-submit-CWhJ_s9w.js";import{r as x,t as S}from"./live-WjlhRnMc.js";import{n as C,t as w}from"./sr-only-l6oqzNr3.js";import{n as T,t as E}from"./form-control-J-Wo55IK.js";import{n as D,t as O}from"./native-validity-Dmyl1Nxg.js";import{r as k,t as A}from"./number-Cmz0VuP9.js";var j;function M(){return(M=e((()=>{n(),w(),p(),j=a`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 輸入框本體（單行 input 與多行 textarea 共用） ─── */
  .control {
    display: block;
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: var(--aui-input-padding-block, 12px) var(--aui-input-padding-inline, 14px);
    font-family: var(--aui-input-font-family, ${m});
    font-size: var(--aui-input-font-size, var(--text-sm, 0.875rem));
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-primary, #0f172a);
    background: var(--color-base, #ffffff);
    /* 邊框是輸入範圍唯一的視覺線索：用對比 3:1 以上的控制項邊框色，不用分隔線的 --color-border */
    border: 1px solid var(--color-control-border, #7c8ca2);
    border-radius: var(--aui-input-radius, var(--radius-md, 8px));
    outline: none;
    overflow-wrap: break-word;
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-base, 150ms ease),
      box-shadow var(--transition-base, 150ms ease),
      color var(--transition-theme, 200ms ease);
  }

  textarea.control {
    /* 至少一行文字 + 上下內距與邊框 */
    min-height: calc(1.5em + 2 * var(--aui-input-padding-block, 12px) + 2px);
    resize: vertical;
  }

  .control::placeholder {
    color: var(--color-text-muted, #64748b);
    opacity: 1;
  }

  /* ─── Focus 雙層光環：品牌色邊框 + 3px 淡色光暈 ─── */
  .control:focus {
    border-color: var(--color-brand-600, #0f4c81);
    box-shadow: 0 0 0 3px var(--color-brand-dim, color-mix(in srgb, #0f4c81 12%, transparent));
  }

  /* ─── 錯誤狀態：明確設定 invalid，或使用者操作後未通過驗證 ─── */
  .control--invalid,
  .control:user-invalid {
    border-color: var(--color-danger, #ef4444);
  }

  .control--invalid:focus,
  .control:user-invalid:focus {
    border-color: var(--color-danger, #ef4444);
    box-shadow: 0 0 0 3px var(--color-danger-dim, color-mix(in srgb, #ef4444 10%, transparent));
  }

  /* ─── 唯讀與停用 ─── */
  .control:read-only:not(:disabled) {
    background: var(--color-surface, #f1f5f9);
  }

  .control:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    resize: none;
  }

  ${C}

  /* ─── 無障礙動態降級：減少動畫 ─── */
  @media (prefers-reduced-motion: reduce) {
    .control {
      transition: none;
    }
  }

  /*
   * 強制色彩（Windows 高對比）：box-shadow 會被移除、邊框顏色被統一成系統色，
   * 焦點光環因此消失，改以 outline 呈現（WCAG 2.4.7）
   */
  @media (forced-colors: active) {
    .control:focus {
      outline: 2px solid Highlight;
      outline-offset: 1px;
    }
  }
`})))()}var N,P,F,I;function L(){return(L=e((()=>{n(),l(),f(),g(),S(),M(),T(),D(),_(),A(),N=new Set([`text`,`email`,`url`,`search`,`tel`,`password`,`number`]),P=/^-?(\d+(\.\d+)?|\.\d+)([eE][-+]?\d+)?$/,F={fromAttribute:e=>{if(e===null)return;if(e.trim().toLowerCase()===`any`)return`any`;let t=Number(e);return Number.isFinite(t)?t:void 0}},I=class extends i{constructor(...e){super(...e),this.formControl=new E(this,()=>this.formResetCallback()),this.validation=new O(this,this.formControl.internals,()=>this.control),this.currentValue=``,this.dirty=!1,this.formDisabled=!1,this.defaultValue=``,this.name=``,this.type=`text`,this.multiline=!1,this.rows=3,this.placeholder=``,this.label=``,this.description=``,this.disabled=!1,this.readOnly=!1,this.required=!1,this.invalid=!1,this.inputMode=``,this.handleInput=e=>{this.value=e.target.value,this.validation.sync()},this.handleChange=e=>{this.value=e.target.value,this.dispatchEvent(new Event(`change`,{bubbles:!0}))},this.handleKeydown=e=>{e.key!==`Enter`||e.isComposing||e.keyCode===229||e.shiftKey||e.ctrlKey||e.altKey||e.metaKey||b(e,()=>{let e=this.form;e&&this.isConnected&&!this.isDisabled&&v(e)})}}static{this.styles=j}static{this.shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0}}static{this.formAssociated=!0}get value(){return this.currentValue}set value(e){this.dirty=!0,this.applyValue(e)}get valueAsNumber(){return this.currentValue.trim()===``?NaN:Number(this.currentValue)}set valueAsNumber(e){this.value=Number.isFinite(e)?String(e):``}get form(){return this.formControl.form}get validity(){return this.validation.validity}get validationMessage(){return this.validation.validationMessage}get willValidate(){return this.validation.willValidate}checkValidity(){return this.validation.checkValidity()}reportValidity(){return this.validation.reportValidity()}setCustomValidity(e){this.validation.setCustomValidity(e)}clear(){this.isDisabled||this.readOnly||!this.value||(this.value=``,this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0})))}formResetCallback(){this.dirty=!1,this.validation.reset(),this.applyValue(this.defaultValue)}formDisabledCallback(e){this.formDisabled=e,y(this)}formStateRestoreCallback(e){typeof e==`string`&&(this.value=e)}get isDisabled(){return this.disabled||this.formDisabled}applyValue(e){let t=this.currentValue;this.currentValue=this.sanitize(String(e??``)),this.syncFormValue();let n=this.control;n&&n.value!==this.currentValue&&(n.value=this.currentValue),this.validation.sync(),this.requestUpdate(`value`,t)}sanitize(e){return this.type!==`number`||this.multiline||P.test(e)?e:``}syncFormValue(){let e=this.type!==`password`&&this.autocomplete!==`off`;this.formControl.setValue(this.currentValue,e)}willUpdate(e){e.has(`defaultValue`)&&!this.dirty?this.applyValue(this.defaultValue):(e.has(`type`)||e.has(`multiline`))&&this.sanitize(this.currentValue)!==this.currentValue?this.applyValue(this.currentValue):(e.has(`type`)||e.has(`autocomplete`))&&this.syncFormValue()}render(){let e=this.isDisabled,n=d({control:!0,"control--invalid":this.invalid||this.validation.shown}),i=this.description?`description`:void 0,a=this.invalid||this.validation.shown?`true`:void 0,o=this.placeholder||void 0,s=this.multiline?r`
          <textarea
            id="control"
            part="control"
            class=${n}
            .value=${x(this.value)}
            rows=${this.rows}
            placeholder=${h(o)}
            minlength=${h(this.minLength)}
            maxlength=${h(this.maxLength)}
            inputmode=${h(this.inputMode||void 0)}
            autocomplete=${h(this.autocomplete)}
            aria-describedby=${h(i)}
            aria-invalid=${h(a)}
            ?disabled=${e}
            ?readonly=${this.readOnly}
            ?required=${this.required}
            @input=${this.handleInput}
            @change=${this.handleChange}
            @invalid=${this.validation.markInvalid}
          ></textarea>
        `:r`
          <input
            id="control"
            part="control"
            class=${n}
            type=${N.has(this.type)?this.type:`text`}
            .value=${x(this.value)}
            placeholder=${h(o)}
            minlength=${h(this.minLength)}
            maxlength=${h(this.maxLength)}
            pattern=${h(this.pattern)}
            min=${h(this.min)}
            max=${h(this.max)}
            step=${h(this.step)}
            inputmode=${h(this.inputMode||void 0)}
            autocomplete=${h(this.autocomplete)}
            aria-describedby=${h(i)}
            aria-invalid=${h(a)}
            ?disabled=${e}
            ?readonly=${this.readOnly}
            ?required=${this.required}
            @input=${this.handleInput}
            @change=${this.handleChange}
            @invalid=${this.validation.markInvalid}
            @keydown=${this.handleKeydown}
          />
        `;return r`
      ${this.label?r`<label class="sr-only" for="control">${this.label}</label>`:t}
      ${s}
      ${this.description?r`<span id="description" class="sr-only">${this.description}</span>`:t}
    `}},u([c(`.control`)],I.prototype,`control`,void 0),u([s()],I.prototype,`formDisabled`,void 0),u([o({attribute:!1})],I.prototype,`value`,null),u([o({attribute:`value`})],I.prototype,`defaultValue`,void 0),u([o({type:String,reflect:!0})],I.prototype,`name`,void 0),u([o({type:String,reflect:!0})],I.prototype,`type`,void 0),u([o({type:Boolean,reflect:!0})],I.prototype,`multiline`,void 0),u([o({type:Number})],I.prototype,`rows`,void 0),u([o({type:String})],I.prototype,`placeholder`,void 0),u([o({type:String})],I.prototype,`label`,void 0),u([o({type:String})],I.prototype,`description`,void 0),u([o({type:Boolean,reflect:!0})],I.prototype,`disabled`,void 0),u([o({type:Boolean,reflect:!0,attribute:`readonly`})],I.prototype,`readOnly`,void 0),u([o({type:Boolean,reflect:!0})],I.prototype,`required`,void 0),u([o({type:Boolean,reflect:!0})],I.prototype,`invalid`,void 0),u([o({type:Number,attribute:`minlength`})],I.prototype,`minLength`,void 0),u([o({type:Number,attribute:`maxlength`})],I.prototype,`maxLength`,void 0),u([o({type:String})],I.prototype,`pattern`,void 0),u([o({converter:k})],I.prototype,`min`,void 0),u([o({converter:k})],I.prototype,`max`,void 0),u([o({converter:F})],I.prototype,`step`,void 0),u([o({type:String,attribute:`inputmode`})],I.prototype,`inputMode`,void 0),u([o({type:String})],I.prototype,`autocomplete`,void 0),customElements.get(`aui-input`)||customElements.define(`aui-input`,I)})))()}function R(){return(R=e((()=>{L()})))()}export{R as t};