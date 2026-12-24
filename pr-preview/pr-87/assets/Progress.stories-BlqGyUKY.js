import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r,u as i,x as a}from"./iframe-zuWZEy7E.js";import{d as o,r as s,t as c}from"./decorate-eOJGBoOk.js";import{S as l,_ as u,b as d,f,u as p}from"./zh-tw-COcAlhh3.js";import{i as m,n as h,t as g}from"./number-Cmz0VuP9.js";var _;function v(){return(v=e((()=>{n(),_=a`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  .progress {
    --_fill: var(--aui-progress-color, var(--color-brand-500, #1b6ca8));
    --_radius: var(--aui-progress-radius, var(--radius-pill, 9999px));
    --_duration: 1.5s;

    /* 明確設定，避免從祖先繼承到同名的自訂屬性 */
    --_animation: none;
    --_direction: normal;

    display: block;
    box-sizing: border-box;
    width: 100%;
    height: var(--aui-progress-height, 8px);
    margin: 0;
    overflow: clip;
    appearance: none;
    background: var(--aui-progress-track-color, var(--color-border, #e2e8f0));
    border: 0 solid;
    border-radius: var(--_radius);

    /*
     * 不確定狀態的區段以軌道寬度（cqi）為單位移動。inline-size 的 containment 讓元素沒有內在寬度：
     * 補上 160px（原生 <progress> 的預設寬度），放在 flex 列等依內容決定寬度的位置才不會縮成 0
     */
    container-type: inline-size;
    contain-intrinsic-inline-size: 160px;
  }

  /* 不確定狀態：填滿的部分變成一小段，沿著軌道滑過（RTL 時反向） */
  .progress:indeterminate {
    --_animation: aui-progress-indeterminate var(--_duration) infinite linear var(--_direction);
  }

  .progress:dir(rtl) {
    --_direction: reverse;
  }

  .progress::-webkit-progress-bar {
    background: transparent;
  }

  .progress::-webkit-progress-value {
    background: var(--_fill);
    border-radius: var(--_radius);
    transition: inline-size var(--transition-base, 150ms ease);
    animation: var(--_animation);
  }

  .progress::-moz-progress-bar {
    background: var(--_fill);
    border-radius: var(--_radius);
    transition: inline-size var(--transition-base, 150ms ease);
    animation: var(--_animation);
  }

  /*
   * 區段的長度用 inline-size（蓋過 Chromium 寫在虛擬元素上的寬度），位置用 translate（不影響版面，RTL 也正確）。
   * margin-right: auto 讓 Chromium 在 RTL 時仍從實體左側排起。
   */
  @keyframes aui-progress-indeterminate {
    from,
    to {
      inline-size: 30%;
      margin-right: auto;
    }

    from {
      translate: -100%;
    }

    to {
      translate: 100cqi;
    }
  }

  /* 減少動畫：放慢而不是停止（停止後 Chromium 的區段寬度為 0，看不出還在進行） */
  @media (prefers-reduced-motion: reduce) {
    .progress {
      --_duration: 10s;
    }

    .progress::-webkit-progress-value {
      transition: none;
    }

    .progress::-moz-progress-bar {
      transition: none;
    }
  }

  /* 強制色彩（Windows 高對比）：底色會被統一，改以外框標出軌道（不佔用高度，細的進度條仍看得到進度）、系統強調色標出進度 */
  @media (forced-colors: active) {
    .progress {
      --_fill: Highlight;

      background: Canvas;
      outline: 1px solid CanvasText;
    }
  }
`})))()}var y;function b(){return(b=e((()=>{n(),s(),d(),g(),p(),v(),y=class extends i{static{this.styles=_}constructor(){super(),this.value=null,this.indeterminate=!1,this.max=100,new u(this)}render(){let e=m(this.max)??0,n=e>0?e:100,i=this.indeterminate?null:m(this.value),a=i===null?t:Math.min(Math.max(i,0),n),o=String(this.label??``).trim()||l(`progress`,f).label;return r`<progress
      class="progress"
      part="base"
      max=${n}
      value=${a}
      aria-label=${o}
    ></progress>`}},c([o({converter:h})],y.prototype,`value`,void 0),c([o({type:Boolean,reflect:!0})],y.prototype,`indeterminate`,void 0),c([o({converter:h})],y.prototype,`max`,void 0),c([o({type:String})],y.prototype,`label`,void 0),customElements.get(`aui-progress`)||customElements.define(`aui-progress`,y)})))()}function x(){return(x=e((()=>{b()})))()}var S,C,w,T,E,D;function O(){return(O=e((()=>{n(),x(),S={title:`Components/Progress`,component:`aui-progress`,parameters:{docs:{description:{component:'\n**Anchor UI — Progress 進度條 (`<aui-progress>`)**\n\n水平進度條，內部是原生 `<progress>`。`value` 是 0 到 `max`（預設 100）之間的數字；沒有 `value` 時是不確定狀態。\n\n- 請以 `label` 說明是什麼的進度（預設名稱為「進度」）。\n- 寬度填滿容器；在 flex 列等依內容決定寬度的位置是 160px，需要時自行指定寬度或 `flex: 1`。\n- Vue 中請以 `indeterminate` 切換不確定狀態（`:value` 從數字改回 `null` 時 Vue 會寫入 `0`）。\n- 百分比文字與完成後的訊息由使用端自行顯示；完成時要通知使用者請用 `role="status"` 的區域或 `ToastService`。\n- 高度、顏色、軌道與圓角以 `--aui-progress-*` 調整。\n'}}},argTypes:{value:{control:{type:`range`,min:0,max:100,step:1},description:`目前的進度`},max:{control:`number`,description:`完成時的數值`},indeterminate:{control:`boolean`,description:`不論 value 為何都顯示為不確定狀態`},label:{control:`text`,description:`無障礙名稱`}},args:{value:40,max:100,indeterminate:!1,label:`上傳檔案`},render:({value:e,max:t,indeterminate:n,label:i})=>r`
    <aui-progress
      .value=${e}
      .max=${t}
      ?indeterminate=${n}
      label=${i}
      style="max-width: 320px"
    ></aui-progress>
  `},C={},w={render:()=>r`<aui-progress label="準備中" style="max-width: 320px"></aui-progress>`},T={render:()=>r`
    <div style="display: grid; gap: 6px; max-width: 320px; font-size: 14px;">
      <div style="display: flex; justify-content: space-between;">
        <span>上傳 report.pdf</span>
        <span style="color: var(--color-text-secondary); font-variant-numeric: tabular-nums;">
          64%
        </span>
      </div>
      <aui-progress value="64" label="上傳 report.pdf"></aui-progress>
    </div>
  `},E={render:()=>r`
    <div style="display: grid; gap: 16px; max-width: 320px;">
      <aui-progress value="80" style="--aui-progress-height: 4px"></aui-progress>
      <aui-progress
        value="100"
        label="完成"
        style="--aui-progress-color: var(--color-success-solid)"
      ></aui-progress>
      <aui-progress
        value="45"
        style="--aui-progress-height: 12px; --aui-progress-radius: 4px"
      ></aui-progress>
    </div>
  `},D=[`Default`,`Indeterminate`,`WithText`,`Customized`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => html\`<aui-progress label="準備中" style="max-width: 320px"></aui-progress>\`
}`,...w.parameters?.docs?.source},description:{story:"沒有 `value`：還不知道進度（例如上傳前的準備）",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: grid; gap: 6px; max-width: 320px; font-size: 14px;">
      <div style="display: flex; justify-content: space-between;">
        <span>上傳 report.pdf</span>
        <span style="color: var(--color-text-secondary); font-variant-numeric: tabular-nums;">
          64%
        </span>
      </div>
      <aui-progress value="64" label="上傳 report.pdf"></aui-progress>
    </div>
  \`
}`,...T.parameters?.docs?.source},description:{story:`搭配文字：標題與百分比由使用端排版`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: grid; gap: 16px; max-width: 320px;">
      <aui-progress value="80" style="--aui-progress-height: 4px"></aui-progress>
      <aui-progress
        value="100"
        label="完成"
        style="--aui-progress-color: var(--color-success-solid)"
      ></aui-progress>
      <aui-progress
        value="45"
        style="--aui-progress-height: 12px; --aui-progress-radius: 4px"
      ></aui-progress>
    </div>
  \`
}`,...E.parameters?.docs?.source},description:{story:`以 CSS 變數調整高度與顏色`,...E.parameters?.docs?.description}}}})))()}O();export{E as Customized,C as Default,w as Indeterminate,T as WithText,D as __namedExportsOrder,S as default};