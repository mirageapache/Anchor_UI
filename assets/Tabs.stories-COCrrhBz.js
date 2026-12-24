import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,m as n,u as r,x as i}from"./iframe-zuWZEy7E.js";import{d as a,r as o,t as s}from"./decorate-eOJGBoOk.js";import{n as c,r as l}from"./fonts-CpICMUgT.js";import{r as u,t as d}from"./if-defined-BQsRNYbp.js";import{t as f}from"./input-Dmispfzt.js";import{t as p}from"./field-yuxfrJVb.js";import{t as m}from"./switch-BOkLb_Dq.js";var h,g,_;function v(){return(v=e((()=>{h=[`a[href]`,`button:not([disabled])`,`input:not([disabled], [type="hidden"])`,`select:not([disabled])`,`textarea:not([disabled])`,`summary`,`iframe`,`[contenteditable]:not([contenteditable="false"])`,`[tabindex]:not([tabindex="-1"])`],g=[...[`button`,`icon-button`,`input`,`select`,`segmented`,`switch`,`checkbox`,`favorite-btn`,`dropzone`].map(e=>`aui-${e}:not([disabled])`),`aui-card[href]`,`aui-tag[removable]`,`aui-tag[interactive]`,`aui-accordion`,`aui-code-view`],_=[...h,...g].join(`,`)})))()}var y;function b(){return(b=e((()=>{t(),l(),y=i`
  :host {
    display: block;
    /* 分頁列不參與尺寸計算（見 .tablist）：在 flex / inline-block 容器裡要自己撐滿，否則只剩面板內容的寬度 */
    box-sizing: border-box;
    width: 100%;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 分頁列：單行，放不下時水平捲動（不換行，換行後分頁順序與選取的分頁難以辨認） ─── */
  .tablist {
    --_fade-size: ${32}px;
    --_fade-dir: right;
    --_fade-start-pos: 0;
    --_fade-end-pos: 100%;

    display: flex;
    /*
     * 分頁列的寬度不參與外層的尺寸計算：否則放在 grid（1fr 欄）或 flex 容器裡時，
     * 所有分頁的總寬會把元件撐開而溢出容器，而不是在容器的寬度內捲動
     */
    contain: inline-size;
    overflow-x: auto;
    /* 焦點在漸層範圍內的分頁要捲到漸層之外 */
    scroll-padding-inline: var(--_fade-size);
    scrollbar-width: none;
    border-block-end: 1px solid var(--color-border, #e2e8f0);
  }

  :host(:dir(rtl)) .tablist {
    --_fade-dir: left;
    --_fade-start-pos: 100%;
    --_fade-end-pos: 0;
  }

  /*
   * 兩端的漸層：還有分頁在可視範圍外時淡出該端。以分頁列自己的捲動位置驅動動畫（內容放得下時時間軸不啟動，沒有漸層）；
   * 不支援 scroll-driven animations 的瀏覽器沒有漸層，被切掉一半的分頁本身就是提示
   */
  @supports (animation-timeline: scroll()) {
    .tablist {
      mask:
        linear-gradient(black, black) no-clip subtract,
        linear-gradient(to var(--_fade-dir), black, transparent) var(--_fade-start-pos) 0 /
          var(--_aui-tabs-fade-start) 100% no-repeat no-clip,
        linear-gradient(to var(--_fade-dir), transparent, black) var(--_fade-end-pos) 0 /
          var(--_aui-tabs-fade-end) 100% no-repeat no-clip;
      animation:
        aui-tabs-fade-start linear both,
        aui-tabs-fade-end linear both;
      animation-timeline: scroll(self inline);
      animation-range:
        0 var(--_fade-size),
        calc(100% - var(--_fade-size)) 100%;
    }
  }

  @keyframes aui-tabs-fade-start {
    to {
      --_aui-tabs-fade-start: var(--_fade-size);
    }
  }

  @keyframes aui-tabs-fade-end {
    from {
      --_aui-tabs-fade-end: var(--_fade-size);
    }
  }

  /* ─── 分頁按鈕（light DOM）：頁面自己的樣式仍可覆寫 ─── */
  ::slotted([slot='tab']) {
    position: relative;
    flex: none;
    padding: var(--aui-tabs-tab-padding, 10px 14px);
    margin: 0;
    font-family: ${c};
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-medium, 500);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-muted, #64748b);
    white-space: nowrap;
    cursor: pointer;
    background: none;
    border: 0;
    border-radius: var(--radius-sm, 6px) var(--radius-sm, 6px) 0 0;
    outline: none;
    transition: color var(--transition-base, 150ms ease);
  }

  ::slotted([slot='tab']:hover) {
    color: var(--color-text-primary, #0f172a);
  }

  /* 選取狀態取自 aria-selected：外觀不會與無障礙狀態不一致 */
  ::slotted([slot='tab'][aria-selected='true']) {
    color: var(--color-brand-text, #0f4c81);
  }

  /* 不只靠顏色（WCAG 1.4.1）：加上底線。以邊框畫出，強制色彩模式下仍然存在；不佔空間，選取時尺寸不變 */
  ::slotted([slot='tab'][aria-selected='true'])::after {
    position: absolute;
    inset: auto 0 0;
    content: '';
    border-block-end: 2px solid var(--color-brand-text, #0f4c81);
  }

  /* 頁面常見的 :focus { outline: 0 } 重設會蓋過 ::slotted()：焦點環必須保住（WCAG 2.4.7） */
  ::slotted([slot='tab']:focus-visible) {
    outline: 2px solid var(--color-brand-500, #1b6ca8) !important;
    outline-offset: -2px !important;
  }

  ::slotted([slot='tab']:is([disabled], [aria-disabled='true'])) {
    color: var(--color-text-muted, #64748b);
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* ─── 面板 ─── */
  .panels {
    padding-block-start: var(--aui-tabs-gap, var(--space-md, 16px));
  }

  /* 不含 [hidden]：這條規則會蓋過瀏覽器預設的 [hidden] { display: none } */
  ::slotted(:not([slot], [hidden])) {
    display: block;
  }

  ::slotted([role='tabpanel']:focus-visible) {
    outline: 2px solid var(--color-brand-500, #1b6ca8) !important;
    outline-offset: 2px !important;
  }

  /*
   * hidden="until-found" 只隱藏面板的內容（content-visibility: hidden），面板本身仍是一個盒子：
   * 它的內距、邊框、高度與陰影都要歸零，否則會留下一條空白。頁面的樣式優先於 ::slotted()，所以用 !important；
   * display 也要保住——頁面若有 [hidden] { display: none }（normalize.css 等），「在頁面中尋找」就找不到了。
   * 只有支援 until-found 的瀏覽器會寫入這個值，其餘是一般的 hidden（display: none）
   */
  ::slotted(:not([slot])[hidden='until-found']) {
    display: block !important;
    block-size: 0 !important;
    min-block-size: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
    overflow: hidden !important;
    content-visibility: hidden !important;
    border: 0 !important;
    outline: 0 !important;
    box-shadow: none !important;
  }

  @media (prefers-reduced-motion: reduce) {
    ::slotted([slot='tab']) {
      transition: none;
    }
  }

  @media (forced-colors: active) {
    ::slotted([slot='tab'][aria-selected='true'])::after {
      border-color: Highlight;
    }

    ::slotted([slot='tab']:focus-visible) {
      outline-color: Highlight;
    }
  }
`})))()}var x,S,C;function w(){return(w=e((()=>{if(t(),o(),d(),v(),b(),x=`button, a[href], input, select, textarea, [role="button"]`,S=()=>`onbeforematch`in HTMLElement.prototype,typeof CSS<`u`&&typeof CSS.registerProperty==`function`)for(let e of[`--_aui-tabs-fade-start`,`--_aui-tabs-fade-end`])try{CSS.registerProperty({name:e,syntax:`<length>`,inherits:!1,initialValue:`0px`})}catch{}C=class extends r{static{this.styles=y}get value(){return this.selectedValue??this.requested}set value(e){let t=this.value;this.requested=e==null?``:String(e),this.hasUpdated&&this.sync(),this.requestUpdate(`value`,t)}constructor(){super(),this.label=``,this.activation=`auto`,this.requested=``,this.idPrefix=`aui-tabs-${Math.random().toString(36).slice(2,8)}`,this.idCount=0,this.originals=new Map,this.handleClick=e=>{let t=this.tabFrom(e);t&&!this.isDisabled(t)&&this.selectByUser(t)},this.handleKeydown=e=>{let t=this.tabFrom(e);if(!t||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let n=this.tabs.filter(e=>!e.hasAttribute(`disabled`)),r=n.indexOf(t),i=getComputedStyle(this).direction===`rtl`?`ArrowLeft`:`ArrowRight`,a=i===`ArrowRight`?`ArrowLeft`:`ArrowRight`,o;if(e.key===i)o=n[(r+1)%n.length];else if(e.key===a)o=n[(r-1+n.length)%n.length];else if(e.key===`Home`)o=n[0];else if(e.key===`End`)o=n[n.length-1];else if((e.key===`Enter`||e.key===` `)&&!(t instanceof HTMLButtonElement)){e.preventDefault(),this.isDisabled(t)||this.selectByUser(t);return}o&&(e.preventDefault(),o.focus(),this.activation!==`manual`&&!this.isDisabled(o)?this.selectByUser(o):this.reveal(o))},this.handleBeforeMatch=e=>{let t=e.target;if(!(t instanceof Node))return;let n=this.panels.findIndex(e=>e.contains(t)),r=this.tabs[n];r&&!this.isDisabled(r)&&this.selectByUser(r)},this.addEventListener(`click`,this.handleClick),this.addEventListener(`keydown`,this.handleKeydown),this.addEventListener(`beforematch`,this.handleBeforeMatch)}get tabs(){return[...this.children].filter(e=>e instanceof HTMLElement&&e.slot===`tab`)}get panels(){return[...this.children].filter(e=>e instanceof HTMLElement&&!e.slot)}tabValue(e,t){return e.getAttribute(`value`)??String(t)}isDisabled(e){return e.hasAttribute(`disabled`)||e.getAttribute(`aria-disabled`)===`true`}connectedCallback(){super.connectedCallback(),this.observer??=new MutationObserver(e=>{if(e.some(e=>e.type===`attributes`&&e.target.parentNode===this&&[`value`,`disabled`,`aria-disabled`].includes(e.attributeName??``))){this.sync();return}let t=this.selectedPanel;t&&e.some(e=>e.target===t?e.type===`childList`:t.contains(e.target))&&this.syncPanelTabStop(t)}),this.observer.observe(this,{attributes:!0,childList:!0,subtree:!0,attributeFilter:[`value`,`disabled`,`aria-disabled`,`tabindex`,`href`,`contenteditable`,`type`,`removable`,`interactive`]}),this.hasUpdated&&this.sync()}disconnectedCallback(){super.disconnectedCallback(),this.observer?.disconnect()}syncPanelTabStop(e){this.hadOriginally(e,`tabindex`)||this.write(e,`tabindex`,e.querySelector(_)?null:`0`)}write(e,t,n){let r=this.originals.get(e);r||this.originals.set(e,r=new Map),r.has(t)||r.set(t,e.getAttribute(t)),n===null?e.removeAttribute(t):e.getAttribute(t)!==n&&e.setAttribute(t,n)}hadOriginally(e,t){let n=this.originals.get(e);return n?.has(t)?n.get(t)!==null:e.hasAttribute(t)}sync(){let e=this.tabs,t=this.panels;for(let[n,r]of this.originals)if(!(e.includes(n)||t.includes(n))){for(let[e,t]of r)t===null?n.removeAttribute(e):n.setAttribute(e,t);this.originals.delete(n)}if(!e.length){this.selectedValue=void 0,this.selectedTab=void 0,this.selectedPanel=void 0;return}let n=e.findIndex((e,t)=>this.tabValue(e,t)===this.requested);n<0&&(n=e.findIndex(e=>!this.isDisabled(e))),n<0&&(n=0),this.selectedValue=this.tabValue(e[n],n);let r=e=>!e.hasAttribute(`disabled`),i=r(e[n])?n:e.findIndex(r);e.forEach((e,t)=>{this.write(e,`role`,`tab`),e.id||this.write(e,`id`,`${this.idPrefix}-${++this.idCount}`),e instanceof HTMLButtonElement&&!this.hadOriginally(e,`type`)&&this.write(e,`type`,`button`),this.write(e,`aria-selected`,String(t===n)),this.write(e,`tabindex`,t===i?`0`:`-1`)});let a=S()?`until-found`:``;t.forEach((t,r)=>{let i=e[r];r===n?(this.write(t,`role`,`tabpanel`),this.write(t,`aria-labelledby`,i.id),this.write(t,`hidden`,null),this.syncPanelTabStop(t)):(this.write(t,`role`,null),this.write(t,`aria-labelledby`,null),this.hadOriginally(t,`tabindex`)||this.write(t,`tabindex`,null),this.write(t,`hidden`,i&&!this.isDisabled(i)?a:``))}),this.selectedPanel=t[n];let o=e[n];o!==this.selectedTab&&(this.selectedTab=o,this.reveal(o))}selectByUser(e){let t=this.tabValue(e,this.tabs.indexOf(e));if(this.reveal(e),t===this.value)return;let n=this.value;this.value=t,this.sync(),this.dispatchEvent(new CustomEvent(`aui-change`,{detail:{value:t,previousValue:n},bubbles:!0,composed:!0}))}reveal(e){let t=this.renderRoot.querySelector(`.tablist`);if(!t||t.scrollWidth<=t.clientWidth)return;let n=t.getBoundingClientRect(),r=e.getBoundingClientRect();r.left<n.left+32?t.scrollLeft-=n.left+32-r.left:r.right>n.right-32&&(t.scrollLeft+=r.right-(n.right-32))}tabFrom(e){let t=e.target;if(!(t instanceof Element))return null;let n=t.closest(`[slot="tab"]`);if(n?.parentElement!==this)return null;let r=t.closest(x);return r&&r!==n&&n.contains(r)?null:n}firstUpdated(){this.sync()}render(){return n`
      <div
        part="tablist"
        class="tablist"
        role="tablist"
        aria-label=${u(this.label||void 0)}
      >
        <slot name="tab" @slotchange=${()=>this.sync()}></slot>
      </div>
      <div part="panels" class="panels"><slot @slotchange=${()=>this.sync()}></slot></div>
    `}},s([a({type:String})],C.prototype,`value`,null),s([a({type:String})],C.prototype,`label`,void 0),s([a({type:String})],C.prototype,`activation`,void 0),customElements.get(`aui-tabs`)||customElements.define(`aui-tabs`,C)})))()}function T(){return(T=e((()=>{w()})))()}var E,D,O,k,A,j;function M(){return(M=e((()=>{t(),T(),p(),f(),m(),E={title:`Components/Tabs`,component:`aui-tabs`,parameters:{docs:{description:{component:'\n**Anchor UI — Tabs 分頁 (`<aui-tabs>`)**\n\n在同一個位置切換多組內容。分頁按鈕以 `slot="tab"` 放入，其餘的直接子元素依序是各分頁的面板（第 n 個分頁對應第 n 個面板）：\n\n```html\n<aui-tabs label="助理設定" value="model">\n  <button slot="tab" value="basic">基本資料</button>\n  <button slot="tab" value="model">模型</button>\n  <div>基本資料的內容…</div>\n  <div>模型的內容…</div>\n</aui-tabs>\n```\n\n元件為它們加上 WAI-ARIA Tabs 的角色、狀態與鍵盤操作：Tab 只停在選取的分頁，← → 與 Home / End 移動並切換，停用的分頁會被略過。\n未選取的面板仍在頁面中（`hidden="until-found"`）：表單內容不會遺失，瀏覽器的「在頁面中尋找」找得到其中的文字並自動切到該分頁。\n\n- 切換時觸發 `aui-change`（`detail.value` / `detail.previousValue`）。框架以屬性加事件綁定，例如 Vue：`:value="tab" @aui-change="tab = $event.detail.value"`。\n- 面板的內距、邊框請寫在面板**裡面**的元素上；寫在面板本身的，隱藏時會被歸零。\n- SSR：請在未選取的面板上先寫 `hidden`，JS 載入前才不會全部顯示（載入 `styles.css` 時，升級前預設只顯示第一個面板）。\n- 分頁是切換同一頁的內容用的；頁面之間的導覽請用連結。\n        '}}},argTypes:{value:{control:`text`,description:`選取的分頁值`},label:{control:`text`,description:`分頁列的無障礙名稱（不顯示）`},activation:{control:`inline-radio`,options:[`auto`,`manual`],description:`方向鍵移動焦點時是否同時切換`,table:{defaultValue:{summary:`auto`}}}},args:{value:`model`,label:`助理設定`,activation:`auto`}},D={render:e=>n`
    <aui-tabs value=${e.value} label=${e.label} activation=${e.activation}>
      <button slot="tab" value="basic">基本資料</button>
      <button slot="tab" value="model">模型</button>
      <button slot="tab" value="kb">知識庫</button>
      <button slot="tab" value="adv" disabled>進階（未開放）</button>
      <div>助理的名稱、說明與頭像。</div>
      <div>回答時使用的模型與參數。</div>
      <div>助理可以檢索的知識庫。</div>
      <div>進階設定。</div>
    </aui-tabs>
  `},O={name:`Form in panels`,render:()=>n`
    <aui-tabs label="助理設定" style="max-width: 480px;">
      <button slot="tab" value="basic">基本資料</button>
      <button slot="tab" value="behaviour">行為</button>
      <div>
        <div style="display: grid; gap: 16px;">
          <aui-field label="Name"><aui-input placeholder="助理名稱"></aui-input></aui-field>
          <aui-field label="Description">
            <aui-input multiline rows="3" placeholder="這個助理做什麼"></aui-input>
          </aui-field>
        </div>
      </div>
      <div>
        <div style="display: grid; gap: 12px; justify-items: start;">
          <aui-switch checked>回答前先檢索知識庫</aui-switch>
          <aui-switch>顯示引用來源</aui-switch>
        </div>
      </div>
    </aui-tabs>
  `},k={render:()=>n`
    <aui-tabs label="章節" style="max-width: 320px;">
      ${[`總覽`,`安裝`,`快速開始`,`元件`,`主題`,`無障礙`,`常見問題`].map((e,t)=>n`<button slot="tab" value=${String(t)}>${e}</button>`)}
      ${[`總覽`,`安裝`,`快速開始`,`元件`,`主題`,`無障礙`,`常見問題`].map(e=>n`<div>${e}的內容</div>`)}
    </aui-tabs>
  `},A={name:`Manual activation`,render:()=>n`
    <aui-tabs label="報表" activation="manual">
      <button slot="tab">本週</button>
      <button slot="tab">本月</button>
      <button slot="tab">本季</button>
      <div>本週的報表</div>
      <div>本月的報表</div>
      <div>本季的報表</div>
    </aui-tabs>
  `},j=[`Default`,`WithForm`,`Overflow`,`ManualActivation`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <aui-tabs value=\${args.value} label=\${args.label} activation=\${args.activation}>
      <button slot="tab" value="basic">基本資料</button>
      <button slot="tab" value="model">模型</button>
      <button slot="tab" value="kb">知識庫</button>
      <button slot="tab" value="adv" disabled>進階（未開放）</button>
      <div>助理的名稱、說明與頭像。</div>
      <div>回答時使用的模型與參數。</div>
      <div>助理可以檢索的知識庫。</div>
      <div>進階設定。</div>
    </aui-tabs>
  \`
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Form in panels',
  render: () => html\`
    <aui-tabs label="助理設定" style="max-width: 480px;">
      <button slot="tab" value="basic">基本資料</button>
      <button slot="tab" value="behaviour">行為</button>
      <div>
        <div style="display: grid; gap: 16px;">
          <aui-field label="Name"><aui-input placeholder="助理名稱"></aui-input></aui-field>
          <aui-field label="Description">
            <aui-input multiline rows="3" placeholder="這個助理做什麼"></aui-input>
          </aui-field>
        </div>
      </div>
      <div>
        <div style="display: grid; gap: 12px; justify-items: start;">
          <aui-switch checked>回答前先檢索知識庫</aui-switch>
          <aui-switch>顯示引用來源</aui-switch>
        </div>
      </div>
    </aui-tabs>
  \`
}`,...O.parameters?.docs?.source},description:{story:`面板裡放表單：切換分頁不會清掉其他分頁已輸入的內容`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <aui-tabs label="章節" style="max-width: 320px;">
      \${['總覽', '安裝', '快速開始', '元件', '主題', '無障礙', '常見問題'].map((name, index) => html\`<button slot="tab" value=\${String(index)}>\${name}</button>\`)}
      \${['總覽', '安裝', '快速開始', '元件', '主題', '無障礙', '常見問題'].map(name => html\`<div>\${name}的內容</div>\`)}
    </aui-tabs>
  \`
}`,...k.parameters?.docs?.source},description:{story:`分頁放不下時，分頁列水平捲動，兩端以漸層提示還有分頁；選取的分頁會自動捲進可視範圍`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Manual activation',
  render: () => html\`
    <aui-tabs label="報表" activation="manual">
      <button slot="tab">本週</button>
      <button slot="tab">本月</button>
      <button slot="tab">本季</button>
      <div>本週的報表</div>
      <div>本月的報表</div>
      <div>本季的報表</div>
    </aui-tabs>
  \`
}`,...A.parameters?.docs?.source},description:{story:'`activation="manual"`：方向鍵只移動焦點，按 Enter / Space 才切換（面板內容需要另外載入時使用）',...A.parameters?.docs?.description}}}})))()}M();export{D as Default,A as ManualActivation,k as Overflow,O as WithForm,j as __namedExportsOrder,E as default};