import { adoptStyles } from 'lit';
import { localeStrings, subscribeLocale } from '../../internal/locale.js';
import { toastStrings } from '../../locales/zh-tw.js';
import type { AuiToast } from './toast.js';
import { toastViewportStyles } from './toast.styles.js';
import type {
  ToastConfig,
  ToastHandle,
  ToastOptions,
  ToastPlacement,
  ToastVariant,
} from './toast.types.js';
import { PausableTimer } from '../../internal/pausable-timer.js';
import { sharedState } from '../../internal/shared-state.js';
import {
  followTopModal,
  getTopModalLayer,
  isPopoverOpen,
  MODAL_OVERLAY_SLOT,
  onModalLayerChange,
  raisePopover,
} from '../../internal/top-layer.js';
import { transitionTimeMs } from '../../internal/transition.js';
import './toast.js';

/** 各狀態預設的自動關閉時間（毫秒）；loading 等待結果，不自動關閉 */
const DEFAULT_DURATIONS: Record<ToastVariant, number> = {
  success: 3000,
  info: 4000,
  warning: 5000,
  error: 6000,
  loading: 0,
};

const DEFAULT_MAX_VISIBLE = 3;

/** 排隊等候的上限：錯誤迴圈等情況大量呼叫時，捨棄最舊的排隊通知，避免無限累積 */
const DEFAULT_MAX_QUEUED = 50;

const DEFAULT_PLACEMENT: ToastPlacement = 'bottom-right';

const PLACEMENTS: ReadonlySet<string> = new Set<ToastPlacement>([
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
]);

const isPlacement = (value: unknown): value is ToastPlacement =>
  typeof value === 'string' && PLACEMENTS.has(value);

/** 執行期驗證：JavaScript 呼叫端或 API 回應可能傳入型別以外的值 */
const isVariant = (value: unknown): value is ToastVariant =>
  typeof value === 'string' && Object.hasOwn(DEFAULT_DURATIONS, value);

/** 有效的自動關閉時間：非負數（Infinity 視為不自動關閉）；NaN、負數與非數字無效 */
const isDuration = (value: unknown): value is number => typeof value === 'number' && value >= 0;

interface Entry {
  readonly id: string;
  readonly element: AuiToast;
  readonly timer: PausableTimer;
  readonly handle: ToastHandle;
  duration: number;
  state: 'queued' | 'visible' | 'leaving';
  resolveClosed: () => void;
}

/**
 * Toast 的佇列與 Viewport 管理（整個頁面只有一份，見 toastManager）。
 *
 * - Viewport 為 `<div popover="manual">`（以 Shadow DOM 套用樣式，不額外註冊元素），進入 Top Layer；
 *   新通知出現時重新提升至最上層，Modal / Alert 開啟期間透過 followTopModal 移入最上層 modal 的子樹，
 *   因為 modal dialog 以外的節點都會 inert，即使視覺上在上層也無法操作與播報。
 * - 位置可設定為六個角落／邊緣之一（預設右下角），小螢幕一律顯示在中間上方；新通知出現在靠近螢幕邊緣的一側。
 * - 同時顯示上限之外的通知排隊等候，有通知關閉時依序補上。
 * - 指標停在通知上、焦點位於通知內或分頁不可見時暫停所有自動關閉（WCAG 2.2.1）。
 */
class ToastManager {
  private viewport: HTMLElement | null = null;
  private readonly entries = new Map<string, Entry>();
  private readonly order: Entry[] = [];
  private maxVisible = DEFAULT_MAX_VISIBLE;
  private maxQueued = DEFAULT_MAX_QUEUED;
  private durations: Record<ToastVariant, number> = { ...DEFAULT_DURATIONS };
  private placement: ToastPlacement = DEFAULT_PLACEMENT;
  private hovering = false;
  /** 指標最後停留在通知上的位置，用於通知被移除後重新判斷是否仍停在通知上 */
  private lastPointer: { x: number; y: number } | null = null;
  private focused = false;
  private nextId = 0;

  /** 無效的值（NaN、負數、未知的狀態等）會被忽略，保留原本的設定 */
  configure(config: ToastConfig): void {
    const { maxVisible, maxQueued, durations, placement } = config;
    if (isPlacement(placement)) this.setPlacement(placement);
    if (typeof maxVisible === 'number' && Number.isFinite(maxVisible)) {
      this.maxVisible = Math.max(1, Math.floor(maxVisible));
    }
    if (typeof maxQueued === 'number' && maxQueued >= 0) {
      this.maxQueued = Math.floor(maxQueued);
    }
    for (const [variant, duration] of Object.entries(durations ?? {})) {
      if (isVariant(variant) && isDuration(duration)) this.durations[variant] = duration;
    }
    this.flush();
    this.trimQueue();
  }

