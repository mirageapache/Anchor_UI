import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,g as n,l as r,m as i,u as a,x as o}from"./iframe-BVvImPCW.js";import{d as s,l as c,r as l,t as u}from"./decorate-Hz3j9n3L.js";import{a as d,i as f,n as p,r as ee}from"./fonts-BsLf-pCp.js";import{E as te,S as m,_ as h,b as ne,d as g,u as re,v as ie,x as _}from"./zh-tw-COcAlhh3.js";import{r as v,t as y}from"./if-defined-DytlbE_z.js";import{a as ae,i as oe}from"./top-layer-CvYKntl2.js";import{n as b,t as x}from"./safe-href-BAYNB5fR.js";import{n as S,r as C,t as w}from"./slot-BJQ-qazC.js";import{t as se}from"./kbd-D1POvESu.js";function T(){k.media&&k.listener&&k.media.removeEventListener(`change`,k.listener),k.media=void 0,k.listener=void 0}function E(e,t,n){n&&e.classList.add(`theme-transitioning`),t===`dark`?e.setAttribute(`data-theme`,`dark`):e.removeAttribute(`data-theme`),n&&(clearTimeout(k.timer),k.timer=setTimeout(()=>e.classList.remove(`theme-transitioning`),250))}function ce(e,t={}){if(typeof document>`u`)return;let n=document.documentElement,r=t.transition??!0;if(T(),e!==`system`){n.removeAttribute(O),E(n,e===`dark`?`dark`:`light`,r);return}n.setAttribute(O,`system`);let i=typeof matchMedia==`function`?matchMedia(`(prefers-color-scheme: dark)`):void 0;if(i){let e=e=>{if(n.getAttribute(O)!==`system`||D()!==k.applied)return n.removeAttribute(O),T();let t=e.matches?`dark`:`light`;k.applied=t,E(n,t,!0)};i.addEventListener(`change`,e),k.media=i,k.listener=e}let a=i?.matches?`dark`:`light`;k.applied=a,E(n,a,r)}function D(){return typeof document<`u`&&document.documentElement.getAttribute(`data-theme`)===`dark`?`dark`:`light`}function le(){return typeof document<`u`&&document.documentElement.getAttribute(O)===`system`?`system`:D()}var O,k;function A(){return(A=e((()=>{O=`data-theme-preference`,k=te(`theme@1`,()=>({}))})))()}var j;function M(){return(M=e((()=>{r(),ee(),j=o`
  /*
   * host 即吸附的元素（sticky 以 host 在頁面中的位置計算），並作為 container query 的容器：
   * 響應式斷點依 Navbar 自身寬度判斷，嵌入側欄或窄欄位時也能正確切換。
   * inline-size containment 讓 host 的內容寬度視為 0：放在 flex / inline-block 等依內容決定寬度的容器中
   * 會縮成一團，因此明確撐滿容器寬度
   */
  :host {
    display: block;
    box-sizing: border-box;
    width: 100%;
    position: sticky;
    top: 0;
    z-index: 100;
    container: aui-navbar / inline-size;
  }

  :host([position='fixed']) {
    position: fixed;
    right: 0;
    left: 0;
  }

  :host([position='static']) {
    position: static;
  }

  [hidden] {
    display: none !important;
  }

  .navbar {
    box-sizing: border-box;
    height: var(--nav-height, 64px);
    font-family: ${p};
    color: var(--color-text-primary, #0f172a);
    background: var(--color-base, #ffffff);
    border-bottom: 1px solid var(--color-border, #e2e8f0);
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-theme, 200ms ease),
      box-shadow var(--transition-base, 150ms ease);
  }

  /* 頁面捲動後（吸附中）顯示陰影，與內容區分層 */
  :host(:not([position='static'])) .navbar--scrolled {
    box-shadow: var(--shadow-sm, 0 1px 3px rgb(0 0 0 / 8%));
  }

  .navbar__inner {
    display: flex;
    align-items: center;
    gap: var(--space-md, 16px);
    box-sizing: border-box;
    height: 100%;
    max-width: var(--layout-max-width, 1600px);
    margin-inline: auto;
    padding-inline: var(--layout-gutter, 24px);
  }

  /* ─── 圖示按鈕（漢堡選單、主題開關） ─── */
  .navbar__icon-button {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 0;
    color: var(--color-text-secondary, #475569);
    background: transparent;
    border: 0;
    border-radius: var(--radius-md, 8px);
    cursor: pointer;
    transition:
      background-color var(--transition-base, 150ms ease),
      color var(--transition-base, 150ms ease);
  }

  /*
   * 滑過 / 目前頁面的底色以文字色混出，而不是 --color-surface：深色主題中 --color-surface 與
   * 導覽列的底色（--color-base）相同，底色完全看不出來
   */
  .navbar__icon-button:hover {
    color: var(--color-text-primary, #0f172a);
    background: color-mix(in srgb, currentColor 8%, transparent);
  }

  .navbar__icon-button svg,
  .navbar__search svg {
    flex: none;
    width: 18px;
    height: 18px;
  }

  /* 寬版不顯示漢堡選單鈕（窄版見下方 container query）；抽屜是唯一的選單時例外 */
  .navbar__menu:not(.navbar__menu--always) {
    display: none;
  }

  /* ─── 品牌 ─── */
  .navbar__brand {
    display: inline-flex;
    flex: 0 1 auto;
    min-width: 0;
    align-items: center;
    gap: 10px;
    color: inherit;
    text-decoration: none;
    border-radius: var(--radius-md, 8px);
  }

  .navbar__logo {
    position: relative;
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    font-size: var(--text-base, 1rem);
    font-weight: var(--weight-bold, 700);
    color: var(--color-on-solid, #ffffff);
    background: var(--color-brand-600, #0f4c81);
    border-radius: var(--radius-md, 8px);
  }

  .navbar__logo ::slotted(img),
  .navbar__logo ::slotted(svg) {
    max-width: 24px;
    max-height: 24px;
  }

  /* Accent 亮點圓點 */
  .navbar__dot {
    position: absolute;
    right: -2px;
    bottom: -2px;
    box-sizing: border-box;
    width: 10px;
    height: 10px;
    background: var(--color-accent, #f59e0b);
    border: 2px solid var(--color-brand-600, #0f4c81);
    border-radius: 50%;
  }

  .navbar__title {
    font-size: var(--text-base, 1rem);
    font-weight: var(--weight-bold, 700);
    line-height: var(--leading-snug, 1.375);
    color: var(--color-text-primary, #0f172a);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* ─── 導覽選單 ─── */
  .navbar__nav {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: var(--space-xs, 4px);
    min-width: 0;
  }

  .navbar__nav ::slotted(a) {
    padding: 6px 10px;
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-medium, 500);
    color: var(--color-text-secondary, #475569);
    text-decoration: none;
    white-space: nowrap;
    border-radius: var(--radius-sm, 6px);
    transition:
      background-color var(--transition-base, 150ms ease),
      color var(--transition-base, 150ms ease);
  }

  .navbar__nav ::slotted(a:hover),
  .navbar__nav ::slotted(a[aria-current='page']) {
    color: var(--color-text-primary, #0f172a);
    background: color-mix(in srgb, currentColor 8%, transparent);
  }

  /* ─── 右側操作 ─── */
  .navbar__actions {
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--space-sm, 8px);
    margin-left: auto;
  }

  .navbar__search {
    display: inline-flex;
    align-items: center;
    gap: var(--space-sm, 8px);
    box-sizing: border-box;
    min-width: 200px;
    min-height: 36px;
    padding: 0 6px 0 12px;
    font: inherit;
    font-size: var(--text-xs, 0.75rem);
    color: var(--color-text-secondary, #475569);
    background: var(--color-surface, #f1f5f9);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-md, 8px);
    cursor: pointer;
    transition:
      border-color var(--transition-base, 150ms ease),
      background-color var(--transition-base, 150ms ease),
      color var(--transition-base, 150ms ease);
  }

  .navbar__search:hover {
    color: var(--color-text-primary, #0f172a);
    border-color: var(--color-brand-500, #1b6ca8);
  }

  .navbar__search-text {
    flex: 1;
    text-align: left;
  }

  .navbar__icon-button:focus-visible,
  .navbar__search:focus-visible,
  .navbar__brand:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  /* ─── 窄版：隱藏導覽選單、顯示漢堡鈕，搜尋鈕只留圖示 ─── */
  @container aui-navbar (width < 768px) {
    .navbar__inner {
      gap: var(--space-sm, 8px);
      padding-inline: var(--space-md, 16px);
    }

    .navbar__nav {
      display: none;
    }

    /* 窄版多為觸控裝置：圖示按鈕放大為 44×44px 觸控目標（漢堡鈕的規範下限） */
    .navbar__icon-button,
    .navbar__search {
      width: 44px;
      height: 44px;
    }

    /* 與寬版的隱藏規則相同的選擇器（特異性），才能覆蓋 */
    .navbar__menu:not(.navbar__menu--always) {
      display: inline-flex;
    }

    .navbar__menu {
      margin-left: -10px;
    }

    .navbar__search {
      justify-content: center;
      min-width: 0;
      padding: 0;
    }

    .navbar__search-text,
    .navbar__kbd {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .navbar,
    .navbar__icon-button,
    .navbar__search,
    .navbar__nav ::slotted(a) {
      transition: none;
    }
  }
`})))()}function N(e,t){let n=(e??``).toLowerCase().split(`+`).map(e=>e.trim()),r=n.pop()??``,i=r===`plus`?`+`:r;if([...i].length!==1)return null;let a={ctrl:!1,meta:!1,alt:!1,shift:!1,key:i};for(let e of n)if(e===`mod`)a[t?`meta`:`ctrl`]=!0;else if(e===`ctrl`||e===`meta`||e===`alt`||e===`shift`)a[e]=!0;else return null;return a}function P(e){return!/^[a-z0-9]$/.test(e)}function F(e){return!e.ctrl&&!e.meta&&!e.alt}function I(e,t){if(e.key===`Process`||e.keyCode===229)return!1;let n=e.key?.toLowerCase()??``,r=e.getModifierState?.(`AltGraph`)??!1;if(P(t.key)){if(n!==t.key)return!1;let i=!t.alt&&(r||e.altKey),a=r&&!t.ctrl?!1:e.ctrlKey,o=!i&&e.altKey;return a===t.ctrl&&e.metaKey===t.meta&&o===t.alt}return r||e.ctrlKey!==t.ctrl||e.metaKey!==t.meta||e.altKey!==t.alt||e.shiftKey!==t.shift?!1:n===t.key?!0:/^[a-z]$/.test(t.key)?!/^[a-z]$/.test(n)&&e.code===`Key${t.key.toUpperCase()}`:/^[0-9]$/.test(t.key)?e.code===`Digit${t.key}`:!1}function L(e){let t=[];return e.ctrl&&t.push(`Control`),e.meta&&t.push(`Meta`),e.alt&&t.push(`Alt`),e.shift&&!P(e.key)&&t.push(`Shift`),t.push(e.key===`+`?`Plus`:e.key.toUpperCase()),t.join(`+`)}function R(e,t,n=z){let r=e.shift&&!P(e.key),i=e.key.toUpperCase();if(t)return[e.ctrl?`⌃`:``,e.alt?`⌥`:``,r?`⇧`:``,e.meta?`⌘`:``,i].join(``);let a=[];return e.ctrl&&a.push(n.ctrl),e.meta&&a.push(n.meta),e.alt&&a.push(n.alt),r&&a.push(n.shift),a.push(i),a.join(` `)}var z;function B(){return(B=e((()=>{z={ctrl:`Ctrl`,meta:`Win`,alt:`Alt`,shift:`Shift`}})))()}function V(){if(typeof navigator>`u`)return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||``)}function H(){return typeof matchMedia==`function`&&matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}function U(e){let t=e.composedPath()[0];return t instanceof HTMLElement?t.isContentEditable||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t instanceof HTMLInputElement&&![`button`,`checkbox`,`radio`,`reset`,`submit`,`image`,`file`,`range`,`color`].includes(t.type):!1}function ue(e,t){for(let n=t;n;){if(n===e)return!0;n=n.parentNode??(n instanceof ShadowRoot?n.host:null)}return!1}var W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{r(),ne(),re(),l(),f(),y(),A(),x(),C(),ae(),se(),M(),B(),W=e=>i`
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    ${e}
  </svg>
`,G=n`<path d="M4 6h16M4 12h16M4 18h16"></path>`,K=n`<circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.35-4.35"></path>`,q=n`<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>`,J=n`<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`,Y=n`<rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8M12 17v4"></path>`,X={light:`dark`,dark:`system`,system:`light`},Z=class extends a{static{this.styles=j}constructor(){super(),this.brand=``,this.brandHref=``,this.position=`sticky`,this.menuDrawer=``,this.noMenuButton=!1,this.noSearch=!1,this.noSearchShortcut=!1,this.searchShortcut=`mod+k`,this.searchShortcutLabel=``,this.noThemeToggle=!1,this.themeSystem=!1,this.theme=`light`,this.preference=`light`,this.scrolled=!1,this.menuExpanded=!1,this.apple=V(),this.openDrawer=null,this.syncTheme=()=>{this.theme=D(),this.preference=le()},this.handleScroll=()=>{this.scrolled=window.scrollY>0},this.handleDrawerShown=e=>{let t=this.resolveMenuDrawer();t&&e.composedPath()[0]===t&&this.trackOpenDrawer(t)},this.handleDrawerHidden=e=>{e.composedPath()[0]===this.openDrawer&&this.trackOpenDrawer(null)},this.handleMenuClick=()=>{let e=this.dispatchEvent(new CustomEvent(`aui-menu-click`,{bubbles:!0,composed:!0,cancelable:!0})),t=this.resolveMenuDrawer();e&&typeof t?.show==`function`&&t.show()},this.handleSearchClick=()=>{this.dispatchSearch(`click`)},this.handleShortcut=e=>{if(this.noSearch||this.noSearchShortcut||e.defaultPrevented||e.isComposing||e.repeat)return;let t=N(this.searchShortcut,this.apple);if(!t||!I(e,t)||F(t)&&U(e))return;let n=oe();(!n||ue(n,this))&&(e.preventDefault(),this.dispatchSearch(`shortcut`))},this.handleThemeToggle=()=>{let e,t;this.themeSystem?(e=X[this.preference],t=e===`system`?H():e):(t=this.theme===`dark`?`light`:`dark`,e=t),this.dispatchEvent(new CustomEvent(`aui-theme-change`,{detail:{theme:t,preference:e},bubbles:!0,composed:!0,cancelable:!0}))&&ce(e)},new h(this),new w(this)}connectedCallback(){if(super.connectedCallback(),this.syncTheme(),typeof MutationObserver<`u`&&(this.themeObserver??=new MutationObserver(this.syncTheme),this.themeObserver.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`,`data-theme-preference`]})),this.handleScroll(),window.addEventListener(`scroll`,this.handleScroll,{passive:!0}),document.addEventListener(`keydown`,this.handleShortcut),document.addEventListener(`aui-after-show`,this.handleDrawerShown),this.hasUpdated){let e=this.resolveMenuDrawer();this.trackOpenDrawer(e?.open?e:null)}}disconnectedCallback(){super.disconnectedCallback(),this.themeObserver?.disconnect(),window.removeEventListener(`scroll`,this.handleScroll),document.removeEventListener(`keydown`,this.handleShortcut),document.removeEventListener(`aui-after-show`,this.handleDrawerShown),this.trackOpenDrawer(null)}willUpdate(e){if(e.has(`menuDrawer`)){let e=this.resolveMenuDrawer();this.trackOpenDrawer(e?.open?e:null)}}resolveMenuDrawer(){let e=this.menuDrawer;return!e||!this.isConnected?null:typeof e==`string`?this.getRootNode().getElementById?.(e)??null:e}trackOpenDrawer(e){this.openDrawer?.removeEventListener(`aui-after-hide`,this.handleDrawerHidden),this.openDrawer=e,e?.addEventListener(`aui-after-hide`,this.handleDrawerHidden),this.menuExpanded=!!e}dispatchSearch(e){this.dispatchEvent(new CustomEvent(`aui-search`,{detail:{source:e},bubbles:!0,composed:!0}))}renderBrand(){let e=S(this,`logo`);if(!this.brand&&!e)return t;let n=[...(this.brand??``).trim()][0]?.toUpperCase()??``,r=i`
      <span class="navbar__logo" part="logo">
        <slot name="logo"><span aria-hidden="true">${n}</span></slot>
        <span class="navbar__dot"></span>
      </span>
      ${this.brand?i`<span class="navbar__title" part="brand-title">${this.brand}</span>`:t}
    `,a=this.brandHref?b(this.brandHref):void 0;return a?i`<a class="navbar__brand" part="brand" href=${a}>${r}</a>`:i`<span class="navbar__brand" part="brand">${r}</span>`}renderShortcutLabel(e){let t=m(`navbar`,g);return R(e,this.apple,{ctrl:t.keyCtrl,meta:t.keyMeta,alt:t.keyAlt,shift:t.keyShift})}renderSearch(){if(this.noSearch)return t;let e=this.searchLabel??m(`navbar`,g).search,n=this.noSearchShortcut?null:N(this.searchShortcut,this.apple);return i`
      <button
        class="navbar__search"
        part="search-button"
        type="button"
        aria-label=${e}
        aria-keyshortcuts=${v(n?L(n):void 0)}
        @click=${this.handleSearchClick}
      >
        ${W(K)}
        <span class="navbar__search-text">${e}</span>
        ${n?i`<aui-kbd class="navbar__kbd" size="sm"
                >${this.searchShortcutLabel||this.renderShortcutLabel(n)}</aui-kbd
              >`:t}
      </button>
    `}renderThemeToggle(){if(this.noThemeToggle)return t;let e=m(`navbar`,g);if(this.themeSystem){let t={light:this.themeLightLabel??e.themeLight,dark:this.themeDarkLabel??e.themeDark,system:this.themeSystemLabel??e.themeSystem}[this.preference],n={light:q,dark:J,system:Y}[this.preference];return i`<button
        class="navbar__icon-button"
        part="theme-toggle"
        type="button"
        aria-label=${ie(_(this.themeModeLabel??e.themeMode,`mode`,`prefix`,` `),{mode:t})}
        @click=${this.handleThemeToggle}
      >
        ${W(n)}
      </button>`}let n=this.theme===`dark`;return i`<button
      class="navbar__icon-button"
      part="theme-toggle"
      type="button"
      role="switch"
      aria-checked=${String(n)}
      aria-label=${this.themeLabel??e.theme}
      @click=${this.handleThemeToggle}
    >
      ${W(n?J:q)}
    </button>`}render(){let e=S(this),n=!this.noMenuButton&&(e||!!this.menuDrawer),r=!e&&!!this.menuDrawer;return i`
      <header class=${d({navbar:!0,"navbar--scrolled":this.scrolled})} part="base">
        <div class="navbar__inner" part="inner">
          ${n?i`<button
                  class=${d({"navbar__icon-button":!0,navbar__menu:!0,"navbar__menu--always":r})}
                  part="menu-button"
                  type="button"
                  aria-label=${this.menuLabel??m(`navbar`,g).menu}
                  aria-expanded=${v(this.menuDrawer?String(this.menuExpanded):void 0)}
                  @click=${this.handleMenuClick}
                >
                  ${W(G)}
                </button>`:t}
          ${this.renderBrand()}
          <nav
            class="navbar__nav"
            part="nav"
            aria-label=${this.navLabel??m(`navbar`,g).navLabel}
            ?hidden=${!e}
          >
            <slot></slot>
          </nav>
          <div class="navbar__actions" part="actions">
            <slot name="search">${this.renderSearch()}</slot>
            <slot name="actions"></slot>
            <slot name="theme">${this.renderThemeToggle()}</slot>
          </div>
        </div>
      </header>
    `}},u([s({type:String})],Z.prototype,`brand`,void 0),u([s({type:String,attribute:`brand-href`})],Z.prototype,`brandHref`,void 0),u([s({type:String,reflect:!0})],Z.prototype,`position`,void 0),u([s({type:String,attribute:`menu-drawer`})],Z.prototype,`menuDrawer`,void 0),u([s({type:Boolean,attribute:`no-menu-button`})],Z.prototype,`noMenuButton`,void 0),u([s({type:Boolean,attribute:`no-search`})],Z.prototype,`noSearch`,void 0),u([s({type:Boolean,attribute:`no-search-shortcut`})],Z.prototype,`noSearchShortcut`,void 0),u([s({type:String,attribute:`search-shortcut`})],Z.prototype,`searchShortcut`,void 0),u([s({type:String,attribute:`search-shortcut-label`})],Z.prototype,`searchShortcutLabel`,void 0),u([s({type:Boolean,attribute:`no-theme-toggle`})],Z.prototype,`noThemeToggle`,void 0),u([s({type:String,attribute:`search-label`})],Z.prototype,`searchLabel`,void 0),u([s({type:String,attribute:`nav-label`})],Z.prototype,`navLabel`,void 0),u([s({type:String,attribute:`menu-label`})],Z.prototype,`menuLabel`,void 0),u([s({type:String,attribute:`theme-label`})],Z.prototype,`themeLabel`,void 0),u([s({type:Boolean,attribute:`theme-system`})],Z.prototype,`themeSystem`,void 0),u([s({type:String,attribute:`theme-mode-label`})],Z.prototype,`themeModeLabel`,void 0),u([s({type:String,attribute:`theme-light-label`})],Z.prototype,`themeLightLabel`,void 0),u([s({type:String,attribute:`theme-dark-label`})],Z.prototype,`themeDarkLabel`,void 0),u([s({type:String,attribute:`theme-system-label`})],Z.prototype,`themeSystemLabel`,void 0),u([c()],Z.prototype,`theme`,void 0),u([c()],Z.prototype,`preference`,void 0),u([c()],Z.prototype,`scrolled`,void 0),u([c()],Z.prototype,`menuExpanded`,void 0),customElements.get(`aui-navbar`)||customElements.define(`aui-navbar`,Z)})))()}function $(){return($=e((()=>{Q()})))()}export{$ as t};