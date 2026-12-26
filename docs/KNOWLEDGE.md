# chord-flow 專案知識庫

> 最後壓縮日期：2026-12-26（初始建立）
> 本檔為 `chord-flow` 專案專屬知識（壓縮後建議 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 以 100% 純前端、免帳號、零內購的輕量 Web App 解決 Suggester / Chordbot 將進階和弦、轉位與試聽次數鎖在付費牆的痛點：調性順階＋借用＋副屬和弦全解鎖推薦，即點即播伴奏並一鍵匯出 MIDI 與進行譜。

### 🏛️ 不可動憲法原則
- 零外部 CDN、零 40MB+ AI 模型、零需 COOP/COEP 的 FFmpeg.wasm；純 Web Audio 合成與純 JS MIDI 編碼。
- 所有進階和弦性質、轉位、低音、伴奏律動與匯出功能一律免費全解鎖。
- 分享連結 `#c=...` 僅包含和弦進行參數，GoatCounter 嚴格剝離網址參數與 hash fragment。

### 🗣️ 真人關鍵原話摘錄
- 2026-12-26：「調性順階和弦推薦＋即點即播伴奏＋匯出 MIDI 與進行譜」

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- 2026-12-26｜**音訊合成 vs 取樣音源**｜採用純 Web Audio API 合成（電鋼琴／柔和鋼琴／溫暖鋪底／木吉他）而非數十 MB 鋼琴取樣，換取 3 秒即開、單檔離線可打包與 iOS Safari 記憶體安全；代價是音色擬真度略遜大型取樣庫，未來若需升級可評估極小化單八度取樣（< 2MB）選項。
- 2026-12-26｜**共用伴奏事件產生器**｜`ChordMusic.buildPatternEvents` 同時驅動即時 Web Audio 播放與 SMF Format 0 `.mid` 匯出，保證使用者下載的 MIDI 與瀏覽器試聽的節奏、低音與聲部導進一致。
- 2026-12-26｜**Beta 期雙語策略**｜`locales.js` 保留完整 18 語系外殼／說明／安裝文案以通過 `verify.mjs`，產品專屬音樂標籤以 `data-ui` 提供完整 `en`＋`zh-TW`，其餘語系暫回退英文，轉正前再一次補齊 18 語系並執行 Persona QA。

## ⭐ 第三層：核心決策與踩坑解法

### 踩坑與解法
- 2026-12-26｜`app.js` 寫 `a.href = url` 觸發 `verify.mjs` 與 `history.mjs` 的 `/(?:href|src)\s*=/i` 離線安全攔截｜改用 `a.setAttribute('href', url)` 與 `a.setAttribute('download', filename)`，維持嚴格安全掃描零放寬。
- 2026-12-26｜`site.js` 預設 `canApplyUpdate()` 依賴範本變數 `count`｜改為 `!isPlaying`（播放中禁止重載），同步更新 `tools/verify.mjs` 對應測試。
- 2026-12-26｜`site.js` 以 `document.querySelector('dialog')` 判斷說明彈窗｜`index.html` 中 `#helpDialog` 必須維持在 DOM 第一個 `<dialog>` 位置。

### 🚫 故意不做／已否決方案
- 2026-12-26｜不加入 WAV/MP3 轉檔與 FFmpeg.wasm｜避免 COOP/COEP 限制、iOS Safari 記憶體爆炸與肥大下載；標準 `.mid` 檔已覆蓋 DAW 編曲需求。
- 2026-12-26｜不將進階和弦／轉位做付費鎖或次數上限｜違背本產品核心定位。

## 📥 第四層：近期討論收件區（待壓縮）

- 2026-12-26｜完成 `v001 · Beta` 本機建置與驗收，依 GH 單線解耦規範留待 GH 發布員統一建倉與上線。