  /** 還原預設設定（測試或重設用） */
  resetConfig(): void {
    this.maxVisible = DEFAULT_MAX_VISIBLE;
    this.maxQueued = DEFAULT_MAX_QUEUED;
    this.durations = { ...DEFAULT_DURATIONS };
    this.setPlacement(DEFAULT_PLACEMENT);
  }

  /** 位置以屬性標示在 Viewport 上，由樣式決定對齊、堆疊方向與動畫方向；顯示中的通知會一起移動 */
  private setPlacement(placement: ToastPlacement): void {
    this.placement = placement;
    const viewport = this.viewport;
    if (!viewport || viewport.getAttribute('data-placement') === placement) return;
    viewport.setAttribute('data-placement', placement);
    // 通知移走後不會觸發 pointerout：依最後的指標位置重新判斷是否仍停在通知上，否則會一直維持暫停
    this.hovering = this.isPointerOverToast();
    this.syncPause();
  }

  show(options: ToastOptions): ToastHandle {
    // 伺服器端渲染（SSR，沒有 document）時不顯示：伺服器上的通知使用者看不到，
    // 同一段程式（如 Angular 的 ngOnInit）在瀏覽器端執行時才會顯示。回傳不作用的控制器，呼叫端不需另外判斷環境
    if (typeof document === 'undefined') {
      return {
        id: options.id ?? `aui-toast-${++this.nextId}`,
        update: () => {},
        close: () => {},
        closed: Promise.resolve(),
      };
    }
    const existing = options.id ? this.entries.get(options.id) : undefined;
    if (existing && existing.state !== 'leaving') {
      this.update(existing, options);
      return existing.handle;
    }

    const id = options.id ?? `aui-toast-${++this.nextId}`;
    const element = document.createElement('aui-toast') as AuiToast;
    let resolveClosed!: () => void;
    const closed = new Promise<void>((resolve) => (resolveClosed = resolve));
    const entry: Entry = {
      id,
      element,
      timer: new PausableTimer(() => this.close(entry)),
      handle: {
        id,
        update: (next) => this.update(entry, next),
        close: () => this.close(entry),
        closed,
      },
      duration: 0,
      state: 'queued',
      resolveClosed,
    };
    // 明確傳入 variant: undefined 時也要採用預設狀態（展開運算會以 undefined 覆寫預設值）
    this.apply(entry, { ...options, variant: options.variant ?? 'info' });
    this.entries.set(id, entry);
    this.order.push(entry);
    this.flush();
    this.trimQueue();
    return entry.handle;
  }

  updateById(id: string, options: Omit<ToastOptions, 'id'>): void {
    const entry = this.entries.get(id);
    if (entry && entry.state !== 'leaving') this.update(entry, options);
  }

  closeById(id: string): void {
    const entry = this.entries.get(id);
    if (entry) this.close(entry);
  }

  /** 關閉所有通知（含排隊中的），全部移除後 resolve */
  async closeAll(): Promise<void> {
    const entries = [...this.order];
    for (const entry of entries) this.close(entry);
    await Promise.all(entries.map((entry) => entry.handle.closed));
  }

  private update(entry: Entry, options: Omit<ToastOptions, 'id'>): void {
    this.apply(entry, options);
    // 內容改變需要重新閱讀的時間：重新計時
    if (entry.state === 'visible') this.startTimer(entry);
  }

  /**
   * 套用選項；狀態改變或指定 duration 時重新決定自動關閉時間。
   * 未知的狀態以 info 呈現並採用 info 的預設時間（與 <aui-toast> 的外觀一致）；無效的 duration 視為未指定
   */
  private apply(entry: Entry, options: Omit<ToastOptions, 'id'>): void {
    const { element } = entry;
    const variant =
      options.variant === undefined
        ? undefined
        : isVariant(options.variant)
          ? options.variant
          : 'info';
    if (variant !== undefined) element.variant = variant;
    if (options.title !== undefined) element.heading = options.title;
    if (options.message !== undefined) element.message = options.message;
    if (options.noCloseButton !== undefined) element.noCloseButton = options.noCloseButton;
    if (isDuration(options.duration)) entry.duration = options.duration;
    else if (variant !== undefined) entry.duration = this.durations[variant];
  }

  private close(entry: Entry): void {
    if (entry.state === 'leaving') return;
    entry.timer.stop();

    if (entry.state === 'queued') {
      this.finalize(entry);
      return;
    }

    entry.state = 'leaving';
    entry.element.leaving = true;
    void entry.element.updateComplete.then(() => {
      const card = entry.element.shadowRoot?.querySelector('[part="base"]');
      window.setTimeout(
        () => {
          entry.element.remove();
          this.finalize(entry);
        },
        card ? transitionTimeMs(card) : 0,
      );
    });
    // 退場中的通知不佔用顯示名額，讓排隊的通知立即補上
    this.flush();
  }

