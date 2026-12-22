import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r,u as i,x as a}from"./iframe-BhW2K_02.js";import{g as o,i as s,p as c,r as l,t as u,u as d,v as f}from"./decorate-y_lG9Z5L.js";import{_ as p,a as m,b as h,g,u as _,x as v,y}from"./zh-tw-DO8j5cHf.js";import{r as b,t as x}from"./if-defined-DSRgdOxu.js";import{n as S,r as C,t as w}from"./slot-BJQ-qazC.js";var T;function E(){return(E=e((()=>{n(),T=a`
  :host {
    display: block;
    min-width: 0;
  }

  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  /* ─── 虛線框（按鈕，同時是拖放目標） ─── */
  .dropzone {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-xs, 4px);
    box-sizing: border-box;
    width: 100%;
    padding: var(--space-xl, 40px) var(--space-md, 16px);
    margin: 0;
    font: inherit;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    text-align: center;
    color: var(--color-text-secondary, #475569);
    background-color: var(--color-base, #ffffff);
    /* 規格為 --color-border，但淺色主題下在白底上幾乎看不見虛線；改用較清晰的 ghost-border */
    border: 1px dashed var(--color-ghost-border, #cbd5e1);
    border-radius: var(--radius-md, 8px);
    cursor: pointer;
    transition:
      border-color var(--transition-base, 150ms ease),
      background-color var(--transition-base, 150ms ease);
  }

  /* 拖曳中不套用懸停的品牌色邊框，讓琥珀色的回饋優先 */
  .dropzone:hover:not(:disabled, .is-dragging) {
    border-color: var(--color-brand-500, #1b6ca8);
  }

  .dropzone:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  /* ─── 拖曳檔案懸浮：整塊染上 Accent 琥珀色，邊框加亮 ─── */
  .dropzone.is-dragging {
    border-color: var(--color-accent, #f59e0b);
    background-color: var(--color-accent-dim, rgba(245, 158, 11, 0.14));
  }

  /* 拖曳時子元素不接收指標事件，避免游標經過圖示與文字時反覆觸發 dragenter / dragleave */
  .dropzone.is-dragging > * {
    pointer-events: none;
  }

  /*
   * 拖曳時的底色是半透明的琥珀色，實際對比取決於元件背後的顏色；
   * 提示文字改用主要文字色，確保放在較亮的深色容器（如卡片、彈窗）內仍符合對比。
   */
  .dropzone.is-dragging .dropzone__hint,
  .dropzone.is-dragging .dropzone__icon {
    color: var(--color-text-primary, #0f172a);
  }

  /*
   * 停用：按鈕不接收指標事件，讓拖放事件落在外層容器上
   * （停用的表單控制項在部分瀏覽器不會收到事件），游標樣式也改由容器提供。
   */
  .dropzone:disabled {
    pointer-events: none;
    opacity: 0.6;
  }

  .dropzone-area.is-disabled {
    cursor: not-allowed;
  }

  /* ─── 內容 ─── */
  .dropzone__icon {
    display: inline-flex;
    color: var(--color-text-secondary, #475569);
  }

  .dropzone__icon svg {
    display: block;
    width: 28px;
    height: 28px;
  }

  .dropzone__heading {
    max-width: 100%;
    font-weight: var(--weight-medium, 500);
    color: var(--color-text-primary, #0f172a);
    overflow-wrap: anywhere;
  }

  .dropzone__hint {
    max-width: 100%;
    font-size: var(--text-xs, 0.75rem);
    color: var(--color-text-secondary, #475569);
    overflow-wrap: anywhere;
  }

  /* ─── 錯誤訊息 ─── */
  .dropzone__error {
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-xs, 0.75rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-danger-text, #b91c1c);
    overflow-wrap: anywhere;
  }

  /* 沒有訊息時容器高度為 0，只有出現訊息才加上與虛線框的間距 */
  .dropzone__error.has-message {
    margin-top: var(--space-xs, 4px);
  }

  /* 原生檔案輸入框：僅作為開啟選取器的媒介，不顯示也不可聚焦 */
  .dropzone__input {
    display: none;
  }

  /* ─── 無障礙動態降級 ─── */
  @media (prefers-reduced-motion: reduce) {
    .dropzone {
      transition: none !important;
    }
  }
`})))()}function D(e){return e.startsWith(`.`)?e.length>1:j.has(e)?!0:/^[^/*\s]+\/[^/*\s]+$/.test(e)}function O(e){return e.split(`,`).map(e=>e.trim().toLowerCase()).filter(D)}function k(e,t){if(t.length===0)return!0;let n=e.name.toLowerCase(),r=e.type.toLowerCase();return t.some(e=>e.startsWith(`.`)?n.endsWith(e):e.endsWith(`/*`)?r.startsWith(e.slice(0,-1)):r===e)}function A(e){let t=new Set;for(let n of Array.from(e?.items??[]))if(n.kind===`file`&&n.webkitGetAsEntry?.()?.isDirectory){let e=n.getAsFile();e&&t.add(e)}return t}var j,M,N,P;function F(){return(F=e((()=>{n(),y(),_(),d(),l(),x(),C(),E(),j=new Set([`audio/*`,`video/*`,`image/*`]),M=5,N=e=>Array.from(e.dataTransfer?.types??[]).includes(`Files`),P=class extends i{static{this.styles=T}static{this.shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.accept=``,this.multiple=!1,this.disabled=!1,this.hint=``,this.dragging=!1,this.errorMessage=``,this.dragDepth=0,this.handleWindowDragEnd=()=>{this.resetDrag()},this.handleClick=()=>this.open(),this.handleInputClick=e=>e.stopPropagation(),this.handleDragEnter=e=>{N(e)&&(e.preventDefault(),this.dragDepth++,this.disabled||(this.startDrag(),this.errorMessage=``))},this.handleDragOver=e=>{N(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=this.disabled?`none`:`copy`),this.disabled||this.startDrag())},this.handleDragLeave=()=>{this.dragDepth!==0&&(this.dragDepth--,this.dragDepth===0&&this.resetDrag())},this.handleDrop=e=>{N(e)&&(e.preventDefault(),this.resetDrag(),this.disabled||this.receive(Array.from(e.dataTransfer?.files??[]),`drop`,A(e.dataTransfer)))},this.handleInputChange=()=>{let e=this.input;if(!e)return;let t=Array.from(e.files??[]);e.value=``,this.disabled||this.receive(t,`picker`)},new g(this),new w(this)}open(){this.disabled||(this.errorMessage=``,this.input?.click())}disconnectedCallback(){super.disconnectedCallback(),this.resetDrag()}willUpdate(e){e.has(`disabled`)&&this.disabled&&(this.dragging=!1)}startDrag(){if(!this.dragging){this.dragging=!0;for(let e of[`drop`,`dragend`])window.addEventListener(e,this.handleWindowDragEnd,!0)}}resetDrag(){this.dragDepth=0,this.dragging=!1;for(let e of[`drop`,`dragend`])window.removeEventListener(e,this.handleWindowDragEnd,!0)}receive(e,t,n=new Set){if(e.length===0)return;let r=O(this.accept),i=[],a=[];for(let t of e)n.has(t)?a.push({file:t,reason:`directory`}):k(t,r)?!this.multiple&&i.length>0?a.push({file:t,reason:`count`}):i.push(t):a.push({file:t,reason:`type`});this.errorMessage=this.describeRejections(a),i.length>0&&this.dispatchEvent(new CustomEvent(`aui-file-drop`,{detail:{files:i,source:t},bubbles:!0,composed:!0})),a.length>0&&this.dispatchEvent(new CustomEvent(`aui-file-reject`,{detail:{files:a.map(({file:e})=>e),rejections:a,source:t},bubbles:!0,composed:!0}))}describeRejections(e){let t=v(`dropzone`,m),n=[],r=e.filter(({reason:e})=>e!==`count`);if(r.length>0){let e=r.slice(0,M).map(({file:e})=>e.name),i=r.length-e.length,a=e.join(t.listSeparator)+(i>0?p(t.more,{count:i}):``),o=h(this.invalidTypeMessage??t.invalidType,`name`,`prefix`);n.push(p(o,{name:a}))}return e.some(({reason:e})=>e===`count`)&&n.push(this.tooManyMessage??t.tooMany),n.join(` `)}render(){let e=O(this.accept),n=v(`dropzone`,m),i=h(this.acceptLabel??n.accept,`formats`,`prefix`),a=this.hint||(e.length>0?p(i,{formats:e.join(n.listSeparator)}):``),o=!!a||S(this,`hint`);return r`
      <div
        class=${s({"dropzone-area":!0,"is-disabled":this.disabled})}
        @dragenter=${this.handleDragEnter}
        @dragover=${this.handleDragOver}
        @dragleave=${this.handleDragLeave}
        @drop=${this.handleDrop}
      >
        <button
          type="button"
          class=${s({dropzone:!0,"is-dragging":this.dragging})}
          part="base"
          ?disabled=${this.disabled}
          aria-labelledby="heading hint"
          aria-describedby="error"
          @click=${this.handleClick}
        >
          <span class="dropzone__icon" part="icon" aria-hidden="true">
            <slot name="icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 16V4" />
                <path d="m7 9 5-5 5 5" />
                <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </slot>
          </span>
          <span class="dropzone__heading" part="heading" id="heading">
            <!-- 不使用 slot 的 fallback：host 內的換行空白也會被指派到預設 slot，使 fallback 不顯示 -->
            <slot></slot>${S(this)?t:this.heading??n.heading}
          </span>
          <span class="dropzone__hint" part="hint" id="hint" ?hidden=${!o}>
            <slot name="hint">${a}</slot>
          </span>
        </button>
        <!-- live region 需常駐於 DOM 並維持顯示，訊息出現時才會被播報；沒有訊息時不佔版面 -->
        <div
          class=${s({dropzone__error:!0,"has-message":!!this.errorMessage})}
          part="error"
          id="error"
          role="alert"
        >
          ${this.errorMessage}
        </div>
      </div>
      <input
        class="dropzone__input"
        type="file"
        tabindex="-1"
        aria-hidden="true"
        accept=${b(this.accept||void 0)}
        ?multiple=${this.multiple}
        ?disabled=${this.disabled}
        @click=${this.handleInputClick}
        @change=${this.handleInputChange}
      />
    `}},u([f({type:String})],P.prototype,`accept`,void 0),u([f({type:Boolean,reflect:!0})],P.prototype,`multiple`,void 0),u([f({type:Boolean,reflect:!0})],P.prototype,`disabled`,void 0),u([f({type:String})],P.prototype,`heading`,void 0),u([f({type:String})],P.prototype,`hint`,void 0),u([f({type:String,attribute:`accept-label`})],P.prototype,`acceptLabel`,void 0),u([f({type:String,attribute:`invalid-type-message`})],P.prototype,`invalidTypeMessage`,void 0),u([f({type:String,attribute:`too-many-message`})],P.prototype,`tooManyMessage`,void 0),u([o()],P.prototype,`dragging`,void 0),u([o()],P.prototype,`errorMessage`,void 0),u([c(`input`)],P.prototype,`input`,void 0),customElements.get(`aui-dropzone`)||customElements.define(`aui-dropzone`,P)})))()}function I(){return(I=e((()=>{F()})))()}export{I as t};