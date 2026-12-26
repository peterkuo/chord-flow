# chord-flow 專案規則

此為獨立的 GitHub Pages 純靜態 Web App（**和弦進行產生器 Chord Flow**，9 人陪審團公投榜 #098），無後端、免登入、零廣告、零執行期外部 CDN。先讀共用庫 `../webapp-kit/AGENTS.md` 及其共用章節；無法存取時讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案具體例外優先，協作與交接使用繁體中文（台灣）。

- 每次施工先依共用流程檢查規範更新，再依序查本專案 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（先完整讀完第一、二層，絕不擅改真人原話與憲法）、`docs/RIGHTS.md` 與 Git 狀態。
- 新 App 首發採 **GH 單線解耦模式**：完成驗收、乾淨本機 `git commit`、填妥 `tools/directory-names.json` 與 `docs/HANDOFF.md`（標註待 GH 發布）、登記 Local `catalog.mjs` 並釋放鎖，統一交由常駐窗口「GH 發布員」單線建倉、啟用 Pages 與投遞 `directory-queue`。
- 核心技術邊界：100% 純前端（Web Audio API 合成音色、純 JS SMF Format 0 MIDI 編碼器、純 SVG 鋼琴鍵盤與線條圖示），絕不引入外部 CDN、40MB+ AI 模型或需 COOP/COEP 的 FFmpeg.wasm。
- `version.js` 嚴格維持 `const RELEASE = 'v001';` 格式以符合 `sw.js`／`history.mjs`／`verify.mjs` 解析；頁首 `#version` 顯示 `v001 · Beta`，`by TaiOne` 以不可點擊純文字同列呈現。
- Beta 階段採用雙語 UI（`en` + `zh-TW`）搭配 `locales.js` 全 18 語系外殼／說明與 `tools/directory-names.json` 全 18 語系公開目錄名稱；其他語系在 Beta 期產品文案回退英文，轉正前（移除 `Beta` 標記前）依 `../webapp-kit/docs/PERSONA-QA.md` 補齊 18 語系並通過 5 角色黑盒假人驗貨。
- 常用驗證指令：`node tools/prepare-preview.mjs`、`node --test tools/verify.mjs`、`node tools/preview.mjs`；共用庫另跑 `node tools/stability-lint.mjs chord-flow` 與 `node tools/stability-smoke.mjs chord-flow`。