  private finalize(entry: Entry): void {
    const index = this.order.indexOf(entry);
    if (index !== -1) this.order.splice(index, 1);
    if (this.entries.get(entry.id) === entry) this.entries.delete(entry.id);
    entry.resolveClosed();

    const viewport = this.viewport;
    if (viewport && !viewport.querySelector('aui-toast')) {
      if (isPopoverOpen(viewport)) viewport.hidePopover();
    }
    // 移除位於指標下或含焦點的通知時不會觸發 pointerout / focusout，依實際狀態重新判斷
    this.refreshPause();
    this.flush();
  }

  /**
   * 依實際狀態重新判斷指標與焦點是否仍在通知上。節點被移除或搬移時不會觸發 pointerout / focusout
   * （移除通知、所在的 modal 被移出頁面而 Viewport 搬回原位置…），旗標若停在 true，所有通知都不會再自動關閉
   */
  private refreshPause(): void {
    const viewport = this.viewport;
    if (!viewport) return;
    this.hovering = this.isPointerOverToast();
    this.focused = viewport.matches(':focus-within');
    this.syncPause();
  }

  /** 排隊中的通知超過上限時，關閉最舊的（closed 照常 resolve），保留較新的訊息 */
  private trimQueue(): void {
    const queued = this.order.filter((entry) => entry.state === 'queued');
    const excess = queued.length - this.maxQueued;
    for (const entry of queued.slice(0, Math.max(0, excess))) this.close(entry);
  }

  /** 依同時顯示上限，把排隊中的通知依序加入 Viewport */
  private flush(): void {
    let visible = this.order.filter((entry) => entry.state === 'visible').length;
    for (const entry of this.order) {
      if (visible >= this.maxVisible) break;
      if (entry.state !== 'queued') continue;
      this.mount(entry);
      visible++;
    }
  }

  private mount(entry: Entry): void {
    const viewport = this.ensureViewport();
    entry.state = 'visible';
    viewport.appendChild(entry.element);
    if (typeof viewport.showPopover === 'function') {
      if (!isPopoverOpen(viewport)) viewport.showPopover();
      // 之後才開啟的 popover（如 Tooltip）會蓋在上面：每則新通知都重新提升到最上層
      raisePopover(viewport);
    }
    this.startTimer(entry);
  }

  private startTimer(entry: Entry): void {
    entry.timer.start(entry.duration);
    if (this.paused) entry.timer.pause();
  }

  /**
   * 指標是否仍停在某則通知上。:hover 要等到下一次指標移動才會更新，
   * 因此改以最後的指標位置重新命中測試（Viewport 可能位於 modal 的 Shadow DOM 內，使用其所在的 root）
   */
  private isPointerOverToast(): boolean {
    const viewport = this.viewport;
    if (!this.hovering || !viewport || !this.lastPointer) return false;
    const root = viewport.getRootNode() as Document | ShadowRoot;
    const hit = root.elementFromPoint(this.lastPointer.x, this.lastPointer.y);
    return Boolean(hit && hit !== viewport && viewport.contains(hit));
  }

  /**
   * 是否暫停所有自動關閉：指標停在通知上、焦點位於通知內，或分頁不可見
   * （使用者切到其他分頁時看不到通知，不應在背景倒數完畢而錯過）
   */
  private get paused(): boolean {
    return this.hovering || this.focused || document.visibilityState === 'hidden';
  }

  private syncPause(): void {
    const paused = this.paused;
    for (const entry of this.order) {
      if (entry.state !== 'visible') continue;
      if (paused) entry.timer.pause();
      else entry.timer.resume();
    }
  }

