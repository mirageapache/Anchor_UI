import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r,u as i,x as a}from"./iframe-DadvVdGs.js";import{d as o,r as s,t as c}from"./decorate-DWUboQJi.js";import{a as l,i as u,r as d,t as f}from"./fonts-C12n8JM9.js";import{C as p,S as m,_ as h,b as g,m as _,u as v}from"./zh-tw-COcAlhh3.js";import{r as y,t as b}from"./if-defined-7smCGSdv.js";import{n as x,t as S}from"./sr-only-UlTIiMsc.js";import{n as C,t as w}from"./status-icons-DWheSwXr.js";var T;function E(){return(E=e((()=>{n(),S(),d(),T=a`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 結果框：預設（成功）為翠綠底與 4px 左側語意邊條 ─── */
  .output {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-height: 3.5rem;
    padding: 12px 16px;
    background: var(--color-output-bg, #f0fdf4);
    border: 1px solid var(--color-success-border, color-mix(in srgb, #10b981 28%, transparent));
    border-left: 4px solid var(--color-success, #10b981);
    border-radius: var(--radius-md, 8px);
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-theme, 200ms ease);
  }

  .output--warning {
    background: var(--color-warning-bg, #fffbeb);
    border-color: var(--color-warning-border, color-mix(in srgb, #f59e0b 30%, transparent));
    border-left-color: var(--color-warning, #f59e0b);
  }

  .output--error {
    background: var(--color-error-bg, #fef2f2);
    border-color: var(--color-danger-border, color-mix(in srgb, #ef4444 25%, transparent));
    border-left-color: var(--color-danger, #ef4444);
  }

  .output--none {
    background: var(--color-surface, #f1f5f9);
    border-color: var(--color-neutral-border, color-mix(in srgb, #64748b 22%, transparent));
    border-left-color: var(--color-neutral, #64748b);
  }

  /* 圖示與文字：圖示對齊第一行文字，多行時不會垂直置中到整段中間 */
  .output__body {
    display: flex;
    flex: 1;
    align-items: flex-start;
    gap: var(--space-sm, 8px);
    min-width: 0;
    font-family: ${f};
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-success-text, #047857);
    transition: color var(--transition-theme, 200ms ease);
  }

  .output--warning .output__body {
    color: var(--color-warning-text, #92400e);
  }

  .output--error .output__body {
    color: var(--color-danger-text, #b91c1c);
  }

  .output--none .output__body {
    color: var(--color-text-primary, #0f172a);
  }

  .output--empty .output__body {
    color: var(--color-output-placeholder, #64748b);
  }

  .output--none.output--empty .output__body {
    color: var(--color-text-secondary, #475569);
  }

  /* 狀態圖示：讓成功／錯誤不只依賴顏色傳達（WCAG 1.4.1） */
  .output__icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    height: calc(var(--leading-normal, 1.5) * 1em);
  }

  .output__icon svg {
    width: 16px;
    height: 16px;
  }

  /*
   * 長文字防護：保留換行與空白；優先於空白處換行，放不下的長字串（Hash、Base64、URL）
   * 才於任意位置斷開，不產生橫向溢位。不使用 word-break: break-all，以免一般文字被從字中拆開。
   */
  .output__text {
    flex: 1;
    min-width: 0;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  ${x}

  @media (prefers-reduced-motion: reduce) {
    .output,
    .output__body {
      transition: none;
    }
  }
`})))()}var D,O;function k(){return(k=e((()=>{n(),g(),v(),s(),u(),b(),E(),C(),D=new Set([`success`,`warning`,`error`,`none`]),O=class extends i{static{this.styles=T}constructor(){super(),this.value=``,this.status=`success`,this.statusLabel=``,this.placeholder=``,this.label=``,this.description=``,new h(this)}statusPrefix(e){return this.statusLabel?`${this.statusLabel} `:e===`none`?``:p(m(`status`,_),e)}renderPrefix(e){let n=this.statusPrefix(e);return n?r`<span class="sr-only">${n}</span>`:t}render(){let e=this.value!==``,n=D.has(this.status)?this.status:`success`;return r`
      <div
        part="base"
        class=${l({output:!0,[`output--${n}`]:(e||n===`none`)&&n!==`success`,"output--empty":!e})}
        role="status"
        aria-label=${y(this.label||void 0)}
        aria-describedby=${y(this.description?`description`:void 0)}
      >
        <div class="output__body">
          ${e?r`
                  ${n===`none`?t:r`<span part="icon" class="output__icon" aria-hidden="true">
                          ${w[n]}
                        </span>`}
                  ${this.renderPrefix(n)}
                `:t}
          <span part="text" class="output__text">${e?this.value:this.placeholder}</span>
        </div>
      </div>
      ${this.description?r`<span id="description" class="sr-only">${this.description}</span>`:t}
    `}},c([o({type:String})],O.prototype,`value`,void 0),c([o({type:String,reflect:!0})],O.prototype,`status`,void 0),c([o({type:String,attribute:`status-label`})],O.prototype,`statusLabel`,void 0),c([o({type:String})],O.prototype,`placeholder`,void 0),c([o({type:String})],O.prototype,`label`,void 0),c([o({type:String})],O.prototype,`description`,void 0),customElements.get(`aui-output`)||customElements.define(`aui-output`,O)})))()}function A(){return(A=e((()=>{k()})))()}export{A as t};