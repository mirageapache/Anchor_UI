/**
 * 含有可聚焦內容的元素（Tabs 判斷面板是否需要自己成為 Tab 停留點）。
 *
 * 元件庫的元件把可聚焦的部分放在 Shadow DOM 裡，選擇器看不到：一定可聚焦的元件（或屬性組合）要列在
 * `LIBRARY_FOCUSABLE`，新增有互動部分的元件時一併加入。只列確定可聚焦的情況：多列會讓沒有可聚焦內容的面板
 * 失去停留點，少列只是多一個停留點。頁面層級的元件（Navbar、Footer）不會放在分頁面板裡，不列入。
 */
const NATIVE_FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled], [type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'summary',
  'iframe',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"])',
];

const LIBRARY_FOCUSABLE = [
  ...[
    'button',
    'icon-button',
    'input',
    'select',
    'segmented',
    'switch',
    'checkbox',
    'favorite-btn',
    'dropzone',
  ].map((name) => `aui-${name}:not([disabled])`),
  'aui-card[href]',
  'aui-tag[removable]',
  'aui-tag[interactive]',
  'aui-accordion',
  'aui-code-view',
];

export const FOCUSABLE_CONTENT = [...NATIVE_FOCUSABLE, ...LIBRARY_FOCUSABLE].join(',');
