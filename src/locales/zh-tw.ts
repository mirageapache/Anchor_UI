/**
 * Anchor UI — 繁體中文訊息表（元件內建文字的預設值）。
 * 獨立成模組，讓 src/locale.ts 與 src/internal/locale.ts 都能引用而不形成循環。
 */

import type { AuiLocaleStrings } from '../locale.js';

// 每個群組各自匯出：元件只引用自己用到的群組，打包時其餘的文字會被移除（個別入口不必帶著整份訊息表）

export const statusStrings: AuiLocaleStrings['status'] = {
  success: '成功',
  warning: '警告',
  error: '錯誤',
  info: '資訊',
  loading: '載入中',
  prefix: '{status}：',
};

export const toastStrings: AuiLocaleStrings['toast'] = { close: '關閉通知', region: '通知' };

export const alertStrings: AuiLocaleStrings['alert'] = {
  confirm: '確定',
  cancel: '取消',
  alertName: '提示',
  confirmName: '確認',
  promptName: '輸入',
};

export const dialogStrings: AuiLocaleStrings['dialog'] = { close: '關閉' };

export const breadcrumbStrings: AuiLocaleStrings['breadcrumb'] = { label: '麵包屑' };

export const codeViewStrings: AuiLocaleStrings['codeView'] = {
  label: '程式碼',
  foldLabel: '第 {start}–{end} 行',
};

export const dropzoneStrings: AuiLocaleStrings['dropzone'] = {
  heading: '拖放檔案到此處，或點擊選擇檔案',
  accept: '支援格式：{formats}',
  invalidType: '不支援的檔案格式：{name}',
  tooMany: '一次只能選擇一個檔案，已使用第一個檔案',
  listSeparator: '、',
  more: ' …（+{count}）',
};

export const favoriteButtonStrings: AuiLocaleStrings['favoriteButton'] = { label: '我的最愛' };

export const fieldStrings: AuiLocaleStrings['field'] = {
  copy: '複製 {label}',
  copied: '已複製！',
  clear: '清除',
  clearName: '清除 {label}',
};

export const footerStrings: AuiLocaleStrings['footer'] = {
  columnsLabel: '網站導覽',
  linksLabel: '頁尾連結',
  external: '{label}（另開新視窗）',
};

export const iconButtonStrings: AuiLocaleStrings['iconButton'] = {
  copy: '複製',
  download: '下載',
  confirm: '確認',
  close: '關閉',
  refresh: '重新整理',
  external: '另開新視窗',
  more: '更多選項',
  copied: '已複製！',
  downloaded: '已下載！',
  success: '操作成功！',
  error: '操作失敗',
  fallbackName: '按鈕',
};

export const navbarStrings: AuiLocaleStrings['navbar'] = {
  search: '搜尋',
  navLabel: '主要導覽',
  menu: '開啟選單',
  theme: '深色模式',
  themeMode: '主題：{mode}',
  themeLight: '淺色',
  themeDark: '深色',
  themeSystem: '跟隨系統',
  keyCtrl: 'Ctrl',
  keyMeta: 'Win',
  keyAlt: 'Alt',
  keyShift: 'Shift',
};

export const progressStrings: AuiLocaleStrings['progress'] = { label: '進度' };

export const segmentedStrings: AuiLocaleStrings['segmented'] = { required: '請選擇其中一個選項。' };

export const tagStrings: AuiLocaleStrings['tag'] = { remove: '移除標籤' };

/** 完整的繁體中文訊息表 */
export const zhTW: AuiLocaleStrings = {
  status: statusStrings,
  toast: toastStrings,
  alert: alertStrings,
  dialog: dialogStrings,
  breadcrumb: breadcrumbStrings,
  codeView: codeViewStrings,
  dropzone: dropzoneStrings,
  favoriteButton: favoriteButtonStrings,
  field: fieldStrings,
  footer: footerStrings,
  iconButton: iconButtonStrings,
  navbar: navbarStrings,
  progress: progressStrings,
  segmented: segmentedStrings,
  tag: tagStrings,
};
