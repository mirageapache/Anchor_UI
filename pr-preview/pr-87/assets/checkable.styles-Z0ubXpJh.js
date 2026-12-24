import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r,u as i,x as a}from"./iframe-zuWZEy7E.js";import{d as o,l as s,o as c,r as l,t as u}from"./decorate-eOJGBoOk.js";import{a as d,i as f,n as p,r as m}from"./fonts-CpICMUgT.js";import{r as h,t as g}from"./if-defined-BQsRNYbp.js";import{s as _}from"./implicit-submit-CWhJ_s9w.js";import{r as v,t as y}from"./live-WjlhRnMc.js";import{n as b,t as x}from"./sr-only-l6oqzNr3.js";import{n as S,t as C}from"./form-control-J-Wo55IK.js";import{n as w,t as T}from"./native-validity-Dmyl1Nxg.js";import{r as E,t as D}from"./slot-BJQ-qazC.js";function O(e){for(let t of e.childNodes)if(t.nodeType===Node.TEXT_NODE){if(t.textContent?.trim())return!0}else if(t.nodeType===Node.ELEMENT_NODE){let e=t;if(!e.hasAttribute(`slot`)&&!e.matches(`input[type="hidden"]`))return!0}return!1}var k,A,j;function M(){return(M=e((()=>{n(),l(),f(),g(),y(),S(),w(),E(),k=`checked`,A=`unchecked`,j=class extends i{static{this.shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0}}static{this.formAssociated=!0}constructor(){super(),this.formControl=new C(this,()=>this.formResetCallback()),this.validation=new T(this,this.formControl.internals,()=>this.control),this.currentChecked=!1,this.dirty=!1,this.formDisabled=!1,this.defaultChecked=!1,this.name=``,this.value=`on`,this.label=``,this.description=``,this.disabled=!1,this.required=!1,this.invalid=!1,this.handleHostClick=e=>{e.composedPath()[0]!==this||e.defaultPrevented||this.control?.click()},this.handleInput=e=>{this.userToggled(),this.checked=e.target.checked},this.handleChange=e=>{this.checked=e.target.checked,this.dispatchEvent(new Event(`change`,{bubbles:!0}))},new D(this),this.addEventListener(`click`,this.handleHostClick)}get checked(){return this.currentChecked}set checked(e){this.dirty=!0,this.applyChecked(e)}get form(){return this.formControl.form}get validity(){return this.validation.validity}get validationMessage(){return this.validation.validationMessage}get willValidate(){return this.validation.willValidate}checkValidity(){return this.validation.checkValidity()}reportValidity(){return this.validation.reportValidity()}setCustomValidity(e){this.validation.setCustomValidity(e)}formResetCallback(){this.dirty=!1,this.validation.reset(),this.applyChecked(this.defaultChecked)}formDisabledCallback(e){this.formDisabled=e,_(this)}formStateRestoreCallback(e){(e===k||e===A)&&(this.checked=e===k)}get mixed(){return!1}userToggled(){}get isDisabled(){return this.disabled||this.formDisabled}applyChecked(e){let t=this.currentChecked;this.currentChecked=!!e,this.syncFormValue();let n=this.control;n&&n.checked!==this.currentChecked&&(n.checked=this.currentChecked),this.validation.sync(),this.requestUpdate(`checked`,t)}syncFormValue(){this.formControl.setValue(this.currentChecked?this.value:null,!0,this.currentChecked?k:A)}willUpdate(e){e.has(`defaultChecked`)&&!this.dirty?this.applyChecked(this.defaultChecked):e.has(`value`)&&this.syncFormValue()}render(){let e=this.isDisabled,n=this.invalid||this.validation.shown,i=O(this),a=i&&this.label?this.label:``,o=[a&&`context`,this.description&&`description`].filter(Boolean).join(` `),s=d({base:!0,"base--checked":this.checked,"base--mixed":this.mixed,"base--disabled":e,"base--invalid":n});return r`
      <label part="base" class=${s}>
        <span class="box">
          <input
            id="control"
            part="control"
            class="control"
            type="checkbox"
            role=${h(this.controlRole)}
            .checked=${v(this.checked)}
            .indeterminate=${this.mixed}
            aria-label=${h(!i&&this.label?this.label:void 0)}
            aria-describedby=${h(o||void 0)}
            aria-invalid=${h(n?`true`:void 0)}
            ?disabled=${e}
            ?required=${this.required}
            @input=${this.handleInput}
            @change=${this.handleChange}
            @invalid=${this.validation.markInvalid}
          />
          ${this.renderIndicator()}
        </span>
        <span part="label" class="label" ?hidden=${!i}><slot></slot></span>
      </label>
      ${a?r`<span id="context" class="sr-only">${a}</span>`:t}
      ${this.description?r`<span id="description" class="sr-only">${this.description}</span>`:t}
    `}},u([c(`.control`)],j.prototype,`control`,void 0),u([s()],j.prototype,`formDisabled`,void 0),u([o({attribute:!1})],j.prototype,`checked`,null),u([o({type:Boolean,attribute:`checked`})],j.prototype,`defaultChecked`,void 0),u([o({type:String,reflect:!0})],j.prototype,`name`,void 0),u([o({type:String})],j.prototype,`value`,void 0),u([o({type:String})],j.prototype,`label`,void 0),u([o({type:String})],j.prototype,`description`,void 0),u([o({type:Boolean,reflect:!0})],j.prototype,`disabled`,void 0),u([o({type:Boolean,reflect:!0})],j.prototype,`required`,void 0),u([o({type:Boolean,reflect:!0})],j.prototype,`invalid`,void 0)})))()}var N;function P(){return(P=e((()=>{n(),x(),m(),N=a`
  :host {
    /* inline-flex：inline-block 會多出一行以繼承的行高計算的行框，高度隨外層字級改變 */
    display: inline-flex;
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none !important;
  }

  .base {
    display: inline-flex;
    align-items: flex-start;
    gap: var(--space-sm, 8px);
    /* 點擊目標高度至少 24px（WCAG 2.5.8），文字換行時指示圖形對齊第一行 */
    min-height: 24px;
    font-family: ${p};
    font-size: var(--text-sm, 0.875rem);
    line-height: 24px;
    color: var(--color-text-primary, #0f172a);
    cursor: pointer;
    transition: color var(--transition-theme, 200ms ease);
  }

  .base--disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* 指示圖形的外框：原生 input 透明地蓋在圖形上，點擊、焦點與驗證提示的位置都落在圖形上 */
  .box {
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    height: 24px;
  }

  .control {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: inherit;
  }

  .indicator {
    box-sizing: border-box;
    transition:
      background-color var(--transition-base, 150ms ease),
      border-color var(--transition-base, 150ms ease);
  }

  .control:focus-visible + .indicator {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  .label {
    min-width: 0;
    overflow-wrap: break-word;
  }

  .label[hidden] {
    display: none;
  }

  ${b}

  @media (prefers-reduced-motion: reduce) {
    .base,
    .indicator {
      transition: none;
    }
  }

  @media (forced-colors: active) {
    .control:focus-visible + .indicator {
      outline-color: CanvasText;
    }

    .base--disabled {
      opacity: 1;
      color: GrayText;
    }
  }
`})))()}export{M as i,P as n,j as r,N as t};