  private ensureViewport(): HTMLElement {
    if (this.viewport) {
      // 頁面被整個重建（例如 SPA 換頁清空 body）時重新放回。有 modal 開啟時（例如 modal 的內容被整個換掉）
      // 須放回最上層 modal 內：放在 <body> 雖然看得到，卻位於 modal 之外而無法操作、也不會被播報
      if (!this.viewport.isConnected) {
        const layer = getTopModalLayer();
        if (layer) this.viewport.slot = MODAL_OVERLAY_SLOT;
        (layer ?? document.body).appendChild(this.viewport);
        this.refreshPause();
      }
      return this.viewport;
    }

    const viewport = document.createElement('div');
    viewport.setAttribute('popover', 'manual');
    viewport.setAttribute('role', 'region');
    // 通知區域的名稱跟著 <html lang> 與 registerLocale() 更新（viewport 是整頁唯一、常駐的元素，不需取消訂閱）
    const updateLabel = () =>
      viewport.setAttribute('aria-label', localeStrings('toast', toastStrings).region);
    updateLabel();
    subscribeLocale(updateLabel);
    viewport.setAttribute('data-aui-toast-viewport', '');
    viewport.setAttribute('data-placement', this.placement);
    const root = viewport.attachShadow({ mode: 'open' });
    adoptStyles(root, [toastViewportStyles]);
    root.appendChild(document.createElement('slot'));

    viewport.addEventListener('aui-close', (event) => {
      const entry = this.order.find((item) => item.element === event.target);
      if (entry) this.close(entry);
    });
    viewport.addEventListener('pointerover', (event) => {
      this.hovering = true;
      this.lastPointer = { x: event.clientX, y: event.clientY };
      this.syncPause();
    });
    viewport.addEventListener('pointerout', (event) => {
      const next = event.relatedTarget as Node | null;
      if (next && viewport.contains(next)) return;
      this.hovering = false;
      this.syncPause();
    });
    viewport.addEventListener('focusin', () => {
      this.focused = true;
      this.syncPause();
    });
    viewport.addEventListener('focusout', (event) => {
      const next = event.relatedTarget as Node | null;
      if (next && viewport.contains(next)) return;
      this.focused = false;
      this.syncPause();
    });

    document.addEventListener('visibilitychange', () => this.syncPause());

    // 先記錄再進行後續步驟：即使之後拋錯，下一則通知也會沿用這個 Viewport，不會每次都在 <body> 留下新的
    this.viewport = viewport;
    document.body.appendChild(viewport);
    // Modal / Alert 開啟期間移入最上層 modal 的 overlay slot，保持可見、可操作且可被播報
    followTopModal(viewport, { slot: MODAL_OVERLAY_SLOT });
    // 在 followTopModal 之後登記：Viewport 搬移完成後才重新判斷
    onModalLayerChange(() => this.refreshPause());
    return viewport;
  }
}

/** 整個頁面共用的單例：存在 globalThis[Symbol.for('anchor-ui.toast@1')]，微前端載入多份元件庫時只有一個 Viewport */
const toastManager = sharedState('toast@1', () => new ToastManager());

type VariantOptions = Omit<ToastOptions, 'variant' | 'message'>;

/**
 * Anchor UI — Toast 命令式服務（單例）
 *
 * ```ts
 * ToastService.success('複製成功');
 * const upload = ToastService.loading('上傳中…');
 * upload.update({ variant: 'success', message: '上傳完成' });
 * ToastService.error('連線逾時', { title: '上傳失敗', duration: 0 });
 * ToastService.configure({ placement: 'top-center' }); // 位置：六選一，預設 bottom-right
 * ```
 *
 * 伺服器端渲染時不顯示通知，`show()` 等方法回傳不作用的控制器（`closed` 立即 resolve）。
 */
export const ToastService = {
  /** 顯示通知；`id` 與現有通知相同時改為更新該通知 */
  show(options: ToastOptions): ToastHandle {
    return toastManager.show(options);
  },
  success(message: string, options: VariantOptions = {}): ToastHandle {
    return toastManager.show({ ...options, message, variant: 'success' });
  },
  error(message: string, options: VariantOptions = {}): ToastHandle {
    return toastManager.show({ ...options, message, variant: 'error' });
  },
  warning(message: string, options: VariantOptions = {}): ToastHandle {
    return toastManager.show({ ...options, message, variant: 'warning' });
  },
  info(message: string, options: VariantOptions = {}): ToastHandle {
    return toastManager.show({ ...options, message, variant: 'info' });
  },
  /** 載入中通知：預設不自動關閉，完成後以 `handle.update()` 轉為 success / error */
  loading(message: string, options: VariantOptions = {}): ToastHandle {
    return toastManager.show({ ...options, message, variant: 'loading' });
  },
  /** 依識別碼更新通知 */
  update(id: string, options: Omit<ToastOptions, 'id'>): void {
    toastManager.updateById(id, options);
  },
  /** 依識別碼關閉通知 */
  close(id: string): void {
    toastManager.closeById(id);
  },
  /** 關閉所有通知（含排隊中的），全部移除後 resolve */
  closeAll(): Promise<void> {
    return toastManager.closeAll();
  },
  /** 設定通知的位置、同時顯示上限、排隊上限與各狀態預設的自動關閉時間 */
  configure(config: ToastConfig): void {
    toastManager.configure(config);
  },
  /** 還原預設設定 */
  resetConfig(): void {
    toastManager.resetConfig();
  },
};
