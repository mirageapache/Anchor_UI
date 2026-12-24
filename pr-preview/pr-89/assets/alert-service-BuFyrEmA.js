import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,g as n,l as r,m as i,u as a,x as o}from"./iframe-DadvVdGs.js";import{d as s,o as c,r as l,t as u}from"./decorate-DWUboQJi.js";import{a as d,i as f}from"./fonts-C12n8JM9.js";import{C as p,S as m,_ as h,b as g,m as _,t as v,u as y}from"./zh-tw-COcAlhh3.js";import{a as b,o as x}from"./modal-dialog.styles-B2mM7ocv.js";import{n as S,t as C}from"./pausable-timer-Ba_wIfiM.js";import{t as w}from"./button-D2Ixa-ZR.js";import{t as T}from"./input-ERDMEHCM.js";import{t as E}from"./modal-1RBYjANp.js";var D;function O(){return(O=e((()=>{r(),D=o`
  :host {
    display: contents;
  }

  /* ─── 以 Modal 為外框：較窄、置中、無頁首頁尾 ─── */
  aui-modal::part(panel) {
    max-width: 440px;
  }

  aui-modal::part(body) {
    padding: var(--space-xl, 40px) var(--space-lg, 24px);
    text-align: center;
  }

  /* ─── 狀態圖示（SweetAlert2 風格：圓環與符號依序描繪） ─── */
  .alert__icon {
    display: block;
    width: 64px;
    height: 64px;
    margin: 0 auto var(--space-md, 16px);
    animation: alert-icon-bounce 300ms cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .alert__icon--success {
    color: var(--color-success, #10b981);
  }

  .alert__icon--error {
    color: var(--color-danger, #ef4444);
  }

  .alert__icon--warning {
    color: var(--color-warning, #f59e0b);
  }

  .alert__icon--info {
    color: var(--color-info, #0284c7);
  }

  .alert__icon svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  /* pathLength="1" 讓描繪動畫不必依賴實際路徑長度 */
  .alert__ring,
  .alert__glyph {
    stroke-dasharray: 1;
    stroke-dashoffset: 0;
  }

  .alert__ring {
    animation: alert-draw 400ms ease-out both;
  }

  .alert__glyph {
    animation: alert-draw 300ms ease-out 250ms both;
  }

  /* ─── 文字 ─── */
  .alert__title {
    margin: 0 0 var(--space-xs, 4px);
    font-size: var(--text-xl, 1.25rem);
    font-weight: var(--weight-bold, 700);
    line-height: var(--leading-snug, 1.375);
    color: var(--color-text-primary, #0f172a);
    overflow-wrap: break-word;
  }

  .alert__message {
    margin: 0 0 var(--space-lg, 24px);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    white-space: pre-line;
    overflow-wrap: break-word;
  }

  .alert__message--empty {
    display: none;
  }

  .alert__input {
    margin-bottom: var(--space-lg, 24px);
    text-align: start;
  }

  .alert__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm, 8px);
  }

  @keyframes alert-icon-bounce {
    0% {
      opacity: 0;
      transform: scale(0.3);
    }
    70% {
      transform: scale(1.1);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes alert-draw {
    from {
      stroke-dashoffset: 1;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  /* ─── 無障礙動態降級：直接顯示完成狀態 ─── */
  @media (prefers-reduced-motion: reduce) {
    .alert__icon,
    .alert__ring,
    .alert__glyph {
      animation: none;
    }
  }
`})))()}var k,A,j;function M(){return(M=e((()=>{r(),g(),y(),l(),f(),O(),x(),S(),w(),T(),E(),k={success:n`<path class="alert__glyph" pathLength="1" d="M15 27 L23 35 L38 19"></path>`,error:n`<path class="alert__glyph" pathLength="1" d="M18 18 L34 34 M34 18 L18 34"></path>`,warning:n`<path class="alert__glyph" pathLength="1" d="M26 14 V30 M26 37 V38"></path>`,info:n`<path class="alert__glyph" pathLength="1" d="M26 14 V15 M26 22 V38"></path>`},A={alert:`alertName`,confirm:`confirmName`,prompt:`promptName`},j=class extends a{static{this.styles=D}constructor(){super(),this.open=!1,this.mode=`alert`,this.heading=``,this.message=``,this.destructive=!1,this.inputValue=``,this.inputPlaceholder=``,this.inputLabel=``,this.closeOnBackdrop=!0,this.timer=0,this.decision=null,this.closingReason=null,this.autoClose=new C(()=>this.closeByTimer()),this.syncing=Promise.resolve(),this.handleModalHide=e=>{e.composedPath()[0]===this.modal&&(this.closingReason=e.detail.reason)},this.handleModalAfterHide=e=>{e.composedPath()[0]===this.modal&&(this.modal.open||(this.open=!1),this.reportResult(e.detail.reason))},this.handlePointerOver=e=>{this.isInPanel(e)?this.autoClose.pause():this.autoClose.resume()},this.handlePointerDown=e=>{this.isInPanel(e)&&this.autoClose.stop()},this.handleKeyDown=e=>{if(this.autoClose.stop(),e.key!==`Enter`||e.defaultPrevented)return;let t=e.composedPath();this.contentSlot&&t.includes(this.contentSlot)||(e.repeat?e.preventDefault():e.isComposing||e.keyCode===229||t[0]instanceof HTMLButtonElement||(!this.destructive||this.input&&t.includes(this.input))&&(e.preventDefault(),this.confirm()))},this.handleConfirmClick=()=>{this.confirm()},this.handleCancelClick=()=>{this.cancel()},new h(this),this.addEventListener(`aui-hide`,this.handleModalHide),this.addEventListener(`aui-after-hide`,this.handleModalAfterHide)}disconnectedCallback(){super.disconnectedCallback(),this.autoClose.stop()}async show(){this.open=!0,await this.transitionEnd()}async hide(){this.open=!1,await this.transitionEnd()}async transitionEnd(){if(!this.isConnected)return;let e=!1;for(;!e;)e=await this.updateComplete;let t=this.modal;t&&await(t.open?t.show():t.hide())}async getUpdateComplete(){let e=await super.getUpdateComplete();return await this.syncing,e&&!this.isUpdatePending}confirm(){this.open&&=(this.modal?.open&&(this.decision={confirmed:!0,value:this.mode===`prompt`?this.input?.value??``:``}),!1)}cancel(){this.open&&=(this.modal?.open&&(this.decision={confirmed:!1,reason:`cancel-button`}),!1)}updated(e){this.syncing=this.syncModal(e)}async syncModal(e){if(this.modal&&(e.has(`timer`)&&!e.has(`open`)&&this.open&&this.modal.open&&this.autoClose.start(this.timer),e.has(`open`))){if(this.open&&this.modal.open)this.decision=null;else if(this.open&&!this.modal.open){if(!this.isConnected){this.open=!1;return}this.closingReason===null&&(this.decision=null),this.input&&(this.input.value=this.inputValue),this.modal.open=!0,await this.modal.updateComplete,this.modal.open?this.autoClose.start(this.timer):this.open=!1}else!this.open&&this.modal.open&&(this.autoClose.stop(),this.decision??={confirmed:!1,reason:`api`},this.modal.open=!1,await this.modal.updateComplete,this.modal.open&&(this.decision=null,this.open=!0))}}reportResult(e){let t=this.decision??{confirmed:!1,reason:e===`escape`||e===`backdrop`?e:`api`};this.decision=null,this.closingReason=null,t.confirmed?this.dispatchEvent(new CustomEvent(`aui-confirm`,{detail:{value:t.value},bubbles:!0,composed:!0})):this.dispatchEvent(new CustomEvent(`aui-cancel`,{detail:{reason:t.reason},bubbles:!0,composed:!0}))}closeByTimer(){this.open&&this.modal.open&&(this.decision={confirmed:!1,reason:`timer`},this.open=!1)}isInPanel(e){return e.composedPath().some(e=>e instanceof HTMLElement&&e.getAttribute(`part`)===`panel`)}get accessibleName(){let e=m(`status`,_);return this.heading?this.icon?p(e,this.icon)+this.heading:this.heading:this.icon?e[this.icon]:m(`alert`,v)[A[this.mode]]}renderIcon(){return!this.icon||!k[this.icon]?t:i`
      <span part="icon" class="alert__icon alert__icon--${this.icon}" aria-hidden="true">
        <svg
          viewBox="0 0 52 52"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle class="alert__ring" pathLength="1" cx="26" cy="26" r="24"></circle>
          ${k[this.icon]}
        </svg>
      </span>
    `}render(){let e=this.mode!==`alert`,n=this.mode!==`prompt`&&!this.destructive,r=this.mode!==`prompt`&&this.destructive;return i`
      <aui-modal
        size="sm"
        dialog-role="alertdialog"
        no-close-button
        .label=${this.accessibleName}
        .description=${this.message}
        .closeOnBackdrop=${this.closeOnBackdrop}
        @keydown=${this.handleKeyDown}
        @pointerover=${this.handlePointerOver}
        @pointerdown=${this.handlePointerDown}
      >
        ${this.renderIcon()}
        ${this.heading?i`<h2 part="title" class="alert__title">${this.heading}</h2>`:t}
        <p
          part="message"
          class=${d({alert__message:!0,"alert__message--empty":!this.message})}
        >
          ${this.message}
        </p>
        <slot></slot>
        ${this.mode===`prompt`?i`
                <aui-input
                  part="input"
                  class="alert__input"
                  .value=${this.inputValue}
                  .placeholder=${this.inputPlaceholder}
                  .label=${this.inputLabel||this.heading||m(`alert`,v).promptName}
                  autofocus
                ></aui-input>
              `:t}
        <div part="actions" class="alert__actions">
          ${e?i`
                  <aui-button
                    part="cancel-button"
                    variant="ghost"
                    ?autofocus=${r}
                    @click=${this.handleCancelClick}
                    >${this.cancelText??m(`alert`,v).cancel}</aui-button
                  >
                `:t}
          <aui-button
            part="confirm-button"
            variant=${this.destructive?`danger`:`primary`}
            ?autofocus=${n}
            @click=${this.handleConfirmClick}
            >${this.confirmText??m(`alert`,v).confirm}</aui-button
          >
        </div>
      </aui-modal>
    `}},u([c(`aui-modal`)],j.prototype,`modal`,void 0),u([c(`aui-input`)],j.prototype,`input`,void 0),u([c(`slot:not([name])`)],j.prototype,`contentSlot`,void 0),u([s({type:Boolean,reflect:!0})],j.prototype,`open`,void 0),u([s({type:String,reflect:!0})],j.prototype,`mode`,void 0),u([s({type:String,reflect:!0})],j.prototype,`icon`,void 0),u([s({type:String})],j.prototype,`heading`,void 0),u([s({type:String})],j.prototype,`message`,void 0),u([s({type:String,attribute:`confirm-text`})],j.prototype,`confirmText`,void 0),u([s({type:String,attribute:`cancel-text`})],j.prototype,`cancelText`,void 0),u([s({type:Boolean,reflect:!0})],j.prototype,`destructive`,void 0),u([s({type:String,attribute:`input-value`})],j.prototype,`inputValue`,void 0),u([s({type:String,attribute:`input-placeholder`})],j.prototype,`inputPlaceholder`,void 0),u([s({type:String,attribute:`input-label`})],j.prototype,`inputLabel`,void 0),u([s({attribute:`close-on-backdrop`,converter:b})],j.prototype,`closeOnBackdrop`,void 0),u([s({type:Number})],j.prototype,`timer`,void 0),customElements.get(`aui-alert`)||customElements.define(`aui-alert`,j)})))()}function N(e,t){if(typeof document>`u`)return Promise.reject(Error(`AlertService 只能在瀏覽器端使用：請在事件處理或 afterNextRender 中呼叫`));let n=document.createElement(`aui-alert`);return n.mode=e,n.heading=t.title??``,n.message=t.message??``,t.icon&&(n.icon=t.icon),t.confirmText&&(n.confirmText=t.confirmText),t.cancelText&&(n.cancelText=t.cancelText),n.destructive=t.destructive??!1,n.closeOnBackdrop=t.closeOnBackdrop??!0,n.inputValue=t.defaultValue??``,n.inputPlaceholder=t.placeholder??``,n.inputLabel=t.inputLabel??``,n.timer=t.timer??0,new Promise(e=>{let t=!1,r=r=>{t||(t=!0,n.remove(),e(r))};n.addEventListener(`aui-confirm`,e=>{r({confirmed:!0,value:e.detail.value})}),n.addEventListener(`aui-cancel`,()=>r({confirmed:!1,value:``})),document.body.appendChild(n),n.open=!0,(async()=>{let e=!1;for(;!e;)e=await n.updateComplete;n.open||r({confirmed:!1,value:``})})()})}var P,F;function I(){return(I=e((()=>{M(),P=e=>typeof e==`string`?{message:e}:e,F={async alert(e){await N(`alert`,P(e))},async confirm(e){return(await N(`confirm`,P(e))).confirmed},async prompt(e){let t=await N(`prompt`,P(e));return t.confirmed?t.value:null}}})))()}export{I as n,M as r,F as t};