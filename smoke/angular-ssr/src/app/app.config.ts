import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    // Angular 21 預設不使用 zone.js（zoneless），與業務專案相同：ngModel 與事件綁定靠 signal / 事件觸發變更偵測
    provideBrowserGlobalErrorListeners(),
    // 瀏覽器沿用伺服器輸出的 DOM（hydration），而不是重新渲染
    provideClientHydration(withEventReplay()),
  ],
};
