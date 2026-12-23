/**
 * Anchor UI — 英文訊息表。
 *
 * ```ts
 * import { registerLocale } from '@anchor-ui/core/locale';
 * import { en } from '@anchor-ui/core/locales/en';
 *
 * registerLocale('en', en); // <html lang="en">（以及 en-US 等）的頁面改用英文
 * ```
 */

import type { AuiLocaleStrings } from '../locale.js';

export const en: AuiLocaleStrings = {
  status: {
    success: 'Success',
    warning: 'Warning',
    error: 'Error',
    info: 'Info',
    loading: 'Loading',
    prefix: '{status}: ',
  },
  toast: { close: 'Close notification', region: 'Notifications' },
  alert: {
    confirm: 'OK',
    cancel: 'Cancel',
    alertName: 'Alert',
    confirmName: 'Confirm',
    promptName: 'Input',
  },
  dialog: { close: 'Close' },
  breadcrumb: { label: 'Breadcrumb' },
  codeView: { label: 'Code', foldLabel: 'Lines {start}–{end}' },
  dropzone: {
    heading: 'Drop files here or click to choose',
    accept: 'Supported formats: {formats}',
    invalidType: 'Unsupported file type: {name}',
    tooMany: 'Only one file can be selected; the first file was used',
    listSeparator: ', ',
    more: ' … (+{count})',
  },
  favoriteButton: { label: 'Favorite' },
  field: { copy: 'Copy {label}', copied: 'Copied!', clear: 'Clear', clearName: 'Clear {label}' },
  footer: {
    columnsLabel: 'Site navigation',
    linksLabel: 'Footer links',
    external: '{label} (opens in a new tab)',
  },
  iconButton: {
    copy: 'Copy',
    download: 'Download',
    confirm: 'Confirm',
    close: 'Close',
    refresh: 'Refresh',
    external: 'Open in a new tab',
    more: 'More options',
    copied: 'Copied!',
    downloaded: 'Downloaded!',
    success: 'Done!',
    error: 'Something went wrong',
    fallbackName: 'Button',
  },
  navbar: {
    search: 'Search',
    navLabel: 'Main',
    menu: 'Open menu',
    theme: 'Dark mode',
    themeMode: 'Theme: {mode}',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
    keyCtrl: 'Ctrl',
    keyMeta: 'Win',
    keyAlt: 'Alt',
    keyShift: 'Shift',
  },
  progress: { label: 'Progress' },
  segmented: { required: 'Please select one of these options.' },
  tag: { remove: 'Remove tag' },
};
