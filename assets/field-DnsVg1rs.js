import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r,u as i,x as a}from"./iframe-BVvImPCW.js";import{d as o,l as s,r as c,t as l}from"./decorate-Hz3j9n3L.js";import{a as u,i as d,n as f,r as p}from"./fonts-BsLf-pCp.js";import{S as m,_ as h,b as g,s as _,u as v,v as y,x as b}from"./zh-tw-COcAlhh3.js";import{r as x,t as S}from"./if-defined-DytlbE_z.js";import{t as C}from"./icon-button-DIy40qdA.js";var w;function T(){return(T=e((()=>{n(),p(),w=a`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 標題列：左側標題、右側快捷操作鈕 ─── */
  .field__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm, 8px);
    min-height: 32px; /* 保持包含操作鈕時高度一致，避免晃動 */
    margin-bottom: var(--space-xs, 4px);
  }

  .field__head--empty {
    display: none;
  }

  .field__label {
    display: block;
    min-width: 0;
    font-family: ${f};
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-medium, 500);
    line-height: var(--leading-normal, 1.5);
    text-transform: var(--aui-field-label-text-transform, uppercase);
    letter-spacing: var(--aui-field-label-letter-spacing, 0.04em);
    color: var(--color-text-secondary, #475569);
    overflow-wrap: break-word;
    transition: color var(--transition-theme, 200ms ease);
  }

  .field__actions {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: var(--space-xs, 4px);
    margin-left: auto;
  }

  /* ─── 次要描述 ─── */
  .field__description {
    margin-top: var(--space-xs, 4px);
    font-family: ${f};
    font-size: var(--text-xs, 0.75rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    overflow-wrap: break-word;
    transition: color var(--transition-theme, 200ms ease);
  }

  @media (prefers-reduced-motion: reduce) {
    .field__label,
    .field__description {
      transition: none;
    }
  }
`})))()}function E(e){for(let t=e.closest(`fieldset`);t;t=t.parentElement?.closest(`fieldset`)??null)if(t.disabled&&!t.querySelector(`:scope > legend`)?.contains(e))return!0;return!1}var D,O,k,A,j;function M(){return(M=e((()=>{n(),g(),v(),c(),d(),S(),T(),C(),D=new Set([`aui-input`,`aui-output`,`aui-segmented`,`aui-switch`,`aui-checkbox`,`aui-select`]),O=new Set([`aui-switch`,`aui-checkbox`]),k=e=>customElements.get(e.localName)!==void 0,A=e=>e?.localName===`aui-input`,j=class extends i{static{this.styles=w}constructor(){super(),this.label=``,this.description=``,this.copyable=!1,this.clearable=!1,this.control=null,this.clearDisabled=!0,this.hasSlottedActions=!1,this.controlObserver=new MutationObserver(()=>this.syncClearDisabled()),this.handleDefaultSlotChange=e=>{this.linkControl(e.target.assignedElements({flatten:!0}))},this.handleActionsSlotChange=e=>{this.hasSlottedActions=e.target.assignedNodes().length>0},this.handleLabelClick=()=>{this.control?.focus()},this.handleCopy=e=>{let t=e.currentTarget;t.copyValue=this.control?.value??``,t.copy()},this.handleClear=()=>{let e=this.control;A(e)&&(e.clear(),e.focus())},new h(this)}connectedCallback(){super.connectedCallback(),this.control&&(this.observeControl(this.control),this.syncClearDisabled())}disconnectedCallback(){super.disconnectedCallback(),this.controlObserver.disconnect()}observeControl(e){let t={attributes:!0,attributeFilter:[`disabled`,`readonly`]};this.controlObserver.observe(e,t);for(let n=e.closest(`fieldset`);n;n=n.parentElement?.closest(`fieldset`)??null)this.controlObserver.observe(n,t);k(e)||customElements.whenDefined(e.localName).then(()=>{this.control===e&&this.syncClearDisabled()})}syncClearDisabled(){let e=this.control;this.clearDisabled=!A(e)||!k(e)||e.disabled||E(e)||e.readOnly}linkControl(e){let t=e.find(e=>D.has(e.localName))??null;if(t===this.control)return;let n=this.control;n&&(this.label&&n.label===this.label&&(n.label=``),this.description&&n.description===this.description&&(n.description=``)),this.controlObserver.disconnect(),this.control=t,t&&this.observeControl(t),this.syncClearDisabled()}willUpdate(){if(!this.hasUpdated){let e=[...this.children];this.hasSlottedActions=e.some(e=>e.slot===`actions`),this.linkControl(e.filter(e=>!e.slot))}}updated(e){let t=this.control;t&&(this.pushText(t,`label`,e),this.pushText(t,`description`,e))}pushText(e,t,n){if(!n.has(`control`)&&!n.has(t))return;let r=this[t],i=n.get(t);r?e[t]=r:i&&e[t]===i&&(e[t]=``)}render(){let e=this.control?`true`:void 0,n=this.copyable&&![...this.children].some(e=>O.has(e.localName)),i=!!this.label||n||this.clearable||this.hasSlottedActions,a=m(`field`,_),o=e=>y(e,{label:this.label??``}).trim(),s=o(b(this.copyLabel||a.copy,`label`,`prefix`,` `)),c=o(b(this.clearLabel||a.clearName,`label`,`prefix`,` `));return r`
      <div part="head" class=${u({field__head:!0,"field__head--empty":!i})}>
        ${this.label?r`
                <span
                  part="label"
                  class="field__label"
                  aria-hidden=${x(e)}
                  @click=${this.handleLabelClick}
                  >${this.label}</span
                >
              `:t}
        <div part="actions" class="field__actions">
          <slot name="actions" @slotchange=${this.handleActionsSlotChange}></slot>
          ${n?r`
                  <aui-icon-button
                    part="copy-button"
                    preset="copy"
                    action="custom"
                    label=${s}
                    success-tooltip=${this.copiedLabel||a.copied}
                    @click=${this.handleCopy}
                  ></aui-icon-button>
                `:t}
          ${this.clearable?r`
                  <aui-icon-button
                    part="clear-button"
                    preset="close"
                    tooltip=${this.clearLabel||a.clear}
                    label=${c}
                    ?disabled=${this.clearDisabled}
                    @click=${this.handleClear}
                  ></aui-icon-button>
                `:t}
        </div>
      </div>
      <slot @slotchange=${this.handleDefaultSlotChange}></slot>
      ${this.description?r`
              <div
                part="description"
                class="field__description"
                aria-hidden=${x(e)}
              >
                ${this.description}
              </div>
            `:t}
    `}},l([o({type:String})],j.prototype,`label`,void 0),l([o({type:String})],j.prototype,`description`,void 0),l([o({type:Boolean,reflect:!0})],j.prototype,`copyable`,void 0),l([o({type:Boolean,reflect:!0})],j.prototype,`clearable`,void 0),l([o({type:String,attribute:`copy-label`})],j.prototype,`copyLabel`,void 0),l([o({type:String,attribute:`copied-label`})],j.prototype,`copiedLabel`,void 0),l([o({type:String,attribute:`clear-label`})],j.prototype,`clearLabel`,void 0),l([s()],j.prototype,`control`,void 0),l([s()],j.prototype,`clearDisabled`,void 0),l([s()],j.prototype,`hasSlottedActions`,void 0),customElements.get(`aui-field`)||customElements.define(`aui-field`,j)})))()}function N(){return(N=e((()=>{M()})))()}export{N as t};