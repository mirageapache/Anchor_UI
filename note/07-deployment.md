# 部署與發布操作筆記

> 對應任務：Phase 2 TASK-205（發布）；Phase 3 TASK-308（Storybook 預覽部署）；Phase 4 TASK-405（自動發布流程：`v1.2.0-beta` 之前為 release-please，之後改為推送 tag 發布；npm registry 發布尚未建置）
> 正式流程規範見 [`doc/anchor-ui-release-guide.md`](../doc/anchor-ui-release-guide.md)，版號觀念見 [06-semver-release.md](./06-semver-release.md)。本篇是「忘記怎麼做時照著做」的操作速查。

## 1. 這個專案的「部署」是什麼

Anchor UI 是元件庫，不是網站，所以沒有「部署到伺服器」這件事。目前的部署指的是**發布一個版本**：

| 項目                         | 現況                                                                                           |
| ---------------------------- | ---------------------------------------------------------------------------------------------- |
| 版本發布                     | ✅ 推送 `v<版號>` tag → CI 驗證、打包並建立附上 tarball 的 GitHub Release                      |
| 交付給其他專案               | ✅ 以 Release 的 tarball 網址安裝（見第 3 節），或本機用 yalc                                  |
| Storybook 線上文件與 PR 預覽 | ✅ 已啟用（Phase 3 TASK-308，見第 6 節）：PR 預覽自動部署並留言連結，`main` 更新時發布線上文件 |
| 發布到 npm registry          | ❌ 尚未建置                                                                                    |

Phase 1 做過的那次部署，就是發布 `v0.1.0-alpha`（PR #2 + tag），產物在 [GitHub Releases](https://github.com/mirageapache/Anchor_UI/releases)。

## 2. 發布一個版本

何時發布、版號為何由自己決定：推送 `v<版號>` tag 後，驗證、CI、打包與發布全部自動完成。版號只來自 tag，`package.json` 的 `version` 固定為 `0.0.0-development`，不要修改。完整說明見 [`doc/anchor-ui-release-guide.md`](../doc/anchor-ui-release-guide.md) 第二節。

1. **預覽版**：在 `develop` 上（已 pull、已 push）

   ```bash
   pnpm release:tag                 # 顯示上一個版本與建議的版號
   pnpm release:tag 1.3.0-beta.1    # 檢查並預覽版本說明，確認後建立並推送 tag
   ```

2. **正式版**：先開 `develop → main` 的 PR 並合併（merge commit），再到 `main` 上 `git pull` 後 `pnpm release:tag 1.3.0`。
3. 之後自動完成：驗證 tag（格式、分支、版號順序）→ 等該 commit 的 CI → 以 tag 的版號建置打包 → 產生版本說明 → 公開附上 tarball 的 Release（預覽版標為 Pre-release）。
4. 查看結果：

   ```bash
   gh run list --workflow release.yml --limit 3
   gh release view v<版號>
   ```

5. 發布後更新 `doc/anchor-ui-release-guide.md` 的里程碑表格。

規則：預覽版可從 `develop` 或 `main` 發布，且必須比所有既有版本新；正式版只能從 `main` 發布，且必須比所有既有正式版新。不符合時 CI 在打包前就會中止。

（建議）推送前預演：`pnpm release:tag <版號> --dry-run`、`RELEASE_TAG=v<版號> pnpm release:pack` 與 `pnpm smoke`。

## 3. 在其他專案導入元件庫

