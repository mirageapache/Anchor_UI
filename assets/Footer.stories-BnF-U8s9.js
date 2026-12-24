import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r,u as i,x as a}from"./iframe-BVvImPCW.js";import{d as o,r as s,t as c}from"./decorate-Hz3j9n3L.js";import{a as l,i as u,n as d,r as f,t as p}from"./fonts-BsLf-pCp.js";import{S as m,_ as h,b as g,c as _,u as v,x as y}from"./zh-tw-COcAlhh3.js";import{r as b,t as x}from"./if-defined-DytlbE_z.js";import{n as S,t as C}from"./sr-only-B-uWRgVV.js";import{n as w,t as T}from"./safe-href-BAYNB5fR.js";import{n as E,r as D,t as O}from"./heading-COpcUsvI.js";import{n as k,r as A,t as j}from"./slot-BJQ-qazC.js";var M;function N(){return(N=e((()=>{n(),C(),f(),M=a`
  /*
   * host 作為 container query 的容器：響應式斷點依 Footer 自身寬度判斷。
   * inline-size containment 讓 host 的內容寬度視為 0，因此明確撐滿容器寬度；
   * margin-top: auto 讓它在 flex 直向排列的頁面容器中被推到底部
   */
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: block;
    box-sizing: border-box;
    width: 100%;
    margin-top: auto;
    container: aui-footer / inline-size;
  }

  [hidden] {
    display: none !important;
  }

  /*
   * 文字使用 text-secondary：設計稿的 text-muted 在 surface 底上對比約 4.4:1，未達 WCAG AA
   */
  .footer {
    box-sizing: border-box;
    padding-block: var(--space-md, 16px);
    font-family: ${d};
    font-size: var(--text-xs, 0.75rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    background: var(--color-surface, #f1f5f9);
    border-top: 1px solid var(--color-border, #e2e8f0);
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-theme, 200ms ease);
  }

  .footer--columns {
    padding-block: var(--space-xl, 40px) var(--space-md, 16px);
  }

  .footer__inner {
    max-width: var(--layout-max-width, 1600px);
    margin-inline: auto;
    padding-inline: var(--layout-gutter, 24px);
  }

  /* ─── 多欄導覽 ─── */
  .footer__columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: var(--space-lg, 24px);
    margin-bottom: var(--space-lg, 24px);
  }

  .footer__column-heading {
    margin: 0 0 var(--space-sm, 8px);
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-semibold, 600);
    line-height: var(--leading-snug, 1.375);
    color: var(--color-text-primary, #0f172a);
  }

  .footer__list {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs, 4px);
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--text-sm, 0.875rem);
  }

  /* ─── 版權列 ─── */
  .footer__bottom {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm, 8px) var(--space-md, 16px);
  }

  .footer--columns .footer__bottom {
    padding-top: var(--space-md, 16px);
    border-top: 1px solid var(--color-border, #e2e8f0);
  }

  .footer__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm, 8px);
    margin-right: auto;
  }

  .footer__copyright {
    margin: 0;
  }

  .footer__version {
    padding: 1px 6px;
    font-family: ${p};
    font-size: var(--text-xs, 0.75rem);
    color: var(--color-text-secondary, #475569);
    background: var(--color-base, #ffffff);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-sm, 6px);
  }

  .footer__links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-md, 16px);
  }

  .footer__social {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm, 8px);
  }

  /* ─── 連結：多欄內為元件渲染的 <a>，次要選單與社群連結為 slot 的直接子元素 ─── */
  .footer__list a,
  ::slotted(a) {
    color: var(--color-text-secondary, #475569);
    text-decoration: none;
    border-radius: var(--radius-sm, 6px);
    transition: color var(--transition-base, 150ms ease);
  }

  .footer__list a:hover,
  ::slotted(a:hover) {
    color: var(--color-brand-text, #0f4c81);
    text-decoration: underline;
  }

  .footer__list a:focus-visible,
  ::slotted(a:focus-visible) {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  .footer__social ::slotted(a) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
    min-height: 32px;
  }

  ${S}

  /* ─── 窄版：版權列直向堆疊 ─── */
  @container aui-footer (width < 640px) {
    .footer__inner {
      padding-inline: var(--space-md, 16px);
    }

    .footer__bottom {
      flex-direction: column;
      align-items: flex-start;
    }

    .footer__meta {
      margin-right: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .footer,
    .footer__list a,
    ::slotted(a) {
      transition: none;
    }
  }
`})))()}var P,F;function I(){return(I=e((()=>{n(),g(),v(),s(),u(),x(),O(),T(),A(),N(),P=e=>typeof e==`object`&&!!e,F=class extends i{static{this.styles=M}constructor(){super(),this.columns=[],this.copyrightHolder=``,this.version=``,this.headingLevel=2,new h(this),new j(this)}copyrightText(){if(!this.copyrightHolder)return``;let e=new Date().getFullYear(),t=this.copyrightSince;return`© ${t!==void 0&&Number.isInteger(t)&&t>0&&t<e?`${t}–${e}`:e} ${this.copyrightHolder}`}renderLink(e){let n=b(w(e.href));if(!e.external)return r`<a href=${n}>${e.label}</a>`;let[i,...a]=y(this.externalLabel??m(`footer`,_).external,`label`,`suffix`).split(`{label}`),o=a.join(`{label}`);return r`<a href=${n} target="_blank" rel="noopener noreferrer"
      >${i?r`<span class="sr-only">${i}</span>`:t}${e.label}${o?r`<span class="sr-only">${o}</span>`:t}</a
    >`}get columnList(){return Array.isArray(this.columns)?this.columns.filter(P).map(e=>({...e,links:Array.isArray(e.links)?e.links.filter(P):[]})):[]}renderColumns(e){if(!e.length)return t;let n=E(this.headingLevel,2);return r`
      <nav
        class="footer__columns"
        part="columns"
        aria-label=${this.columnsLabel??m(`footer`,_).columnsLabel}
      >
        ${e.map((e,i)=>r`
            <div class="footer__column" part="column">
              ${e.heading?D(n,{className:`footer__column-heading`,part:`column-heading`,id:`column-${i}`},e.heading):t}
              <ul
                class="footer__list"
                aria-labelledby=${b(e.heading?`column-${i}`:void 0)}
              >
                ${e.links.map(e=>r`<li>${this.renderLink(e)}</li>`)}
              </ul>
            </div>
          `)}
      </nav>
    `}render(){let e=this.columnList,n=e.length>0,i=k(this,`copyright`),a=this.copyrightText(),o=k(this,`links`),s=k(this,`social`),c=(this.version??``).trim();return r`
      <footer class=${l({footer:!0,"footer--columns":n})} part="base">
        <div class="footer__inner">
          ${this.renderColumns(e)}
          <div class="footer__bottom" part="bottom">
            <div class="footer__meta">
              <!-- 使用 <div>：copyright slot 可放入段落，用 <p> 會形成巢狀段落 -->
              <div
                class="footer__copyright"
                part="copyright"
                ?hidden=${!i&&!a}
              >
                <slot name="copyright">${a}</slot>
              </div>
              ${c?r`<span class="footer__version" part="version"
                      >${/^v\d/i.test(c)?c:`v${c}`}</span
                    >`:t}
            </div>
            <nav
              class="footer__links"
              part="links"
              aria-label=${this.linksLabel??m(`footer`,_).linksLabel}
              ?hidden=${!o}
            >
              <slot name="links"></slot>
            </nav>
            <div class="footer__social" part="social" ?hidden=${!s}>
              <slot name="social"></slot>
            </div>
          </div>
        </div>
      </footer>
    `}},c([o({attribute:!1})],F.prototype,`columns`,void 0),c([o({type:String,attribute:`copyright-holder`})],F.prototype,`copyrightHolder`,void 0),c([o({type:Number,attribute:`copyright-since`})],F.prototype,`copyrightSince`,void 0),c([o({type:String})],F.prototype,`version`,void 0),c([o({type:Number,attribute:`heading-level`})],F.prototype,`headingLevel`,void 0),c([o({type:String,attribute:`columns-label`})],F.prototype,`columnsLabel`,void 0),c([o({type:String,attribute:`links-label`})],F.prototype,`linksLabel`,void 0),c([o({type:String,attribute:`external-label`})],F.prototype,`externalLabel`,void 0),customElements.get(`aui-footer`)||customElements.define(`aui-footer`,F)})))()}function L(){return(L=e((()=>{I()})))()}var R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{n(),L(),R=[{heading:`產品`,links:[{label:`元件`,href:`#`},{label:`設計 Token`,href:`#`},{label:`更新紀錄`,href:`#`}]},{heading:`資源`,links:[{label:`快速開始`,href:`#`},{label:`Storybook`,href:`#`},{label:`GitHub`,href:`https://github.com/mirageapache/Anchor_UI`,external:!0}]},{heading:`支援`,links:[{label:`問題回報`,href:`https://github.com/mirageapache/Anchor_UI/issues`,external:!0},{label:`升級指南`,href:`#`}]}],z=r`
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path
      d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"
    ></path>
  </svg>
`,B={title:`Components/Footer`,component:`aui-footer`,parameters:{layout:`fullscreen`,docs:{description:{component:"\n**Anchor UI — Footer 通用頁尾 (`<aui-footer>`)**\n\n版權宣告、專案版本、次要選單（`links` slot）與社群連結（`social` slot）。\n沒有 `columns` 時為簡潔單列（Minimal）；以 property 設定 `columns`（`[{ heading, links: [{ label, href, external? }] }]`）時上方加上多欄導覽（Columns）。\n設定 `copyright-holder` 即顯示「© 今年 名稱」，`copyright-since` 早於今年時顯示為範圍；要自訂整段文字時使用 `copyright` slot。\n響應式斷點以 Footer 自身寬度判斷：小於 640px 時版權列改為直向堆疊。\n        "}}},argTypes:{copyrightHolder:{control:`text`,description:`版權所有者`},copyrightSince:{control:`number`,description:`版權起始年份`},version:{control:`text`,description:`專案版本`},withColumns:{control:`boolean`,description:`是否設定 columns（多欄版型）`}},args:{copyrightHolder:`Anchor UI`,copyrightSince:2024,version:`1.0.0`,withColumns:!0}},V=e=>r`
  <aui-footer
    copyright-holder=${e.copyrightHolder}
    copyright-since=${e.copyrightSince}
    version=${e.version}
    .columns=${e.withColumns?R:[]}
  >
    <a slot="links" href="#">隱私權政策</a>
    <a slot="links" href="#">使用條款</a>
    <a slot="social" href="https://github.com/mirageapache/Anchor_UI" aria-label="GitHub">
      ${z}
    </a>
  </aui-footer>
`,H={render:e=>V(e)},U={args:{withColumns:!1},render:e=>V(e)},W={name:`Page bottom (flex layout)`,args:{withColumns:!1},render:e=>r`
    <div style="display: flex; flex-direction: column; min-height: 100vh;">
      <main style="padding: 24px;">
        <p style="margin: 0;">內容較少時，Footer 以 margin-top: auto 被推到頁面底部。</p>
      </main>
      ${V(e)}
    </div>
  `},G=[`Columns`,`Minimal`,`StickyPageBottom`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => footer(args)
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    withColumns: false
  },
  render: args => footer(args)
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Page bottom (flex layout)',
  args: {
    withColumns: false
  },
  render: args => html\`
    <div style="display: flex; flex-direction: column; min-height: 100vh;">
      <main style="padding: 24px;">
        <p style="margin: 0;">內容較少時，Footer 以 margin-top: auto 被推到頁面底部。</p>
      </main>
      \${footer(args)}
    </div>
  \`
}`,...W.parameters?.docs?.source}}}})))()}K();export{H as Columns,U as Minimal,W as StickyPageBottom,G as __namedExportsOrder,B as default};