import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r,u as i,x as a}from"./iframe-DDTyaB8L.js";import{g as o,i as s,r as c,t as l,u,v as d}from"./decorate-cj9Z4MQQ.js";import{_ as f,b as p,g as m,s as h,u as g,x as _,y as v}from"./zh-tw-DO8j5cHf.js";import{r as y,t as b}from"./if-defined-BFa_Spqm.js";import{t as x}from"./icon-button-wLOIYdPb.js";var S;function C(){return(C=e((()=>{n(),S=a`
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
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-medium, 500);
    line-height: var(--leading-normal, 1.5);
    text-transform: uppercase;
    letter-spacing: 0.04em;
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
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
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
`})))()}function w(e){for(let t=e.closest(`fieldset`);t;t=t.parentElement?.closest(`fieldset`)??null)if(t.disabled&&!t.querySelector(`:scope > legend`)?.contains(e))return!0;return!1}var T,E,D,O;function k(){return(k=e((()=>{n(),v(),g(),u(),c(),b(),C(),x(),T=new Set([`aui-input`,`aui-output`,`aui-segmented`]),E=e=>customElements.get(e.localName)!==void 0,D=e=>e?.localName===`aui-input`,O=class extends i{static{this.styles=S}constructor(){super(),this.label=``,this.description=``,this.copyable=!1,this.clearable=!1,this.control=null,this.clearDisabled=!0,this.hasSlottedActions=!1,this.controlObserver=new MutationObserver(()=>this.syncClearDisabled()),this.handleDefaultSlotChange=e=>{this.linkControl(e.target.assignedElements({flatten:!0}))},this.handleActionsSlotChange=e=>{this.hasSlottedActions=e.target.assignedNodes().length>0},this.handleLabelClick=()=>{this.control?.focus()},this.handleCopy=e=>{let t=e.currentTarget;t.copyValue=this.control?.value??``,t.copy()},this.handleClear=()=>{let e=this.control;D(e)&&(e.clear(),e.focus())},new m(this)}connectedCallback(){super.connectedCallback(),this.control&&(this.observeControl(this.control),this.syncClearDisabled())}disconnectedCallback(){super.disconnectedCallback(),this.controlObserver.disconnect()}observeControl(e){let t={attributes:!0,attributeFilter:[`disabled`,`readonly`]};this.controlObserver.observe(e,t);for(let n=e.closest(`fieldset`);n;n=n.parentElement?.closest(`fieldset`)??null)this.controlObserver.observe(n,t);E(e)||customElements.whenDefined(e.localName).then(()=>{this.control===e&&this.syncClearDisabled()})}syncClearDisabled(){let e=this.control;this.clearDisabled=!D(e)||!E(e)||e.disabled||w(e)||e.readOnly}linkControl(e){let t=e.find(e=>T.has(e.localName))??null;if(t===this.control)return;let n=this.control;n&&(this.label&&n.label===this.label&&(n.label=``),this.description&&n.description===this.description&&(n.description=``)),this.controlObserver.disconnect(),this.control=t,t&&this.observeControl(t),this.syncClearDisabled()}willUpdate(){if(!this.hasUpdated){let e=[...this.children];this.hasSlottedActions=e.some(e=>e.slot===`actions`),this.linkControl(e.filter(e=>!e.slot))}}updated(e){let t=this.control;t&&(this.pushText(t,`label`,e),this.pushText(t,`description`,e))}pushText(e,t,n){if(!n.has(`control`)&&!n.has(t))return;let r=this[t],i=n.get(t);r?e[t]=r:i&&e[t]===i&&(e[t]=``)}render(){let e=this.control?`true`:void 0,n=!!this.label||this.copyable||this.clearable||this.hasSlottedActions,i=_(`field`,h),a=e=>f(e,{label:this.label??``}).trim(),o=a(p(this.copyLabel||i.copy,`label`,`prefix`,` `)),c=a(p(this.clearLabel||i.clearName,`label`,`prefix`,` `));return r`
      <div part="head" class=${s({field__head:!0,"field__head--empty":!n})}>
        ${this.label?r`
                <span
                  part="label"
                  class="field__label"
                  aria-hidden=${y(e)}
                  @click=${this.handleLabelClick}
                  >${this.label}</span
                >
              `:t}
        <div part="actions" class="field__actions">
          <slot name="actions" @slotchange=${this.handleActionsSlotChange}></slot>
          ${this.copyable?r`
                  <aui-icon-button
                    part="copy-button"
                    preset="copy"
                    action="custom"
                    label=${o}
                    success-tooltip=${this.copiedLabel||i.copied}
                    @click=${this.handleCopy}
                  ></aui-icon-button>
                `:t}
          ${this.clearable?r`
                  <aui-icon-button
                    part="clear-button"
                    preset="close"
                    tooltip=${this.clearLabel||i.clear}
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
                aria-hidden=${y(e)}
              >
                ${this.description}
              </div>
            `:t}
    `}},l([d({type:String})],O.prototype,`label`,void 0),l([d({type:String})],O.prototype,`description`,void 0),l([d({type:Boolean,reflect:!0})],O.prototype,`copyable`,void 0),l([d({type:Boolean,reflect:!0})],O.prototype,`clearable`,void 0),l([d({type:String,attribute:`copy-label`})],O.prototype,`copyLabel`,void 0),l([d({type:String,attribute:`copied-label`})],O.prototype,`copiedLabel`,void 0),l([d({type:String,attribute:`clear-label`})],O.prototype,`clearLabel`,void 0),l([o()],O.prototype,`control`,void 0),l([o()],O.prototype,`clearDisabled`,void 0),l([o()],O.prototype,`hasSlottedActions`,void 0),customElements.get(`aui-field`)||customElements.define(`aui-field`,O)})))()}function A(){return(A=e((()=>{k()})))()}export{A as t};