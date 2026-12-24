/// <reference types="vitest" />
import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';

// https://vite.dev/config/
export default defineConfig({
  plugins: [angular()],
  test: {
    globals: true,
    environment: 'happy-dom',
    // 預設的 forks 在 worker 數少於測試檔數時（例如 CI 的少核心機器）會讓後面的測試檔失敗：
    // zone.js 修補過的 addEventListener 留在行程裡，而全域的 Zone 已不存在（ReferenceError: Zone is not defined）。
    // threads 沒有這個問題（以 --maxWorkers=1 驗證）。
    pool: 'threads',
    setupFiles: ['./src/test-setup.ts'],
  },
});
