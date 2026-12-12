import 'zone.js';
import { provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

// 只載入用到的元件入口（按需載入）；未引用的元件不得出現在打包結果中
import '@anchor-ui/core/styles.css';
import '@anchor-ui/core/button';
import '@anchor-ui/core/input';
import '@anchor-ui/core/field';
import '@anchor-ui/core/card';
import '@anchor-ui/core/toast';

// Angular 21 預設不使用 zone.js；這裡刻意以 zone.js 做變更偵測，與 smoke/angular-ssr（zoneless）互補
bootstrapApplication(AppComponent, {
  providers: [provideZoneChangeDetection({ eventCoalescing: true })],
}).catch((error) => console.error(error));
