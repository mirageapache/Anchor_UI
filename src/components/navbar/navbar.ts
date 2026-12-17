import { LitElement, html, nothing, svg, type PropertyValues, type SVGTemplateResult } from 'lit';
import {
  formatMessage,
  legacyTemplate,
  localeStrings,
  LocaleController,
} from '../../internal/locale.js';
import { navbarStrings } from '../../locales/zh-tw.js';
import { property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import {
  getTheme,
  getThemePreference,
  setTheme,
  type Theme,
  type ThemePreference,
} from '../../theme.js';
import { safeHref } from '../../internal/safe-href.js';
import { hasLightContent, LightContentController } from '../../internal/slot.js';
import { getTopModalLayer } from '../../internal/top-layer.js';
import '../kbd/index.js';
import { navbarStyles } from './navbar.styles.js';
import {
  ariaKeyShortcut,
  isPlainShortcut,
  matchShortcut,
  parseShortcut,
  shortcutLabel,
  type Shortcut,
} from './shortcut.js';
import type {
  NavbarPosition,
  NavbarSearchDetail,
  NavbarThemeChangeDetail,
} from './navbar.types.js';

/** 以 `menu-drawer` 指定的抽屜（不直接依賴 <aui-drawer>，任何具備 open / show() 的元素皆可） */
interface MenuDrawer extends HTMLElement {
  open?: boolean;
  show?: () => unknown;
}

/** Apple 平台的修飾鍵為 ⌘（Meta），其他平台為 Ctrl */
function isApplePlatform(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /mac|iphone|ipad|ipod/i.test(nav.userAgentData?.platform || nav.platform || '');
}

/** 作業系統目前的配色（跟隨系統時會套用的主題） */
function systemTheme(): Theme {
  return typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

/** 事件是否來自可輸入文字的元素（沒有修飾鍵的快捷鍵在這些元素中不作用） */
function fromEditable(event: Event): boolean {
  const target = event.composedPath()[0];
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    (target instanceof HTMLInputElement &&
      ![
        'button',
        'checkbox',
        'radio',
        'reset',
        'submit',
        'image',
        'file',
        'range',
        'color',
      ].includes(target.type))
  );
}

/** ancestor 是否包含 node（穿透 Shadow DOM：從 node 沿 parentNode 與 Shadow Root 的 host 往上找） */
function composedContains(ancestor: Node, node: Node): boolean {
  for (let current: Node | null = node; current;) {
    if (current === ancestor) return true;
    current = current.parentNode ?? (current instanceof ShadowRoot ? current.host : null);
  }
  return false;
}

/** 線條圖示（內部形狀須使用 svg 標籤，html 範本會建立不會渲染的 HTML 命名空間元素） */
const icon = (content: SVGTemplateResult) => html`
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    ${content}
  </svg>
`;

const menuIcon = svg`<path d="M4 6h16M4 12h16M4 18h16"></path>`;
const searchIcon = svg`<circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.35-4.35"></path>`;
const sunIcon = svg`<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>`;
const moonIcon = svg`<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
const systemIcon = svg`<rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8M12 17v4"></path>`;

/** 三態主題開關的切換順序 */
const NEXT_PREFERENCE: Record<ThemePreference, ThemePreference> = {
  light: 'dark',
  dark: 'system',
  system: 'light',
};

/**
 * Anchor UI — Navbar 元件 (`<aui-navbar>`)
 *
 * 站台頂部導覽列（64px）：品牌 Logo（含 Accent 圓點）、導覽選單、快捷搜尋鈕（內嵌 `⌘K` 鍵帽）
 * 與主題切換開關；搜尋鈕與主題開關可用 `search` / `theme` slot 整塊替換。預設吸附於頂端（`position`），視窗捲動後顯示陰影（只偵測視窗捲動：
 * 放在自訂的捲動容器中時不會出現陰影）。外層為 `<header>`（banner landmark），一個頁面只應放一個。
 * 不綁定頁面版型、撐滿容器寬度；響應式斷點以 Navbar 自身寬度（container query）判斷，而非視窗寬度。
 *
 * - **窄版（寬度 < 768px）**：導覽選單隱藏，改顯示漢堡選單鈕（44×44px 觸控目標）；搜尋鈕只顯示圖示。
 * - **漢堡選單**：有導覽選單內容時於窄版顯示；設定 `menu-drawer` 而沒有導覽選單內容時，寬版也會顯示
 *   （抽屜是唯一的選單）。點擊時分派可取消的 `aui-menu-click`；設定 `menu-drawer`（與 Navbar 位於同一份文件
 *   或同一個 Shadow Root 的元素 id，或以 property 傳入元素本身；通常為 `<aui-drawer>`，任何具備 `show()` 的元素皆可）時，
 *   未取消即開啟該元素，
 *   並依其 `aui-after-show` / `aui-after-hide` 同步 `aria-expanded`。抽屜為模態，開啟期間 Navbar 為 inert，
 *   關閉由抽屜自身的關閉鈕、ESC 或遮罩處理。
 * - **搜尋**：點擊搜尋鈕或按下快捷鍵（`search-shortcut`，預設 Apple 平台 ⌘K、其他平台 Ctrl+K）時分派 `aui-search`；
 *   搜尋介面由使用端實作。有其他 modal 開啟時（Navbar 被 inert）快捷鍵不作用；沒有修飾鍵的快捷鍵（如 `/`）
 *   在輸入框中不作用。以 `search` slot 替換搜尋鈕時快捷鍵仍會分派 `aui-search`，不需要時請設定 `no-search-shortcut`；
 *   替換的按鈕請自行加上 `aria-keyshortcuts`。
 * - **主題**：開關反映 `<html data-theme>`（其他地方切換時同步更新）；點擊時分派可取消的 `aui-theme-change`，
 *   未取消即以 `setTheme()` 切換。要自行處理（例如保存偏好）時可在監聽器中 preventDefault 後自行呼叫
 *   `setTheme(event.detail.preference)`（用 `detail.theme` 會把「跟隨系統」變成固定主題）。
 *   設定 `theme-system` 時開關改為依序切換「淺色 → 深色 → 跟隨系統」的按鈕（三態無法以 switch 表達），
 *   名稱為 `theme-mode-label` 代入目前的模式。
 *
 * 內部組合 `<aui-kbd>`（搜尋鈕的鍵帽），載入本元件時會一併註冊。
 *
 * @element aui-navbar
 *
 * @slot - 導覽選單（通常為多個 `<a>`），位於 `<nav>` 內；窄版時隱藏
 * @slot logo - 品牌標誌（如 `<img>` 或 `<svg>`），放在品牌方塊內；未提供時顯示 `brand` 的第一個字
 * @slot actions - 右側的其他操作，位於搜尋鈕與主題開關之間
 * @slot search - 替換內建的搜尋鈕（如指令面板的觸發鈕）
 * @slot theme - 替換內建的主題開關（如使用者選單）
 *
 * @csspart base - 外層 `<header>`
 * @csspart inner - 內容容器（最大寬度 `--layout-max-width`）
 * @csspart menu-button - 漢堡選單鈕
 * @csspart brand - 品牌區（設定 `brand-href` 時為連結）
 * @csspart logo - 品牌方塊
 * @csspart brand-title - 品牌名稱
 * @csspart nav - 導覽選單的 `<nav>`
 * @csspart actions - 右側操作區
 * @csspart search-button - 搜尋鈕
 * @csspart theme-toggle - 主題切換開關
 *
 * @fires {CustomEvent<null>} aui-menu-click - 點擊漢堡選單鈕時觸發（可被 preventDefault 取消開啟 `menu-drawer`）
 * @fires {CustomEvent<NavbarSearchDetail>} aui-search - 點擊搜尋鈕或按下快捷鍵時觸發，`detail.source` 為 `click` 或 `shortcut`
 * @fires {CustomEvent<NavbarThemeChangeDetail>} aui-theme-change - 點擊主題開關時觸發（可被 preventDefault 取消切換），`detail.theme` 為即將套用的主題，`detail.preference` 為即將設定的偏好（可能為 `system`）
 */
export class AuiNavbar extends LitElement {
  static override styles = navbarStyles;

  /** 品牌名稱 */
  @property({ type: String })
  brand = '';

  /**
   * 品牌區的連結網址（通常為首頁）；未設定時品牌區不是連結。
   * 只接受 http(s)、`mailto:`、`tel:` 與相對路徑，其他協定（如 `javascript:`）視為未設定
   */
  @property({ type: String, attribute: 'brand-href' })
  brandHref = '';

  /** 定位方式 */
  @property({ type: String, reflect: true })
  position: NavbarPosition = 'sticky';

  /** 漢堡選單要開啟的抽屜：元素 id（與 Navbar 位於同一份文件或同一個 Shadow Root），或以 property 傳入元素本身 */
  @property({ type: String, attribute: 'menu-drawer' })
  menuDrawer: string | HTMLElement = '';

  /** 是否不顯示漢堡選單鈕 */
  @property({ type: Boolean, attribute: 'no-menu-button' })
  noMenuButton = false;

  /** 是否不顯示搜尋鈕（快捷鍵也一併停用） */
  @property({ type: Boolean, attribute: 'no-search' })
  noSearch = false;

  /** 是否停用搜尋快捷鍵 */
  @property({ type: Boolean, attribute: 'no-search-shortcut' })
  noSearchShortcut = false;

  /**
   * 搜尋快捷鍵：以 `+` 連接修飾鍵與一個按鍵，例如 `mod+k`（預設）、`ctrl+shift+f`、`/`。
   * `mod` 在 Apple 平台為 ⌘、其他平台為 Ctrl；其他修飾鍵為 `ctrl`、`meta`、`alt`、`shift`。格式不正確時視為沒有快捷鍵
   */
  @property({ type: String, attribute: 'search-shortcut' })
  searchShortcut = 'mod+k';

  /** 搜尋鈕鍵帽的文字；未設定時依快捷鍵與平台產生（如 `⌘K`、`Ctrl K`） */
  @property({ type: String, attribute: 'search-shortcut-label' })
  searchShortcutLabel = '';

  /** 是否不顯示主題切換開關 */
  @property({ type: Boolean, attribute: 'no-theme-toggle' })
  noThemeToggle = false;

  /** 搜尋鈕的文字（同時為其無障礙名稱）；未設定時使用訊息表（預設「搜尋」） */
  @property({ type: String, attribute: 'search-label' })
  searchLabel?: string;

  /** 導覽選單的無障礙名稱；未設定時使用訊息表（預設「主要導覽」） */
  @property({ type: String, attribute: 'nav-label' })
  navLabel?: string;

  /** 漢堡選單鈕的無障礙名稱；未設定時使用訊息表（預設「開啟選單」） */
  @property({ type: String, attribute: 'menu-label' })
  menuLabel?: string;

  /** 主題切換開關的無障礙名稱（開關開啟代表深色模式）；未設定時使用訊息表（預設「深色模式」） */
  @property({ type: String, attribute: 'theme-label' })
  themeLabel?: string;

  /** 主題開關是否加入「跟隨系統」，改為依序切換淺色、深色、跟隨系統的三態按鈕 */
  @property({ type: Boolean, attribute: 'theme-system' })
  themeSystem = false;

  /**
   * 三態主題按鈕的無障礙名稱，`{mode}` 代入目前模式的名稱（不含 `{mode}` 時接在名稱之後）；
   * 未設定時使用訊息表（預設「主題：{mode}」）
   */
  @property({ type: String, attribute: 'theme-mode-label' })
  themeModeLabel?: string;

  /** 「淺色」模式的名稱（三態主題按鈕）；未設定時使用訊息表 */
  @property({ type: String, attribute: 'theme-light-label' })
  themeLightLabel?: string;

  /** 「深色」模式的名稱（三態主題按鈕）；未設定時使用訊息表 */
  @property({ type: String, attribute: 'theme-dark-label' })
  themeDarkLabel?: string;

  /** 「跟隨系統」模式的名稱（三態主題按鈕）；未設定時使用訊息表 */
  @property({ type: String, attribute: 'theme-system-label' })
  themeSystemLabel?: string;

  /** 目前頁面的主題（跟隨 `<html data-theme>`） */
  @state()
  private theme: Theme = 'light';

  /** 目前頁面的主題偏好（跟隨 `<html data-theme-preference>`） */
  @state()
  private preference: ThemePreference = 'light';

  /** 頁面是否已捲動（顯示陰影） */
  @state()
  private scrolled = false;

  /** `menu-drawer` 指定的抽屜是否開啟（同步漢堡鈕的 aria-expanded） */
  @state()
  private menuExpanded = false;

  private readonly apple = isApplePlatform();
  private themeObserver?: MutationObserver;

  /**
   * 目前開啟中的 `menu-drawer`：直接在它身上監聽關閉。抽屜開啟中被移出頁面時，
   * 補發的 aui-after-hide 分派在已脫離文件的元素上、傳不到 document，因此不能只靠 document 的監聽
   */
  private openDrawer: MenuDrawer | null = null;

  constructor() {
    super();
    // 依 <html lang> 與 registerLocale() 更新內建文字
    new LocaleController(this);
    // light DOM 變動時重新渲染，讓導覽選單與 Logo 的顯示狀態保持最新
    new LightContentController(this);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.syncTheme();
    if (typeof MutationObserver !== 'undefined') {
      this.themeObserver ??= new MutationObserver(this.syncTheme);
      this.themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme', 'data-theme-preference'],
      });
    }
    this.handleScroll();
    window.addEventListener('scroll', this.handleScroll, { passive: true });
    document.addEventListener('keydown', this.handleShortcut);
    document.addEventListener('aui-after-show', this.handleDrawerShown);
    // 重新插入頁面時（斷開時已停止追蹤），抽屜可能仍開著：重新同步 aria-expanded
    if (this.hasUpdated) {
      const drawer = this.resolveMenuDrawer();
      this.trackOpenDrawer(drawer?.open ? drawer : null);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.themeObserver?.disconnect();
    window.removeEventListener('scroll', this.handleScroll);
    document.removeEventListener('keydown', this.handleShortcut);
    document.removeEventListener('aui-after-show', this.handleDrawerShown);
    this.trackOpenDrawer(null);
  }

  override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('menuDrawer')) {
      const drawer = this.resolveMenuDrawer();
      this.trackOpenDrawer(drawer?.open ? drawer : null);
    }
  }

  /** 傳入的元素，或依 id 在 Navbar 所在的文件（或 Shadow Root）中尋找的抽屜 */
  private resolveMenuDrawer(): MenuDrawer | null {
    const target = this.menuDrawer;
    if (!target || !this.isConnected) return null;
    if (typeof target !== 'string') return target as MenuDrawer;
    const root = this.getRootNode() as Document | ShadowRoot;
    return (root.getElementById?.(target) as MenuDrawer | null) ?? null;
  }

  private syncTheme = () => {
    this.theme = getTheme();
    this.preference = getThemePreference();
  };

  private handleScroll = () => {
    this.scrolled = window.scrollY > 0;
  };

  /** 開始（或停止）追蹤開啟中的抽屜，並同步 aria-expanded */
  private trackOpenDrawer(drawer: MenuDrawer | null): void {
    this.openDrawer?.removeEventListener('aui-after-hide', this.handleDrawerHidden);
    this.openDrawer = drawer;
    drawer?.addEventListener('aui-after-hide', this.handleDrawerHidden);
    this.menuExpanded = Boolean(drawer);
  }

  /** 抽屜開啟完成（aui-after-show 為 composed，在 document 監聽即可收到；內容中其他浮層的同名事件不算） */
  private handleDrawerShown = (event: Event) => {
    const drawer = this.resolveMenuDrawer();
    if (drawer && event.composedPath()[0] === drawer) this.trackOpenDrawer(drawer);
  };

  /** 抽屜關閉完成（忽略抽屜內容中 Modal、Tooltip 等冒泡上來的同名事件） */
  private handleDrawerHidden = (event: Event) => {
    if (event.composedPath()[0] === this.openDrawer) this.trackOpenDrawer(null);
  };

  private handleMenuClick = () => {
    const proceed = this.dispatchEvent(
      new CustomEvent('aui-menu-click', { bubbles: true, composed: true, cancelable: true }),
    );
    const drawer = this.resolveMenuDrawer();
    if (proceed && typeof drawer?.show === 'function') void drawer.show();
  };

  private dispatchSearch(source: NavbarSearchDetail['source']): void {
    this.dispatchEvent(
      new CustomEvent<NavbarSearchDetail>('aui-search', {
        detail: { source },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleSearchClick = () => {
    this.dispatchSearch('click');
  };

  private handleShortcut = (event: KeyboardEvent) => {
    // 按住不放時的重複事件不重複開啟搜尋
    if (
      this.noSearch ||
      this.noSearchShortcut ||
      event.defaultPrevented ||
      event.isComposing ||
      event.repeat
    ) {
      return;
    }
    const shortcut = parseShortcut(this.searchShortcut, this.apple);
    if (!shortcut || !matchShortcut(event, shortcut)) return;
    // 沒有修飾鍵的快捷鍵（如 /）在輸入框中是一般的輸入
    if (isPlainShortcut(shortcut) && fromEditable(event)) return;
    // 其他 modal 開啟時 Navbar 被 inert，不應回應快捷鍵（Navbar 位於該 modal 內時除外）
    const topModal = getTopModalLayer();
    if (topModal && !composedContains(topModal, this)) return;
    event.preventDefault();
    this.dispatchSearch('shortcut');
  };

  private handleThemeToggle = () => {
    let preference: ThemePreference;
    let theme: Theme;
    if (this.themeSystem) {
      preference = NEXT_PREFERENCE[this.preference];
      theme = preference === 'system' ? systemTheme() : preference;
    } else {
      theme = this.theme === 'dark' ? 'light' : 'dark';
      preference = theme;
    }
    const proceed = this.dispatchEvent(
      new CustomEvent<NavbarThemeChangeDetail>('aui-theme-change', {
        detail: { theme, preference },
        bubbles: true,
        composed: true,
        cancelable: true,
      }),
    );
    if (proceed) setTheme(preference);
  };

  private renderBrand() {
    const hasLogo = hasLightContent(this, 'logo');
    if (!this.brand && !hasLogo) return nothing;
    // 框架可能綁定 null / undefined（只提供 logo slot 時）
    const initial = [...(this.brand ?? '').trim()][0]?.toUpperCase() ?? '';
    const content = html`
      <span class="navbar__logo" part="logo">
        <slot name="logo"><span aria-hidden="true">${initial}</span></slot>
        <span class="navbar__dot"></span>
      </span>
      ${this.brand ? html`<span class="navbar__title" part="brand-title">${this.brand}</span>` : nothing}
    `;
    const href = this.brandHref ? safeHref(this.brandHref) : undefined;
    return href
      ? html`<a class="navbar__brand" part="brand" href=${href}>${content}</a>`
      : html`<span class="navbar__brand" part="brand">${content}</span>`;
  }

  private renderShortcutLabel(shortcut: Shortcut): string {
    const strings = localeStrings('navbar', navbarStrings);
    return shortcutLabel(shortcut, this.apple, {
      ctrl: strings.keyCtrl,
      meta: strings.keyMeta,
      alt: strings.keyAlt,
      shift: strings.keyShift,
    });
  }

  private renderSearch() {
    if (this.noSearch) return nothing;
    const searchLabel = this.searchLabel ?? localeStrings('navbar', navbarStrings).search;
    const shortcut = this.noSearchShortcut ? null : parseShortcut(this.searchShortcut, this.apple);
    return html`
      <button
        class="navbar__search"
        part="search-button"
        type="button"
        aria-label=${searchLabel}
        aria-keyshortcuts=${ifDefined(shortcut ? ariaKeyShortcut(shortcut) : undefined)}
        @click=${this.handleSearchClick}
      >
        ${icon(searchIcon)}
        <span class="navbar__search-text">${searchLabel}</span>
        ${
          shortcut
            ? html`<aui-kbd class="navbar__kbd" size="sm"
                >${this.searchShortcutLabel || this.renderShortcutLabel(shortcut)}</aui-kbd
              >`
            : nothing
        }
      </button>
    `;
  }

  private renderThemeToggle() {
    if (this.noThemeToggle) return nothing;
    const strings = localeStrings('navbar', navbarStrings);
    if (this.themeSystem) {
      const mode = {
        light: this.themeLightLabel ?? strings.themeLight,
        dark: this.themeDarkLabel ?? strings.themeDark,
        system: this.themeSystemLabel ?? strings.themeSystem,
      }[this.preference];
      const modeIcon = { light: sunIcon, dark: moonIcon, system: systemIcon }[this.preference];
      return html`<button
        class="navbar__icon-button"
        part="theme-toggle"
        type="button"
        aria-label=${formatMessage(
          // 不含 {mode} 時把模式接在後面：名稱必須隨模式改變，否則三種狀態聽起來一樣
          legacyTemplate(this.themeModeLabel ?? strings.themeMode, 'mode', 'prefix', ' '),
          { mode },
        )}
        @click=${this.handleThemeToggle}
      >
        ${icon(modeIcon)}
      </button>`;
    }
    const dark = this.theme === 'dark';
    return html`<button
      class="navbar__icon-button"
      part="theme-toggle"
      type="button"
      role="switch"
      aria-checked=${String(dark)}
      aria-label=${this.themeLabel ?? strings.theme}
      @click=${this.handleThemeToggle}
    >
      ${icon(dark ? moonIcon : sunIcon)}
    </button>`;
  }

  override render() {
    const hasNav = hasLightContent(this);
    const showMenuButton = !this.noMenuButton && (hasNav || Boolean(this.menuDrawer));
    // 沒有導覽選單內容、只有 menu-drawer 時，抽屜是唯一的選單：寬版也顯示漢堡鈕
    const menuAlways = !hasNav && Boolean(this.menuDrawer);

    // 外層使用 <header>：Navbar 是全站頁首，對應 banner landmark
    return html`
      <header class=${classMap({ navbar: true, 'navbar--scrolled': this.scrolled })} part="base">
        <div class="navbar__inner" part="inner">
          ${
            showMenuButton
              ? html`<button
                  class=${classMap({
                    'navbar__icon-button': true,
                    navbar__menu: true,
                    'navbar__menu--always': menuAlways,
                  })}
                  part="menu-button"
                  type="button"
                  aria-label=${this.menuLabel ?? localeStrings('navbar', navbarStrings).menu}
                  aria-expanded=${ifDefined(this.menuDrawer ? String(this.menuExpanded) : undefined)}
                  @click=${this.handleMenuClick}
                >
                  ${icon(menuIcon)}
                </button>`
              : nothing
          }
          ${this.renderBrand()}
          <nav
            class="navbar__nav"
            part="nav"
            aria-label=${this.navLabel ?? localeStrings('navbar', navbarStrings).navLabel}
            ?hidden=${!hasNav}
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
    `;
  }
}

// 跨微前端 / 多重載入防禦註冊
if (!customElements.get('aui-navbar')) {
  customElements.define('aui-navbar', AuiNavbar);
}

declare global {
  interface HTMLElementTagNameMap {
    'aui-navbar': AuiNavbar;
  }
}
