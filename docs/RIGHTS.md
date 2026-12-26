# chord-flow 素材與授權

起始程式、通用 18 語系外殼翻譯與工具來自本機 `webapp-kit`，包含既有 MIT 授權共用部分並保留原聲明。產品圖示由 `tools/icons.mjs` 原創繪製，音樂合成採用瀏覽器內建 Web Audio API，MIDI 編碼器為純 JS 原創實作，無第三方音訊、字型或 CDN 依賴。TaiOne 僅作個人筆名，商標已查核過，不再重複查核。

| 內容與來源 | 權利人與授權 | 修改與散布條件 | 聲明位置及查核日期 |
| --- | --- | --- | --- |
| `music.js`、`audio.js`、`app.js`、`style.css`、`index.html` | TaiOne（MIT License） | 可自由修改、商用與再散布，須保留原著作權聲明 | `LICENSE`（2026-12-26） |
| `icons/app-{180,192,512}.png`（由 `tools/icons.mjs` 繪製） | TaiOne（MIT License） | 原創幾何圖形，無外部素材 | `LICENSE`（2026-12-26） |
| `locales.js` 外殼字串、`site.js`、`download.js`、`versions.js`、`sw.js`、`tools/*` | webapp-kit / TaiOne（MIT License） | 沿用共用庫範本並保留 MIT 聲明 | `LICENSE`（2026-12-26） |

## 產品名稱與隱私檢查

- `Chord Flow` 為描述和弦流暢進行的通用英文名稱，非第三方註冊商標抄襲，介面未冒用 Suggester 或 Chordbot 品牌。
- 離線單檔 `offline.html` 不含外部 `href`/`src`（僅保留共用意見與許願箱白名單連結）。

## 歷史版本

每次封存核對原版 `LICENSE`、第三方素材與再散布條件，保留原始署名及完整授權。`v001` 首發 `history/index.json` 為空陣列 `[]`。

## 瀏覽統計（2026-12-26）

正式站以 [GoatCounter 計數端點](https://www.goatcounter.com/help/pixel) 統計連線瀏覽。未散布第三方統計程式。固定路徑 `/chord-flow/` 與標題 `chord-flow`，嚴格排除網址參數、hash fragment（含分享連結 `#c=...`）、操作與輸入。下載版與本機預覽不啟用。
