import 'zone.js';
import { provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

// 引入 Anchor UI 核心樣式與 Web Component 註冊
import '@anchor-ui/core/tokens.css';
import '@anchor-ui/core/styles.css';
import '@anchor-ui/core';

// Angular 21 預設為 zoneless；本範例以 zone.js 驗證元件庫在 zone 變更偵測下的行為
// （zoneless 由 smoke/angular-ssr 涵蓋），測試的 TestBed 也使用相同設定。
bootstrapApplication(AppComponent, {
  providers: [provideZoneChangeDetection({ eventCoalescing: true })],
}).catch((err) => console.error(err));
