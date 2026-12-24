# Anchor UI — 版本與發布流程 (Release Guide)

> 對應任務：Phase 2 TASK-205「版本與發布產物規範」、Phase 4 TASK-405「CD 自動化發布管線」。
> 發布以 **tag 觸發**：何時發布、發布哪個版號由維護者決定（推送 `v<版號>` tag），之後的驗證、CI、打包與發布全部自動執行。
> `v0.3.0` ～ `v1.2.0-beta` 曾以 [release-please](https://github.com/googleapis/release-please) 自動計算版號並開 release PR；`v1.2.0-beta` 之後改為現在的做法（版號由人決定，`develop` 也能直接發布預覽版）。
> 觀念說明見 [`note/06-semver-release.md`](../note/06-semver-release.md)。

---

## 一、版號規範

- 遵循 [SemVer 2.0.0](https://semver.org/lang/zh-TW/)。**版號的唯一來源是 tag**：`v1.3.0-beta.1` 發布的套件版號就是 `1.3.0-beta.1`，建置時寫入 `VERSION` 常數與 tarball 的 `package.json`。
- repo 中 `package.json` 的 `version` 固定為 `0.0.0-development`，不隨發布修改（本機建置、`pnpm smoke`、yalc 同步使用這個版號）。要知道目前發布到哪一版，看 tag 或 [GitHub Releases](https://github.com/mirageapache/Anchor_UI/releases)。
- 每個 Phase 先發布預覽版（`-beta.N`）供導入專案試用，測試通過後再發布正式版。

| 里程碑  | 版號            | 狀態                                                                                                           |
| ------- | --------------- | -------------------------------------------------------------------------------------------------------------- |
| Phase 0 | `v0.0.1`        | —                                                                                                              |
| Phase 1 | `v0.1.0-alpha`  | ✅ 已發布（PR #2 補記，tag 指向合併 commit `d4ea1dd`）                                                         |
| Phase 2 | `v0.2.0-beta`   | ✅ 已發布（PR #8，tag 指向合併 commit `4e71eb9`）                                                              |
| Phase 3 | `v0.3.0-beta`   | ✅ 已發布（PR #11，tag 指向合併 commit `c8af105`；最後一次手動發布）                                           |
| Phase 3 | `v0.3.0`        | ✅ 已發布（PR #17，第一次由 release-please 自動發布，tag 指向合併 commit `84ed768`）                           |
| Phase 4 | `v1.0.0-beta`   | ✅ 已發布（PR #20，tag 指向合併 commit `f652daf`）                                                             |
| Phase 4 | `v1.0.0-beta.1` | ✅ 已發布（PR #38，tag 指向合併 commit `d622271`）                                                             |
| Phase 4 | `v1.0.0`        | ✅ 已發布（PR #40，以 `Release-As: 1.0.0` 發布，tag 指向合併 commit `2bf4299`）                                |
| Phase 5 | `v1.1.0-beta`   | ✅ 已發布（PR #42，tag 指向合併 commit `650c3dc`）                                                             |
| Phase 5 | `v1.1.0-beta.1` | ✅ 已發布（PR #48，tag 指向合併 commit `e72326e`）                                                             |
| Phase 5 | `v1.1.0-beta.2` | ✅ 已發布（PR #62，tag 指向合併 commit `58d2380`）                                                             |
| Phase 5 | `v1.1.0`        | ✅ 已發布（業務專案驗證 `v1.1.0-beta.2` 通過，以 `Release-As: 1.1.0` 發布）                                    |
| Phase 6 | `v1.2.0-beta`   | ✅ 已發布（PR #71，最後一次由 release-please 發布，tag 指向合併 commit `0accaf2`）                             |
| Phase 6 | `v1.2.0-beta.1` | ✅ 已發布（第一次以推送 tag 發布，tag 在 `develop` 的 commit `e370a2b`；元件程式碼與 `v1.2.0-beta` 相同）      |
| Phase 6 | `v1.2.0`        | ✅ 已發布（業務專案驗證 `v1.2.0-beta.1` 通過，PR #80 合併後在 `main` 推送 tag，tag 指向合併 commit `66461d3`） |
| 1.3.0   | `v1.3.0-beta`   | ✅ 已發布（PR #84，tag 在 `develop` 的合併 commit `6451bdb`）                                                  |
| 1.3.0   | `v1.3.0-beta.1` | ✅ 已發布（PR #85、#86：code review 與業務專案整合測試的修正，tag 在 `develop` 的合併 commit `3917e24`）       |
| 1.3.0   | `v1.3.0`        | ✅ 已發布（業務專案驗收 `v1.3.0-beta.1` 通過，PR #87 合併後在 `main` 推送 tag，tag 指向合併 commit `e3dd7ed`） |

- Git Tag 名稱為 `v` + 版號。預覽版一律帶編號：`v1.3.0-beta.1`、`v1.3.0-beta.2`…（`v1.2.0-beta` 之前沿用 release-please 的 `-beta`、`-beta.1` 命名，`-beta` 視為第 0 個）。
- 不使用建置資訊（`+…`）：套件管理器比較版本時會忽略它。

### 發布規則（打包前由 CI 檢查，任一不符即中止）

| 規則           | 預覽版（`v1.3.0-beta.1`）                                                  | 正式版（`v1.3.0`）                                     |
| -------------- | -------------------------------------------------------------------------- | ------------------------------------------------------ |
| 所在分支       | tag 指向的 commit 在 `develop` 或 `main` 上                                | 只能在 `main` 上（先把 `develop` 合併進 `main`）       |
| 版號順序       | 必須比**所有**既有版本新                                                   | 必須比所有既有**正式版**新（可在更新的預覽版之後發布） |
| CI             | 該 commit 的必要檢查全部通過（推送 tag 時會在這個 commit 上完整跑一次 CI） | 同左                                                   |
| GitHub Release | 標為 Pre-release                                                           | 標為 Latest                                            |

規則實作在 `scripts/verify-release.mjs`（`checkRelease`）與 `scripts/release-version.mjs`（`checkVersionOrder`），測試在同目錄的 `*.test.mjs`。

---

## 二、發布流程

```text
develop 上開發（照常經 PR 合併）
   │
   ├─ 發布預覽版：在 develop 上打 v1.3.0-beta.1 並推送 ──┐
   │                                                     │
   └─ 發布正式版：develop ──PR──▶ main，                 │
                  在 main 上打 v1.3.0 並推送 ────────────┤
                                                         ▼
       release.yml：驗證 tag（格式、分支、版號順序）→ 等待該 commit 的必要 CI
                    → pnpm release:pack（以 tag 的版號建置、驗證、打包）
                    → 依 Conventional Commits 產生版本說明 → 公開附上 tarball 的 GitHub Release
```

### 1. 平常開發

照常在 `develop` 開發，透過 PR 合併。commit 訊息仍須符合 Conventional Commits（commitlint 強制），**它就是版本說明的內容**，請寫成使用者看得懂的描述：

- 版本說明只列出 `feat`（新功能）、`fix`（錯誤修正）、`perf`（效能改進）、`revert`（還原），`docs`、`chore`、`ci` 等不列入。
- 破壞性變更（`feat!:` 或 `BREAKING CHANGE:` footer）另外列在最前面。
- 合併 commit 不列入（PR 標題不影響版本說明，不再需要刻意避開 Conventional Commits 格式）。

### 2. 發布預覽版

在 `develop` 上（已推送、與 `origin/develop` 一致）執行：

```bash
git switch develop && git pull
pnpm release:tag                 # 顯示上一個版本與建議的版號（不建立 tag）
pnpm release:tag 1.3.0-beta.1    # 檢查、預覽版本說明，確認後建立並推送 v1.3.0-beta.1
```

`release:tag` 在推送前做與 CI 相同的檢查，另外確認工作目錄沒有未提交的變更、本機與 `origin` 一致、tag 尚未存在。`--dry-run` 只檢查不推送；非互動環境加 `--yes`。

不用這個指令也可以：`git tag -a v1.3.0-beta.1 -m v1.3.0-beta.1 && git push origin v1.3.0-beta.1`，CI 一樣會檢查。

### 3. 發布正式版

預覽版測試通過後：

1. 開 `develop → main` 的 PR，CI 通過後合併（**用 merge commit**，讓 `main` 與 `develop` 的歷史一致）。
2. 在 `main` 上打正式版的 tag：

   ```bash
   git switch main && git pull
   pnpm release:tag 1.3.0
   ```

正式版的程式碼應與測試過的預覽版相同：從預覽版到正式版之間只合併 bug 修正，新功能先留在 `develop`（或等正式版發布後再合併）。

### 4. 發布之後

約 10～15 分鐘（含等待 CI）後完成，進度見 Actions → Release，結果見 `gh release view v<版號>` 或 [GitHub Releases](https://github.com/mirageapache/Anchor_UI/releases)。版本說明也會寫在 workflow 的 job summary。

- 不需要把 `main` 合併回 `develop`：版號不在 commit 中，發布不會修改任何分支。
- 直接修在 `main` 上的緊急修正（hotfix），發布後記得手動把 `main` 合併回 `develop`。
- `CHANGELOG.md` 保留到 `v1.2.0-beta` 為止的紀錄，之後的版本說明在 GitHub Releases。

### 5. 發布失敗時

| 狀況                                       | 處理方式                                                                                                                                            |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Verify the tag can be released` 失敗      | tag 不符合發布規則（log 列出原因）。刪除 tag 後改正再推送：`git push origin :refs/tags/v<版號> && git tag -d v<版號>`。這時還沒有建立任何 Release。 |
| `Wait for required CI checks to pass` 失敗 | 該 commit 的 CI 未通過。修正後在新的 commit 上打**新的版號**（不要移動已推送的 tag）；確定是偶發失敗時，重跑 CI 後再重跑 Release workflow。         |
| 建置、打包或發布步驟失敗                   | 修正原因後重跑失敗的 job，或在 Actions → Release → Run workflow 輸入 tag 手動執行。Release 尚未建立或仍是草稿時會附上 tarball 並公開。              |
| Release 已公開，需要重新打包               | 預設不覆蓋：重新建置的檔案與原本不同，以雜湊鎖定的使用端會安裝失敗。應發布新的版號；確實需要覆蓋時手動執行並勾選 `overwrite-published`。            |
| tag 推錯了（版號或 commit 錯誤），還沒發布 | 刪除遠端與本機的 tag（同第一列）。已經發布的版本不要刪除或移動 tag，改發下一個版號。                                                                |

---

## 三、一次性設定

- **不需要額外的 secret**：全程使用 `GITHUB_TOKEN`。維護者推送的 tag 會觸發 workflow（以 `GITHUB_TOKEN` 建立的 tag 不會，所以不要讓 workflow 代為打 tag）。
- **必要檢查清單**取自 `main` 的 Ruleset，`release.yml` 以 `scripts/wait-for-ci.mjs` 等待同一份清單；改 job 名稱時要一併更新 Ruleset。每項檢查以最新一次執行為準；被取消（cancelled）的視為尚未完成，會繼續等新的一次（同一個 commit 先前推過又刪掉的 tag 會留下被取消的執行），但先前**失敗**的執行仍會讓等待立刻失敗，這時等 CI 跑完後重跑 Release workflow 即可。
- （建議）**保護 `v*` tag**：Settings → Rules → Rulesets 新增 tag ruleset，目標 `v*`，啟用「Restrict updates」與「Restrict deletions」，避免已發布的 tag 被移動或刪除（需要刪除推錯的 tag 時，由 repo 管理員 bypass）。

---

## 四、交付方式（導入 npm registry 之前）

| 情境                 | 方式                                                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 本機開發同步         | yalc：`pnpm yalc:publish`、`pnpm yalc:push`、`pnpm dev:yalc`（見 [開發指南](development.md)）                                    |
| 測試專案安裝特定版本 | 從 [GitHub Releases](https://github.com/mirageapache/Anchor_UI/releases) 下載 tarball，`npm install ./anchor-ui-core-<版號>.tgz` |

tarball 由 `scripts/pack.mjs` 產出：檔案內容與 `npm pack` 相同，但發布的 `package.json` 已移除 `prepare` 等安裝時會執行的腳本，`version` 換成 tag 的版號（`RELEASE_TAG`）。它就是實際交付的產物，因此也用來驗證發布產物本身（`exports`、`sideEffects`、`files`，見 `pnpm smoke`）。

> 之後導入 registry 發布時，必須發布這個 tarball（`npm publish release/<檔名>.tgz`，預覽版加 `--tag beta`），不可直接在 repo 根目錄執行 `npm publish`：後者會發布未清理、版號為 `0.0.0-development` 的 `package.json`。

---

## 五、發布前的檢查清單

- [ ] 版號正確：預覽版帶 `-beta.N`；正式版在 `main` 上。
- [ ] `pnpm release:tag <版號> --dry-run` 預覽的版本說明完整、描述可讀。
- [ ] 要發布正式版時，`main` 上的程式碼與測試過的預覽版相同（只多了 bug 修正）。
- [ ] （建議）本機預演：`RELEASE_TAG=v<版號> pnpm release:pack` 與 `pnpm smoke`。

---

## 六、注意事項

- **Windows 路徑長度限制**：在很深的目錄（例如暫存資料夾下的 git worktree）執行 `pnpm install` 與建置時，`node_modules/.pnpm/…` 的路徑可能超過 260 字元，Vite 會因無法解析 `#module-sync-enabled` 而建置失敗。請在路徑較短的目錄中建置。
- **建置失敗時 `npm pack` 仍會產出 tarball**：手動打包時務必確認建置成功；`pnpm release:pack` 以 `&&` 串接，任一步驟失敗就不會打包。
- **不要從 GitHub 的 Releases 頁面建立 Release**：在網頁上發布 Release 會同時建立 tag 並觸發發布，但 Release 已經公開，workflow 不會覆蓋它，結果是沒有 tarball 的 Release。一律推送 tag，由 workflow 建立 Release。
- **已發布的 tag 不要移動或重用**：使用端可能以雜湊鎖定了那個 tarball；有問題就發下一個版號。
