import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r,u as i,x as a}from"./iframe-D89ZXI4u.js";import{t as o,u as s,v as c}from"./decorate-D5Wr-E3_.js";import{g as l,n as u,u as d,x as f,y as p}from"./zh-tw-DO8j5cHf.js";import{n as m,t as h}from"./safe-href-BAYNB5fR.js";var g;function _(){return(_=e((()=>{n(),g=a`
  :host {
    display: block;
    min-width: 0;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* 以行內文字排列：空間不足時像句子一樣換行，過長的名稱在字內斷行 */
  .breadcrumb__list {
    display: block;
    margin: 0;
    padding: 0;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    list-style: none;
  }

  /* 中文名稱不在字與字之間斷行（優先在分隔符號前後換行）；過長的英文字串仍可斷行 */
  .breadcrumb__item {
    display: inline;
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  /* 可被選取：複製整條路徑時保留層級之間的「 / 」 */
  .breadcrumb__separator {
    color: var(--color-text-muted, #64748b);
  }

  .breadcrumb__link {
    color: inherit;
    text-decoration: none;
    border-radius: var(--radius-sm, 6px);
    transition: color var(--transition-fast, 100ms ease);
  }

  .breadcrumb__link:hover {
    color: var(--color-brand-text, #0f4c81);
    text-decoration: underline;
  }

  .breadcrumb__link:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  /* 目前頁面（是連結時懸停也維持原本的顏色） */
  [aria-current='page'],
  .breadcrumb__link[aria-current='page']:hover {
    font-weight: var(--weight-medium, 500);
    color: var(--color-text-primary, #0f172a);
  }

  @media (prefers-reduced-motion: reduce) {
    .breadcrumb__link {
      transition: none;
    }
  }
`})))()}var v,y;function b(){return(b=e((()=>{n(),p(),d(),s(),h(),_(),v=e=>typeof e==`object`&&!!e&&typeof e.label==`string`&&e.label.trim()!==``,y=class extends i{static{this.styles=g}constructor(){super(),this.items=[],this.separator=`/`,new l(this)}renderLevel(e,n){let i=typeof e.href==`string`?m(e.href):void 0,a=n?`page`:t;return i===void 0?r`<span part=${n?`text current`:`text`} aria-current=${a}>${e.label}</span>`:r`<a class="breadcrumb__link" part=${n?`link current`:`link`} href=${i} aria-current=${a}
      >${e.label}</a
    >`}render(){let e=Array.isArray(this.items)?this.items.filter(v):[];if(!e.length)return t;let n=e.length-1,i=r`<span class="breadcrumb__separator" part="separator" aria-hidden="true"> ${this.separator} </span>`,a=e.map((e,a)=>{let o=a>0?i:t,s=this.renderLevel(e,a===n);return r`<li class="breadcrumb__item" part="item">${o}${s}</li>`});return r`<nav part="base" aria-label=${this.label??f(`breadcrumb`,u).label}><ol class="breadcrumb__list" part="list">${a}</ol></nav>`}},o([c({attribute:!1})],y.prototype,`items`,void 0),o([c({type:String})],y.prototype,`label`,void 0),o([c({type:String})],y.prototype,`separator`,void 0),customElements.get(`aui-breadcrumb`)||customElements.define(`aui-breadcrumb`,y)})))()}function x(){return(x=e((()=>{b()})))()}export{x as t};