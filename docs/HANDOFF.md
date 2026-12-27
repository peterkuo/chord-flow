# 專案交接

## 狀態：本機已驗收提交，待 GH 發布員單線建倉與 Pages 發布

> **交付日期**：2026-12-26（Asia/Taipei）
> **專案路徑**：`C:\projects\webApp\chord-flow`（獨立 Git 儲存庫，分支 `main`）
> **目前版號**：`v001 · Beta`（`version.js` 為 `const RELEASE = 'v001';`）
> **GH 單線解耦聲明**：本對話依規範禁止執行 `gh repo create`、禁止空等 `gh-throttle.mjs` 冷卻、禁止推送 GitHub 或修改 `webApps` 公開清單。請「**GH 發布員**」接手單線建倉、推送 `main`、啟用 Pages、線上驗收並投遞 `directory-queue`。

## 目標與使用情境

- 來源：9 人陪審團公投榜 **#098｜和弦進行產生器 Chord Flow**（音樂音訊與樂器學習），對標 Suggester / Chordbot。
- 80/20 純淨核心：免帳號、零內購、零試聽上限、零廣告、3 秒即開。調性順階和弦＋借用／副屬和弦全解鎖推薦、平滑聲部導進 Web Audio 即點即播伴奏、2 音階 SVG 鍵盤、標準 MIDI (`.mid`) 匯出、進行譜複製／列印／下載 `.txt`、分享連結（`#c=...`）與收藏庫一鍵 JSON 備份。
- 目標裝置：全裝置 RWD（桌面 `1280×800` 雙欄工作區、手機 `390×844` 與橫向 `844×390` 單欄大觸控區）。

## 已確認規格與發布目的地（待 GH 發布員建倉）

| 欄位 | 值 |
| --- | --- |
| 儲存庫名稱 | `chord-flow`（Public） |
| 預期擁有者 | `peterkuo` |
| 分支／Pages 來源 | `main` 根目錄（含 `.nojekyll`） |
| 預期正式網址 | `https://peterkuo.github.io/chord-flow/` |
| 英文 About | `Offline chord progression generator with diatonic & borrowed chord suggestions, instant Web Audio accompaniment, chord sheets and MIDI export.` |
| GoatCounter 端點 | `https://taione.goatcounter.com/count`（固定路徑 `/chord-flow/`、標題 `chord-flow`） |
| 意見回饋連結 | `https://peterkuo.github.io/webApps/feedback/?app=chord-flow&v=v001&lang=<lang>` |
| 公開目錄標籤 | `Beta`（`tools/directory-names.json` 已填妥全 18 語系名稱） |
| 分類屬性 | (C) 可泛化工具（不標記 `data-region`） |

## 檔案分工、資料保存、版本與快取機制

- `index.html`：主頁面與 3 個 `<dialog>`（第一個固定為 `#helpDialog` 以相容 `site.js` 更新提示；另有 `#chartDialog`、`#libraryDialog`）。
- `style.css`：暖紙／森林綠克制視覺系統（無 `@import`、無 `url()`、無 emoji 主圖示、支援 `env(safe-area-inset-top) + var(--top-gap)` 與 RTL／長字串防爆版）。
- `music.js`：純樂理核心（零 DOM 依賴，支援 Node 單測）——12 音高、智慧升降號拼字、6 種音階、19 種和弦性質與轉位、順階／副屬／借用和弦推薦、平滑聲部導進、8 組經典範例進行、共用伴奏事件產生器、SMF Format 0 `.mid` 編碼器、進行譜文字產生器、URL `#c=` 編解碼與防損毀消毒。
- `audio.js`：零依賴 Web Audio API 伴奏合成器（4 音色、6 伴奏律動、節拍器 click、主音量與軟壓縮、iOS Safari 手勢解鎖 `resume()`、安全停播無爆音）。
- `app.js`：雙語 UI（`en` + `zh-TW`）、30 步 Undo/Redo、播放／編輯／試聽／移調／收藏庫與 JSON 備份還原。
- `locales.js`：18 語系標準外殼／說明／安裝／更新／歷史版本字串。
- `site.js`／`download.js`／`versions.js`／`sw.js`：雙快取隔離（瀏覽器自動查版 vs 主畫面手動更新）、`canApplyUpdate()` 播放中不中斷、離線下載與 GoatCounter 隱私隔離。
- `localStorage` 鍵：`chord-flow.language`、`chord-flow.state`、`chord-flow.saved`（損毀 JSON 自動回復預設 Pop Anthem）。
- `icons/app-{180,192,512}.png`：由 `tools/icons.mjs` 產製的原創森林綠幾何和弦階梯圖示（後續勿隨意覆蓋自訂版本）。
- `offline.html`：由 `node tools/prepare-preview.mjs` 內嵌產生之固定單檔離線版（已驗證無外部依賴，僅保留白名單回饋連結）。