> 完整說明與各框架的程式碼範例見 [README「在其他專案中導入」](../README.md#在其他專案中導入-installation)。本節是操作清單與踩過的坑。
> 以下流程已於 2026-11-15 用 `v0.2.0-beta` 實測：在全新的 Vite + TypeScript 專案以網址安裝、建置成功，只引用 Button 時打包結果不含 Modal、Toast、Tooltip 與 floating-ui。

### 導入清單

1. **確認前置條件**：專案有打包工具（Vite、Angular CLI、webpack），TypeScript 的 `moduleResolution` 為 `bundler` / `node16` / `nodenext`。
2. **安裝**（以 Release 附檔網址，repo 公開不需登入）：
   ```bash
   npm install https://github.com/mirageapache/Anchor_UI/releases/download/v0.2.0-beta/anchor-ui-core-0.2.0-beta.tgz
   ```
   網址格式固定為 `.../releases/download/v<版號>/anchor-ui-core-<版號>.tgz`。
3. **載入樣式**（二擇一）：新專案用 `@anchor-ui/core/styles.css`（tokens + 全域 reset）；已有自己 reset 的專案只用 `@anchor-ui/core/tokens.css`。
4. **載入字型**：Inter 與 JetBrains Mono 需自行引入（README「載入字型」）。
5. **註冊元件**：按需 `import '@anchor-ui/core/button';`，或全量 `import '@anchor-ui/core';`。
6. **框架設定**：
   - Vue 3：`vite.config.ts` 設定 `compilerOptions.isCustomElement: (tag) => tag.startsWith('aui-')`。
   - Angular：元件加 `schemas: [CUSTOM_ELEMENTS_SCHEMA]`；樣式加進 `angular.json` 的 `styles`（`node_modules/@anchor-ui/core/dist/styles.css`）；表單雙向綁定需加 `ngDefaultControl`。
7. **確認**：畫面上 `<aui-button>` 有樣式、切換 `<html data-theme="dark">` 會變深色。

### 導入時的注意事項

| 狀況                                                    | 原因與處理                                                                                                                                                                                                                 |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 安裝時提示 `@anchor-ui/core` 有 `prepare: husky` 待核准 | 只發生在 `v0.2.0-beta`（含）以前的 tarball：發布的 `package.json` 帶著本元件庫開發用的 `prepare` 腳本。**不要核准**，略過即可，安裝本身已成功。之後的版本由 `scripts/pack.mjs` 打包，已不含此腳本（`pnpm smoke` 會檢查）。 |
| TypeScript 對 CSS import 報 `TS2882`                    | 缺少 Vite 的 CSS 型別宣告，加上 `/// <reference types="vite/client" />`（Vite 範本的 `src/vite-env.d.ts` 預設已有）。                                                                                                      |
| 同時載入 `tokens.css` 與 `styles.css`                   | `styles.css` 已包含 tokens，重複載入無害但多餘，只留一個。                                                                                                                                                                 |
| 只想按需載入，卻需要切換主題                            | `setTheme` 等函式只在全量入口，引用會註冊所有元件。改為直接設定 `document.documentElement.dataset.theme = 'dark'`。                                                                                                        |
| 放進 `<aui-field>` 的 `<aui-input>` 沒有作用            | Field 只自動註冊自己渲染的 `<aui-icon-button>`，放進去的 Input / Output / Segmented 要另外 import。                                                                                                                        |
| Vue 出現「Failed to resolve component: aui-xxx」        | 沒有設定 `isCustomElement`。                                                                                                                                                                                               |
| Angular 範本報「'aui-xxx' is not a known element」      | 該元件沒有加 `CUSTOM_ELEMENTS_SCHEMA`。                                                                                                                                                                                    |
| `npm update` 沒有升級元件庫                             | 以網址安裝的相依版本由網址決定，升級要用新版網址重新 `npm install`。                                                                                                                                                       |

### 本機開發時即時同步（yalc）

```bash
# 在 Anchor UI
pnpm yalc:publish

# 在消費端專案
npx yalc add @anchor-ui/core && pnpm install

# 回到 Anchor UI，邊改邊同步
pnpm dev:yalc
```

結束後在消費端執行 `npx yalc remove @anchor-ui/core`，避免把 `file:.yalc` 提交進版控。

## 4. 常見陷阱

| 狀況                                        | 原因與處理                                                                                                                                                                                                          |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tag 推錯了（版號或 commit），還沒發布       | 刪除遠端與本機的 tag 後重打：`git push origin :refs/tags/<tag> && git tag -d <tag>`。已經發布的版本不要刪除或移動 tag，改發下一個版號。                                                                             |
| `Verify the tag can be released` 失敗       | tag 不符合發布規則（分支或版號順序，log 列出原因）。此時還沒有 Release，刪除 tag 改正後再推送。                                                                                                                     |
| `Wait for required CI checks to pass` 失敗  | 該 commit 的 CI 未通過。修正後在新的 commit 上打新的版號；偶發失敗時重跑 CI，再重跑 Release workflow。                                                                                                              |
| `Publish GitHub Release` job 失敗           | 修正後重跑失敗的 job，或 Actions → Release → Run workflow 輸入 tag。已公開的 Release 不會被覆蓋（需要時勾選 `overwrite-published`）。                                                                               |
| 從 GitHub 網頁建立了 Release                | 網頁發布 Release 時會建立 tag 並觸發發布，但 Release 已公開，workflow 不會覆蓋，結果沒有 tarball。刪除該 Release 與 tag（`gh release delete <tag> --cleanup-tag --yes`、`git tag -d <tag>`），改用推送 tag 的方式。 |
| Windows 建置時找不到 `#module-sync-enabled` | 目錄太深超過 260 字元路徑限制，換到路徑較短的目錄建置。                                                                                                                                                             |
| 手動 `npm pack` 產出壞掉的 tarball          | 建置失敗時 `npm pack` 仍會打包。一律用 `pnpm release:pack`，任一步驟失敗就不會打包。                                                                                                                                |
| 發布後切回 `develop` 時 `package.json` 擋住 | commit 時 lint-staged 的 prettier 改寫了換行符號，內容沒變；`git diff` 確認無實質差異後 `git restore package.json`。                                                                                                |

## 5. 之後會改變的部分

- **發布到 npm registry / GitHub Packages**：在 `release.yml` 公開 Release 後加上 `npm publish release/<檔名>.tgz`（必須發布 `scripts/pack.mjs` 產出的 tarball）。

## 6. Storybook 線上文件與 PR 預覽（GitHub Pages）

由 `.github/workflows/storybook-preview.yml` 自動處理，平常不需要手動操作：

| 事件                             | 結果                                                                                             |
| -------------------------------- | ------------------------------------------------------------------------------------------------ |
| 以 `main` 為目標的 PR 開啟／推送 | 建置 Storybook，部署到 `pr-preview/pr-<編號>/`，並在 PR 留言預覽連結（重新部署時更新同一則留言） |
| PR 關閉（合併或放棄）            | 移除該 PR 的預覽，留言改為「已移除」                                                             |
| `main` 更新                      | 部署到站台根目錄（線上元件文件），各 PR 的預覽保留                                               |

網址（`<owner>` 為小寫的帳號名稱）：

- 線上文件：`https://<owner>.github.io/Anchor_UI/`
- PR 預覽：`https://<owner>.github.io/Anchor_UI/pr-preview/pr-<編號>/`

### 一次性設定：啟用 GitHub Pages

workflow 會把網站推送到 `gh-pages` 分支，但要在 repo 啟用 Pages 之後網址才會生效：

1. 先讓 workflow 跑過一次（開一個以 `main` 為目標的 PR，或合併到 `main`），產生 `gh-pages` 分支。
2. 到 repo 的 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `gh-pages`、資料夾選 `/ (root)`，儲存。
   也可以用指令：
   ```bash
   gh api -X POST repos/<owner>/Anchor_UI/pages -f "source[branch]=gh-pages" -f "source[path]=/"
   ```
3. 約一分鐘後開啟上面的網址確認。

> Pages 站台是公開的。repo 為公開時沒有額外影響；若日後改為私有，預覽內容仍可能公開（視方案而定），需重新評估。

### 運作方式與限制

- **權限分離**：建置 job 只有讀取權限；只有部署／清除 job 取得 `contents: write` 與 `pull-requests: write`，
  而且只執行 `scripts/pages-deploy.mjs` 與 `scripts/pr-preview-comment.mjs`，不安裝任何相依。
- **協作者可經由 PR 改寫站台**：deploy job 執行的是 PR 分支上的部署腳本，能在本 repo 開分支的人可以不經審查改寫 `gh-pages`（包含線上文件）。單人維護時可接受；多人協作時請留意。
- **PR 關閉時的清除**由 `pull_request` 的 `closed` 觸發，取出的是 `main` 上的腳本（不執行 PR 的程式碼）。GitHub 自 2026-12-02 起對 public repo 預設封鎖 `pull_request_target`，因此不再使用它。PR 有合併衝突時 `pull_request` 不會觸發，這類 PR 留下的預覽在下次部署 `main` 時移除（比對開啟中的 PR）。
- **自訂網域**：部署到根目錄時會保留 `CNAME`；另在 repo 的 Variables 設定 `PAGES_BASE_URL`，PR 留言才會使用自訂網域的網址。
- **部署頻率**：以分支為來源的 Pages 每小時約可建置 10 次（軟性限制），短時間內大量推送時較新的內容可能延後出現。
- **來自 fork 的 PR 不會有預覽**：fork 的 PR 取得的權杖是唯讀的，無法推送也無法留言；Storybook 仍會建置，可從 artifact 下載。
- **同時部署**：多個 PR 同時推送 `gh-pages` 時，腳本會重新取得最新內容後重試，不會互相覆蓋。
- **Pages 的延遲**：推送後約一分鐘才會反映，剛部署完看到舊版或 404 屬正常。
- **本機測試**：`pnpm test:scripts` 以本機的暫存 repo 與假的 API 伺服器測試部署與留言腳本。也可以手動演練：
  ```bash
  pnpm build-storybook
  git init --bare /tmp/pages.git
  node scripts/pages-deploy.mjs --source storybook-static --target pr-preview/pr-1 --remote /tmp/pages.git
  ```

### 常見狀況

| 狀況                    | 原因與處理                                                                                                                                                                                                                                     |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 預覽連結是 404          | Pages 尚未啟用（見上方一次性設定），或剛部署完還沒反映（等一分鐘）。                                                                                                                                                                           |
| PR 沒有出現預覽留言     | PR 來自 fork；或 PR 的目標分支不是 `main`（workflow 只處理以 `main` 為目標的 PR）。                                                                                                                                                            |
| PR 關閉後預覽還在       | 清除 job 失敗或被取消、PR 關閉後有人重新執行了舊的部署，或 PR 在部署預覽後把目標分支改成 `main` 以外的分支才關閉（清除只處理以 `main` 為目標的 PR）。手動執行：`node scripts/pages-deploy.mjs --remove pr-preview/pr-<編號>`（需有推送權限）。 |
| `gh-pages` 分支越來越大 | 每次部署都是一個 commit。必要時可刪除分支後重新部署 `main`（預覽會在各 PR 下次推送時重建）。                                                                                                                                                   |
| 部署 job 顯示推送失敗   | 連續重試後仍被拒絕（極少見）。重新執行該 job 即可。                                                                                                                                                                                            |
