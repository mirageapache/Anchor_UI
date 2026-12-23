import { fixture } from '@open-wc/testing';
import { visualDiff } from '@web/test-runner-visual-regression';
import type { TemplateResult } from 'lit';
import { setTheme, type Theme } from '../theme.js';

/**
 * 視覺回歸測試的共用環境設定（TASK-203）。
 * 目標是消除所有「環境造成的假差異」：字型、主題 token、動畫與版面尺寸。
 * 詳見 note/03-visual-regression.md。
 */

/** 元件庫不打包字型，測試環境自行載入（@fontsource，OFL 授權） */
const FONT_STYLESHEETS = [400, 500, 600, 700].flatMap((weight) => [
  `/node_modules/@fontsource/inter/${weight}.css`,
  `/node_modules/@fontsource/jetbrains-mono/${weight}.css`,
]);

const FONT_FACES = [400, 500, 600, 700].flatMap((weight) => [
  `${weight} 16px Inter`,
  `${weight} 16px "JetBrains Mono"`,
]);

function loadStylesheet(href: string): Promise<void> {
  if (document.querySelector(`link[href="${href}"]`)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = () => resolve();
    link.onerror = () => reject(new Error(`無法載入樣式表：${href}`));
    document.head.appendChild(link);
  });
}

let prepared: Promise<void> | null = null;

/** 載入 tokens、字型與基底樣式（每個測試檔只會執行一次） */
export function prepareVisualEnvironment(): Promise<void> {
  prepared ??= (async () => {
    await Promise.all(['/dist/tokens.css', ...FONT_STYLESHEETS].map(loadStylesheet));

    const base = document.createElement('style');
    base.textContent = `
      html, body { margin: 0; }
      body {
        background-color: var(--color-bg, #f8fafc);
        color: var(--color-text-primary, #0f172a);
        font-family: var(--font-ui, sans-serif);
      }
      .visual-frame {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
        padding: 16px;
        background-color: var(--color-bg, #f8fafc);
      }
    `;
    document.head.appendChild(base);

    // 明確觸發每個字型的下載，再等待全部完成；否則尚未使用的字型不會被載入
    await Promise.all(FONT_FACES.map((font) => document.fonts.load(font)));
    await document.fonts.ready;
  })();
  return prepared;
}

/** 切換主題：使用元件庫的 setTheme()，並略過過渡效果以免截到切換中的畫面 */
export function setVisualTheme(theme: Theme): void {
  setTheme(theme, { transition: false });
}

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

/**
 * 頁面上所有的動畫，含各層 Shadow DOM 內的（例如 Spinner 旋轉）。
 * `document.getAnimations()` 只回傳目標在文件樹裡的動畫，shadow root 內的要逐一向各個 shadow root 取得。
 */
function collectAnimations(root: Document | ShadowRoot = document): Animation[] {
  const animations = root.getAnimations();
  for (const element of root.querySelectorAll('*')) {
    if (element.shadowRoot) animations.push(...collectAnimations(element.shadowRoot));
  }
  return animations;
}

/**
 * 將所有進行中的動畫暫停並歸零。
 * 減少動畫設定只會讓 Spinner 變慢、不會停止，截圖前必須凍結才能穩定。
 * 由捲動位置驅動的動畫（Tabs 的邊緣漸層）不隨時間變化，而且它的進度就是要截的畫面，所以略過。
 */
function freezeAnimations(): void {
  for (const animation of collectAnimations()) {
    if (!(animation.timeline instanceof DocumentTimeline)) continue;
    animation.pause();
    animation.currentTime = 0;
  }
}

/** 等待渲染穩定後截圖並與基準圖比對 */
export async function snapshot(element: Element, name: string): Promise<void> {
  await nextFrame();
  await nextFrame();
  freezeAnimations();
  await nextFrame();
  await visualDiff(element, name);
}

export interface VisualCase {
  /** 基準圖名稱（不含主題後綴），例如 button-variants → button-variants-light.png */
  name: string;
  /** 截圖範圍：通常為 <div class="visual-frame"> 包住的元件 */
  render: () => TemplateResult;
  /** 截圖前的準備（例如開啟 Tooltip、觸發回饋狀態） */
  setup?: (frame: HTMLElement) => Promise<void> | void;
}

/**
 * 宣告一組視覺回歸測試：每個案例都會在淺色與深色主題下各截一張圖並與基準圖比對。
 * 共用的環境準備（字型、tokens、動畫凍結）與主題還原都在此處理。
 */
export function describeVisual(title: string, cases: VisualCase[]): void {
  describe(title, () => {
    before(prepareVisualEnvironment);
    afterEach(() => setVisualTheme('light'));

    for (const theme of ['light', 'dark'] as const) {
      for (const visualCase of cases) {
        it(`${visualCase.name} (${theme})`, async () => {
          setVisualTheme(theme);
          const frame = await fixture<HTMLElement>(visualCase.render());
          await visualCase.setup?.(frame);
          await snapshot(frame, `${visualCase.name}-${theme}`);
        });
      }
    }
  });
}