## 單檔離線版產生、授權與素材來源

- 全部程式碼、音色合成、MIDI 編碼、SVG 圖示與 PNG icon 皆為原創自製，無任何外部 CDN、字型、取樣音效或第三方函式庫。
- MIT License（`LICENSE`，© 2026 TaiOne），詳細清查見 [RIGHTS.md](RIGHTS.md)。

## 預覽、測試與驗收指令

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

共用庫檢查：

```sh
node tools/stability-lint.mjs chord-flow
node tools/stability-smoke.mjs chord-flow
```

## 已測項目與結果、待實測項目

- `node tools/prepare-preview.mjs`：PASS（產出 `v001` 與 `offline.html`）
- `node --test tools/verify.mjs`：PASS（19/19 全過，含 18 語系外殼、18 語目錄名稱、`offline.html` 完整性、`fixedHTML` 隔離、`GoatCounter` 隱私隔離、SW 快取清單、孤兒控件掃描）
- `webapp-kit` `stability-lint.mjs chord-flow`：PASS（0 error, 0 warn）
- `webapp-kit` `stability-smoke.mjs chord-flow`：PASS（5/5 gates）
- 無頭 Edge 完整驗收腳本（測畢已刪除）：PASS — `syntax/ids/paths | music+MIDI unit tests | desktop 1280x800 | mobile 390x844 | landscape 844x390 | de+ar RTL | corrupt storage | file:// offline.html | 0 errors`（含 0 `console.error`／`pageerror`／失敗請求、桌機 Hit-Test、手機 ≥ 44px 觸控高度、繁中切換、推薦和弦加入／Undo／Redo、七和弦切換、Jazz 範例載入、移調、播放／停止狀態切換、進行譜彈窗、收藏庫儲存與重整還原）。
- **實機待測項目**：iOS Safari 實機解鎖音訊與靜音鍵行為、加入主畫面圖示名稱與頂部安全區、Android Chrome 安裝與獨立更新流程、匯出 `.mid` 丟入 GarageBand / Logic / MuseScore 試聽核對。

## 已知限制與下一步

- Beta 階段產品專屬音樂文案為中英雙語（`en` + `zh-TW`）；其他 16 語系暫時回退英文，轉正前一次補齊並通過 5 角色黑盒假人驗貨（Persona QA）。
- 本機已完成驗收、登記 `catalog.local` 與釋放專案鎖；下一步交由「GH 發布員」單線完成 GitHub 建倉、推送 `main`、啟用 Pages、線上驗收與投遞 `directory-queue`。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T16:41:52.046Z
- **GitHub 儲存庫**：https://github.com/peterkuo/chord-flow（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/chord-flow/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs chord-flow --sync --queue` 投遞至 `webApps` 待合批收錄。

## Wave 2 修繕紀錄（v002，2026-12-27）
- 補齊 R105 `[hidden] { display: none !important; }` 與 `#toast:not(:popover-open) { display: none; }`。
- 將 `#language` 語言選單移入 `#helpDialog` 頂端（R100/R127），修正手機端 `.topbar` 折行，維持單行。
- 補齊 R110 `#moreApps` 回主頁連結與全 18 語系 `viewMoreApps`（同步放行於 `tools/history.mjs` 與 `tools/verify.mjs` 離線檢查白名單）。
- 手機端 `.step-btn`、`preset-pill`、`.seg-btn`、`.tiny-toggle`、`.root-btn`、`.qual-btn`、`.inv-btn`、`.beat-btn`、`#bassSelect` 觸控高度統一提升至 ≥ 44px。
- 驗收：`tools/prepare-preview.mjs`（v002＋`offline.html`）、`tools/verify.mjs`（19/19 PASS）、`stability-lint.mjs chord-flow`（0 error / 0 warn）、`stability-smoke.mjs chord-flow`（8/8 gates PASS）。
