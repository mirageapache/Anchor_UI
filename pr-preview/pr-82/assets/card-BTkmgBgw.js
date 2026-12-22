import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r,u as i,x as a}from"./iframe-CD-SqtWz.js";import{i as o,r as s,t as c,u as l,v as u}from"./decorate-Dw-p5mbC.js";import{r as d,t as f}from"./if-defined-9H56ViF7.js";import{n as p,t as m}from"./safe-href-BAYNB5fR.js";import{n as h,r as g,t as _}from"./heading-Ch7ESALs.js";import{n as v,r as y,t as b}from"./slot-BJQ-qazC.js";import{r as x,t as S}from"./style-map-CxfcRWjV.js";var C;function w(){return(w=e((()=>{n(),C=a`
  :host {
    display: block;
    /* 作為 grid / flex 項目時允許縮小，避免超長字串撐破欄寬 */
    min-width: 0;
  }

  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  /* ─── 卡片本體 ─── */
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    height: 100%;
    min-width: 0;
    padding: var(--space-ms, 12px) 18px;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    color: inherit;
    text-decoration: none;
    background-color: var(--color-base, #ffffff);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-lg, 12px);
    transition:
      border-color var(--transition-base, 150ms ease),
      box-shadow var(--transition-base, 150ms ease),
      transform var(--transition-base, 150ms ease);
  }

  /* ─── 精選外框 ─── */
  .card--featured {
    border-color: color-mix(
      in srgb,
      var(--color-accent, #f59e0b) 45%,
      var(--color-border, #e2e8f0)
    );
  }

  /* ─── 連結卡片的互動回饋 ─── */
  .card--link {
    cursor: pointer;
  }

  .card--link:hover {
    border-color: var(--color-brand-600, #0f4c81);
    box-shadow: 0 6px 20px -4px color-mix(in srgb, var(--color-brand-600, #0f4c81) 12%, transparent);
    transform: translateY(-2px);
  }

  /* 精選卡片懸停時保留琥珀色外框（加深為實色），不被品牌色蓋過 */
  .card--featured.card--link:hover {
    border-color: var(--color-accent, #f59e0b);
  }

  .card--link:active {
    transform: translateY(0);
  }

  .card--link:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  /* ─── heading slot 中的連結：點擊範圍延伸到整張卡片（stretched link） ─── */
  /* 顏色與底線可由頁面樣式覆寫；焦點框改畫在 ::after（整張卡片），頁面全域的 :focus-visible 樣式不套用在文字上
     （頁面樣式的優先順序高於 shadow 內的一般宣告，!important 時則相反） */
  .card--stretched slot[name='heading']::slotted(a) {
    color: inherit;
    text-decoration: none;
    outline: none !important;
    box-shadow: none !important;
  }

  /* 覆蓋整張卡片（含外框），焦點框畫在這裡，與 href 卡片的焦點框一致 */
  .card--stretched slot[name='heading']::slotted(a)::after {
    position: absolute;
    inset: -1px;
    content: '';
    border-radius: var(--radius-lg, 12px);
  }

  .card--stretched slot[name='heading']::slotted(a:focus-visible)::after {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  /* ─── 圖示：左側圖示、右側內容 ─── */
  .card--icon {
    flex-direction: row;
    gap: var(--space-ms, 12px);
  }

  .card__icon {
    display: flex;
    flex: 0 0 auto;
    align-self: flex-start;
    color: var(--color-brand-text, #0f4c81);
  }

  .card__body {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-width: 0;
  }

  /* ─── 標題列 ─── */
  .card__header {
    display: flex;
    align-items: center;
    gap: var(--space-sm, 8px);
    min-width: 0;
  }

  .card__name {
    flex: 1 1 auto;
    min-width: 0;
    margin: 0;
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-bold, 700);
    line-height: var(--leading-snug, 1.375);
    color: var(--color-text-primary, #0f172a);
    overflow-wrap: anywhere;
    transition: color var(--transition-fast, 100ms ease);
  }

  /* 使用 brand-text（深色主題為亮色）確保懸停時仍符合對比 */
  .card--link:hover .card__name {
    color: var(--color-brand-text, #0f4c81);
  }

  .card__badge {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
  }

  .card__hot {
    padding: 1px 6px;
    font-family: var(--font-mono, 'JetBrains Mono', ui-monospace, 'SF Mono', 'Menlo', monospace);
    font-size: var(--text-2xs, 0.6875rem);
    font-weight: var(--weight-medium, 500);
    line-height: var(--leading-normal, 1.5);
    letter-spacing: 0.04em;
    color: var(--color-warning-text, #92400e);
    background-color: var(--color-warning-dim, rgba(245, 158, 11, 0.14));
    border: 1px solid var(--color-warning-border, rgba(245, 158, 11, 0.3));
    border-radius: var(--radius-sm, 6px);
  }

  /* ─── 簡介描述 ─── */
  .card__desc {
    margin: var(--space-xs, 4px) 0 var(--space-ms, 12px);
    font-size: var(--text-xs, 0.75rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    overflow-wrap: anywhere;
  }

  .card__desc--clamp {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: var(--_aui-card-lines, 2);
    line-clamp: var(--_aui-card-lines, 2);
    overflow: hidden;
  }

  /* ─── 標籤群：貼齊卡片底部，同一列卡片的標籤位置一致 ─── */
  .card__tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs, 4px);
    margin-top: auto;
  }

  /* 沒有簡介時，標籤群與名稱之間仍保留間距 */
  .card__desc[hidden] + .card__tags {
    padding-top: var(--space-ms, 12px);
  }

  /* ─── 無障礙動態降級 ─── */
  @media (prefers-reduced-motion: reduce) {
    .card,
    .card__name {
      transition: none !important;
    }

    .card--link:hover {
      transform: none !important;
    }
  }
`})))()}var T;function E(){return(E=e((()=>{n(),l(),s(),f(),S(),_(),y(),w(),m(),T=class extends i{static{this.styles=C}static{this.shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0}}get stretchedLink(){return p(this.href)===void 0?this.querySelector(`:scope > a[slot="heading"][href]`):null}focus(e){let t=this.stretchedLink;t?t.focus(e):super.focus(e)}constructor(){super(),this.heading=``,this.description=``,this.featured=!1,this.hot=!1,this.hotLabel=`HOT`,this.headingLevel=3,this.lines=2,new b(this,[`href`])}render(){let e=p(this.href),n=e!==void 0,i=Number.isFinite(this.lines)&&this.lines>0?Math.floor(this.lines):0,a=!!this.heading||v(this,`heading`),s=v(this),c=s||!!this.description,l=v(this,`tags`),u=v(this,`icon`),f=this.hot||v(this,`badge`),m=!!this.stretchedLink,_=r`
      <div class="card__header" part="header">
        ${g(h(this.headingLevel,3),{className:`card__name`,part:`heading`,id:`heading`},r`<slot name="heading">${this.heading}</slot>`)}
        <span class="card__badge" part="badge" id="badge" ?hidden=${!f}>
          <slot name="badge"
            >${this.hot?r`<span class="card__hot" part="hot-badge">${this.hotLabel}</span>`:t}</slot
          >
        </span>
      </div>
      <div
        class=${o({card__desc:!0,"card__desc--clamp":i>0})}
        part="description"
        id="description"
        style=${x({"--_aui-card-lines":i>0?String(i):void 0})}
        ?hidden=${!c}
      >
        <slot></slot>${s?t:this.description}
      </div>
      <div class="card__tags" part="tags" id="tags" ?hidden=${!l}>
        <slot name="tags"></slot>
      </div>
    `,y=o({card:!0,"card--featured":this.featured||this.hot,"card--link":n||m,"card--stretched":m,"card--icon":u}),b=u?r`
          <div class="card__icon" part="icon"><slot name="icon"></slot></div>
          <div class="card__body" part="body">${_}</div>
        `:_;if(!n)return r`<div class=${y} part="base">${b}</div>`;let S=this.rel??(this.target===`_blank`?`noopener noreferrer`:void 0),C=a?f?`heading badge`:`heading`:void 0,w=[c?`description`:``,l?`tags`:``].filter(Boolean).join(` `)||void 0;return r`
      <a
        class=${y}
        part="base"
        href=${e}
        target=${d(this.target)}
        rel=${d(S)}
        aria-labelledby=${d(C)}
        aria-describedby=${d(w)}
      >
        ${b}
      </a>
    `}},c([u({type:String})],T.prototype,`heading`,void 0),c([u({type:String})],T.prototype,`description`,void 0),c([u({type:String})],T.prototype,`href`,void 0),c([u({type:String})],T.prototype,`target`,void 0),c([u({type:String})],T.prototype,`rel`,void 0),c([u({type:Boolean,reflect:!0})],T.prototype,`featured`,void 0),c([u({type:Boolean,reflect:!0})],T.prototype,`hot`,void 0),c([u({type:String,attribute:`hot-label`})],T.prototype,`hotLabel`,void 0),c([u({type:Number,attribute:`heading-level`})],T.prototype,`headingLevel`,void 0),c([u({type:Number})],T.prototype,`lines`,void 0),customElements.get(`aui-card`)||customElements.define(`aui-card`,T)})))()}function D(){return(D=e((()=>{E()})))()}export{D as t};