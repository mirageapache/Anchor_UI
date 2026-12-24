import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,m as n,u as r,x as i}from"./iframe-DadvVdGs.js";import{d as a,r as o,t as s}from"./decorate-DWUboQJi.js";import{S as c,_ as l,b as u,m as d,u as f}from"./zh-tw-COcAlhh3.js";import{n as p,r as m,t as h}from"./spinner-DmuF-K2D.js";var g;function _(){return(_=e((()=>{t(),g=i`
  /* flex 容器：host 的大小就是圖形的大小，不受繼承的行高影響 */
  :host {
    --_size: 24px;

    display: inline-flex;
    flex: none;
    width: var(--aui-spinner-size, var(--_size, 24px));
    height: var(--aui-spinner-size, var(--_size, 24px));
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none !important;
  }

  :host([size='sm']) {
    --_size: 16px;
  }

  :host([size='lg']) {
    --_size: 40px;
  }

  /* 顏色跟著文字色（currentColor），可用 color 或 --aui-spinner-color 指定 */
  .spinner {
    display: flex;
    width: 100%;
    height: 100%;
    color: var(--aui-spinner-color, currentColor);
  }

  /* 旋轉動畫與減少動畫時的放慢由共用的 spinnerStyles（src/internal/spinner.ts）提供 */
  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`})))()}var v;function y(){return(y=e((()=>{t(),o(),u(),h(),f(),_(),v=class extends r{static{this.styles=[m,g]}constructor(){super(),this.size=`md`,new l(this)}render(){let e=String(this.label??c(`status`,d).loading).trim();return e?n`<span class="spinner" part="base" role="progressbar" aria-label=${e}
          >${p}</span
        >`:n`<span class="spinner" part="base" aria-hidden="true">${p}</span>`}},s([a({type:String,reflect:!0})],v.prototype,`size`,void 0),s([a({type:String})],v.prototype,`label`,void 0),customElements.get(`aui-spinner`)||customElements.define(`aui-spinner`,v)})))()}function b(){return(b=e((()=>{y()})))()}var x,S,C,w,T,E;function D(){return(D=e((()=>{t(),b(),x={title:`Components/Spinner`,component:`aui-spinner`,parameters:{docs:{description:{component:'\n**Anchor UI — Spinner 載入指示 (`<aui-spinner>`)**\n\n不知道要等多久時的載入指示，圖形與 `<aui-button loading>` 相同。知道進度時請改用 `<aui-progress>`。\n\n- 對輔助科技是沒有數值的進度指示，名稱預設為「載入中」，可用 `label` 說明正在等什麼。\n- 旁邊已有文字說明時設為 `label=""`，圖形只是裝飾，不會被重複讀出。\n- 顏色跟著文字色；大小用 `size` 或 `--aui-spinner-size`。\n'}}},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:`尺寸規格（16px / 24px / 40px）`,table:{defaultValue:{summary:`md`}}},label:{control:`text`,description:`無障礙名稱；空字串時為裝飾`}},args:{size:`md`,label:`載入中`},render:({size:e,label:t})=>n`<aui-spinner size=${e} label=${t}></aui-spinner>`},S={},C={render:()=>n`
    <div style="display: flex; align-items: center; gap: 16px;">
      <aui-spinner size="sm"></aui-spinner>
      <aui-spinner></aui-spinner>
      <aui-spinner size="lg"></aui-spinner>
    </div>
  `},w={render:()=>n`
    <p
      role="status"
      style="display: flex; align-items: center; gap: 8px; margin: 0; font-size: 14px; color: var(--color-text-secondary);"
    >
      <aui-spinner size="sm" label=""></aui-spinner> 載入訂單中…
    </p>
  `},T={render:()=>n`
    <div style="display: flex; align-items: center; gap: 16px;">
      <aui-spinner style="color: var(--color-brand-500)"></aui-spinner>
      <aui-spinner style="--aui-spinner-color: var(--color-success)"></aui-spinner>
      <aui-spinner style="--aui-spinner-size: 32px"></aui-spinner>
    </div>
  `},E=[`Default`,`Sizes`,`WithText`,`Colors`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; align-items: center; gap: 16px;">
      <aui-spinner size="sm"></aui-spinner>
      <aui-spinner></aui-spinner>
      <aui-spinner size="lg"></aui-spinner>
    </div>
  \`
}`,...C.parameters?.docs?.source},description:{story:`三種尺寸`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <p
      role="status"
      style="display: flex; align-items: center; gap: 8px; margin: 0; font-size: 14px; color: var(--color-text-secondary);"
    >
      <aui-spinner size="sm" label=""></aui-spinner> 載入訂單中…
    </p>
  \`
}`,...w.parameters?.docs?.source},description:{story:'搭配文字：文字已經說明狀態，圖形設為裝飾（`label=""`），整段放在 `role="status"` 的區域裡',...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; align-items: center; gap: 16px;">
      <aui-spinner style="color: var(--color-brand-500)"></aui-spinner>
      <aui-spinner style="--aui-spinner-color: var(--color-success)"></aui-spinner>
      <aui-spinner style="--aui-spinner-size: 32px"></aui-spinner>
    </div>
  \`
}`,...T.parameters?.docs?.source},description:{story:"顏色跟著文字色，也可用 `--aui-spinner-color` 指定",...T.parameters?.docs?.description}}}})))()}D();export{T as Colors,S as Default,C as Sizes,w as WithText,E as __namedExportsOrder,x as default};