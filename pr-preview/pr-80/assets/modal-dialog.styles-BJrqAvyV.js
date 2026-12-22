import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,f as n,l as r,m as i,u as a,x as o}from"./iframe-DDTyaB8L.js";import{g as s,i as c,p as l,r as u,t as d,u as f,v as p}from"./decorate-cj9Z4MQQ.js";import{T as m,g as h,i as g,u as _,x as v,y}from"./zh-tw-DO8j5cHf.js";import{r as b,t as x}from"./if-defined-BFa_Spqm.js";import{r as S}from"./focus-return-mNb4P9Zp.js";import{a as C,c as w,r as T,t as E}from"./top-layer-D4DreSgU.js";import{n as D}from"./transition-B26OPL0B.js";var O;function k(){return(k=e((()=>{O={fromAttribute:e=>e!==`false`,toAttribute:e=>e?null:`false`}})))()}function A(){let e=document.documentElement;if(j.count===0){let t=window.innerWidth-e.clientWidth,n=getComputedStyle(e).scrollbarGutter.includes(`stable`);if(j.saved={overflow:e.style.overflow,paddingRight:e.style.paddingRight},t>0&&!n){let n=parseFloat(getComputedStyle(e).paddingRight)||0;e.style.paddingRight=`${n+t}px`}e.style.overflow=`hidden`}j.count++;let t=!1;return()=>{t||(t=!0,j.count=Math.max(0,j.count-1),j.count===0&&j.saved&&(e.style.overflow=j.saved.overflow,e.style.paddingRight=j.saved.paddingRight,j.saved=null))}}var j;function M(){return(M=e((()=>{j=m(`scroll-lock@1`,()=>({count:0,saved:null}))})))()}function N(e,t){let n=e;for(;n;){if(n===t)return!0;n=n.parentNode??(n instanceof ShadowRoot?n.host:null)}return!1}var P,F,I;function L(){return(L=e((()=>{r(),y(),_(),f(),u(),x(),k(),M(),C(),P=`aui-modal, aui-drawer, aui-alert`,F=Symbol.for(`aui.modal-dialog.force-close`),I=class extends a{constructor(){super(),this.open=!1,this.heading=``,this.label=``,this.description=``,this.closeOnEscape=!0,this.closeOnBackdrop=!0,this.noCloseButton=!1,this.isLeaving=!1,this.hasHeaderSlot=!1,this.hasFooterSlot=!1,this.isShown=!1,this.transitionId=0,this.transitionSettled=Promise.resolve(),this.settleTransition=()=>{},this.pendingReason=`api`,this.hidingReason=`api`,this.pointerDownOnBackdrop=!1,this.releaseScroll=null,this.restoreFocus=null,this.popLayer=null,this.handleCancel=e=>{e.preventDefault(),this.closeOnEscape&&this.requestClose(`escape`)},this.handleNativeClose=()=>{if(this.dialog.open||!this.isShown&&!this.open)return;this.beginTransition();let e=this.isShown;this.isShown=!1,this.isLeaving=!1,this.open=!1,e&&this.dispatchHide(`escape`,{cancelable:!1}),this.closeNestedDialogs(),this.releaseResources({restoreFocus:!0}),this.dispatchAfterHide(`escape`),this.settleTransition()},this.handlePointerDown=e=>{this.pointerDownOnBackdrop=e.target===this.dialog},this.handleClick=e=>{let t=this.pointerDownOnBackdrop&&e.target===this.dialog;this.pointerDownOnBackdrop=!1,t&&this.closeOnBackdrop&&this.requestClose(`backdrop`)},this.handleCloseButton=()=>{this.requestClose(`close-button`)},this.handleSlotChange=e=>{let t=e.target,n=t.assignedNodes({flatten:!0}).length>0;t.name===`header`?this.hasHeaderSlot=n:t.name===`footer`&&(this.hasFooterSlot=n)},new h(this)}async show(){this.open=!0,await this.transitionEnd()}async hide(){this.requestClose(`api`),await this.transitionEnd()}async transitionEnd(){if(!this.isConnected)return;let e=!1;for(;!e;)e=await this.updateComplete;await this.transitionSettled}beginTransition(){return this.settleTransition(),this.transitionSettled=new Promise(e=>this.settleTransition=e),++this.transitionId}disconnectedCallback(){super.disconnectedCallback(),this[F]()}[F](){if(!this.isShown&&!this.dialog?.open)return;let e=this.isShown,t=e?this.pendingReason:this.hidingReason;this.pendingReason=`api`,this.beginTransition(),this.isShown=!1,this.isLeaving=!1,this.open=!1,this.dialog.close(),this.releaseResources({restoreFocus:!1}),e&&this.dispatchHide(t,{cancelable:!1}),this.dispatchAfterHide(t),this.settleTransition()}closeNestedDialogs(){for(let e of T().reverse())e!==this&&N(e,this)&&e[F]?.()}requestClose(e){this.open&&=(this.pendingReason=e,!1)}willUpdate(e){if(super.willUpdate(e),!this.hasUpdated){let e=[...this.children].map(e=>e.slot);this.hasHeaderSlot=e.includes(`header`),this.hasFooterSlot=e.includes(`footer`)}if(!e.has(`open`))return;let t=this.pendingReason;this.pendingReason=`api`,!this.open&&this.isShown?this.startHide(t):this.open&&!this.isShown&&this.dialog?.open&&this.startShow()}updated(e){super.updated(e),e.has(`open`)&&this.open&&!this.isShown&&this.startShow()}startShow(){if(!this.isConnected){this.open=!1;return}let e=new CustomEvent(`aui-show`,{bubbles:!0,composed:!0,cancelable:!0});if(this.dispatchEvent(e),e.defaultPrevented||!this.isConnected){this.open=!1;return}let t=this.dialog.open;if(t)this.dispatchAfterHide(this.hidingReason);else{let e=S(),t=A();try{this.dialog.showModal()}catch(e){throw t(),this.open=!1,e}this.restoreFocus=e,this.releaseScroll=t,this.popLayer=w(this)}let n=this.beginTransition();this.isShown=!0,t||this.applyInitialFocus(n),this.isLeaving=!1,this.updateComplete.then(()=>{window.setTimeout(()=>{n===this.transitionId&&(this.dispatchEvent(new CustomEvent(`aui-after-show`,{bubbles:!0,composed:!0})),this.settleTransition())},D(this.panel))})}startHide(e){if(!this.dispatchHide(e,{cancelable:!0})){this.open=!0;return}let t=this.beginTransition();this.isShown=!1,this.isLeaving=!0,this.hidingReason=e,this.closeNestedDialogs(),this.updateComplete.then(()=>{window.setTimeout(()=>{t===this.transitionId&&(this.dialog.close(),this.isLeaving=!1,this.releaseResources({restoreFocus:!0}),this.dispatchAfterHide(e),this.settleTransition())},D(this.panel))})}applyInitialFocus(e){let t=[...this.querySelectorAll(`[autofocus]`)].find(e=>e.closest(P)===this);if(!t){this.panel.focus();return}if(t.focus(),t.matches(`:focus-within`))return;this.panel.focus();let n=t.updateComplete;n&&n.then(()=>{e===this.transitionId&&this.isShown&&t.focus()})}releaseResources({restoreFocus:e}){this.popLayer?.(),this.releaseScroll?.(),e&&this.restoreFocus?.(),this.popLayer=this.releaseScroll=this.restoreFocus=null}dispatchHide(e,{cancelable:t}){return this.dispatchEvent(new CustomEvent(`aui-hide`,{detail:{reason:e},bubbles:!0,composed:!0,cancelable:t}))}dispatchAfterHide(e){this.dispatchEvent(new CustomEvent(`aui-after-hide`,{detail:{reason:e},bubbles:!0,composed:!0}))}renderDialog({prefix:e,panelClass:t,role:r}){let a=!!this.heading||this.hasHeaderSlot,o=!this.heading&&this.label?this.label:void 0;return i`
      <dialog
        part="dialog"
        class=${c({[e]:!0,[`${e}--leaving`]:this.isLeaving})}
        aria-labelledby=${b(this.heading?`title`:void 0)}
        aria-label=${b(o)}
        aria-describedby=${b(this.description?`description`:void 0)}
        role=${b(r)}
        @cancel=${this.handleCancel}
        @close=${this.handleNativeClose}
        @pointerdown=${this.handlePointerDown}
        @click=${this.handleClick}
      >
        <div part="panel" class="${e}__panel ${t}" tabindex="-1">
          <div
            part="header"
            class=${c({[`${e}__header`]:!0,[`${e}__header--empty`]:!a})}
          >
            ${this.heading?i`<h2 part="title" id="title" class="${e}__title">${this.heading}</h2>`:n}
            <slot name="header" @slotchange=${this.handleSlotChange}></slot>
            ${this.renderCloseButton(`${e}__close`)}
          </div>
          <div part="body" class="${e}__body">
            <slot></slot>
          </div>
          <div
            part="footer"
            class=${c({[`${e}__footer`]:!0,[`${e}__footer--empty`]:!this.hasFooterSlot})}
          >
            <slot name="footer" @slotchange=${this.handleSlotChange}></slot>
          </div>
        </div>
        <slot name=${E}></slot>
        ${this.renderDescription()}
      </dialog>
    `}renderCloseButton(e){return this.noCloseButton?n:i`
      <button
        part="close-button"
        class=${e}
        type="button"
        aria-label=${this.closeLabel||v(`dialog`,g).close}
        @click=${this.handleCloseButton}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `}renderDescription(){return this.description?i`<span id="description" hidden>${this.description}</span>`:n}},d([l(`dialog`)],I.prototype,`dialog`,void 0),d([l(`[part="panel"]`)],I.prototype,`panel`,void 0),d([p({type:Boolean,reflect:!0})],I.prototype,`open`,void 0),d([p({type:String})],I.prototype,`heading`,void 0),d([p({type:String})],I.prototype,`label`,void 0),d([p({type:String})],I.prototype,`description`,void 0),d([p({attribute:`close-on-escape`,converter:O})],I.prototype,`closeOnEscape`,void 0),d([p({attribute:`close-on-backdrop`,converter:O})],I.prototype,`closeOnBackdrop`,void 0),d([p({type:Boolean,attribute:`no-close-button`})],I.prototype,`noCloseButton`,void 0),d([p({type:String,attribute:`close-label`})],I.prototype,`closeLabel`,void 0),d([s()],I.prototype,`isLeaving`,void 0),d([s()],I.prototype,`hasHeaderSlot`,void 0),d([s()],I.prototype,`hasFooterSlot`,void 0)})))()}function R(e){let n=t(e);return o`
    :host {
      display: contents;
    }

    /*
     * ─── dialog：撐滿整個視窗的透明層 ───
     * 點擊面板以外的區域即為點擊遮罩（事件目標皆為 dialog 本身）
     */
    .${n} {
      box-sizing: border-box;
      position: fixed;
      inset: 0;
      width: 100%;
      max-width: none;
      height: 100%;
      max-height: none;
      margin: 0;
      color: inherit;
      background: transparent;
      border: 0;
      overflow: hidden;
    }

    /*
     * 進場以 @starting-style 定義起始狀態：showModal() 讓 dialog 從 display: none 開始渲染時，
     * 瀏覽器自動從起始樣式轉場到一般樣式，不需要 JS 延後一幀切換 class。
     * 退場則由元件加上 --leaving，轉場結束後才 close()。
     */

    /* ─── 遮罩：淡入淡出 ─── */
    .${n}::backdrop {
      background: var(--color-backdrop, rgb(15 23 42 / 65%));
      opacity: 1;
    }

    .${n}--leaving::backdrop {
      opacity: 0;
    }

    @starting-style {
      .${n}[open]::backdrop {
        opacity: 0;
      }
    }

    /* ─── 面板 ─── */
    .${n}__panel {
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      font-family: var(
        --font-ui,
        'Inter',
        system-ui,
        -apple-system,
        'Segoe UI',
        Roboto,
        sans-serif
      );
      color: var(--color-text-primary, #0f172a);
      background: var(--color-base, #ffffff);
      overflow: hidden;
      outline: none;
      transform: none;
    }

    /* ─── 頁首 ─── */
    .${n}__header {
      display: flex;
      flex: none;
      align-items: center;
      gap: var(--space-sm, 8px);
      border-bottom: 1px solid var(--color-border, #e2e8f0);
    }

    .${n}__title {
      flex: 1;
      min-width: 0;
      margin: 0;
      font-weight: var(--weight-semibold, 600);
      line-height: var(--leading-snug, 1.375);
      color: var(--color-text-primary, #0f172a);
      overflow-wrap: break-word;
    }

    .${n}__close {
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      margin: 0 calc(var(--space-xs, 4px) * -1) 0 auto;
      padding: 0;
      color: var(--color-text-secondary, #475569);
      background: transparent;
      border: 0;
      border-radius: var(--radius-sm, 6px);
      cursor: pointer;
      transition:
        background-color var(--transition-base, 150ms ease),
        color var(--transition-base, 150ms ease);
    }

    .${n}__close:hover {
      color: var(--color-text-primary, #0f172a);
      background: var(--color-surface, #f1f5f9);
    }

    .${n}__close:focus-visible {
      outline: 2px solid var(--color-brand-500, #1b6ca8);
      outline-offset: 2px;
    }

    .${n}__close svg {
      width: 18px;
      height: 18px;
    }

    /* ─── 內容 ─── */
    .${n}__body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      font-size: var(--text-sm, 0.875rem);
      line-height: var(--leading-normal, 1.5);
      color: var(--color-text-secondary, #475569);
      overflow-wrap: break-word;
    }

    /* ─── 頁尾 ─── */
    .${n}__footer {
      display: flex;
      flex: none;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-sm, 8px);
      padding: var(--space-md, 16px) var(--space-lg, 24px);
      background: var(--color-surface, #f1f5f9);
      border-top: 1px solid var(--color-border, #e2e8f0);
    }

    /* 沒有內容的頁首與頁尾不顯示（須寫在頁首 / 頁尾的規則之後才能覆蓋 display） */
    .${n}__header--empty, .${n}__footer--empty {
      display: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .${n}__close {
        transition: none;
      }
    }
  `}function z(){return(z=e((()=>{r()})))()}export{O as a,L as i,z as n,k as o,I as r,R as t};