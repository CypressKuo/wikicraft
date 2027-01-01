# WikiCraft — 維基百科閱讀主題

[English](./README.md) | **繁體中文**

[![Chrome 線上應用程式商店](https://img.shields.io/badge/Chrome%20Web%20Store-立即安裝%20WikiCraft-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/wikicraft-%E2%80%94-modern-theme/ognfjghcddiamjpbolbkogkoccdplakj)
[![App Store](https://img.shields.io/badge/Safari%20(macOS%20%C2%B7%20iOS%20%C2%B7%20iPadOS)-App%20Store-006CFF?style=for-the-badge&logo=safari&logoColor=white)](https://apps.apple.com/app/id6834004783)

受 **Notion** 與 **Craft** 啟發的維基百科閱讀主題，支援桌面版 `*.wikipedia.org` 與行動版 `*.m.wikipedia.org`，使用 **WXT + TypeScript + Manifest V3** 開發，可安裝於 **Chrome** 與 **Safari（macOS、iOS、iPadOS）**。

![WikiCraft 前後對照預覽](./assets/wikicraft-before-after-zhTW-1280x800.png)

![WikiCraft 淺色與深色雙模式](./assets/wikicraft-light-dark-zhTW-1280x800.png)

---

## 核心特色

- **原地調整排版**：保留維基百科原生功能（編輯、討論頁、切換語言與修訂歷史），調整字級、行高、中文標點斷行與閱讀欄寬。
- **淺色、深色與暖紙模式**：提供淺色、深色與暖紙色調（Sepia，僅於淺色模式套用），也能跟隨系統外觀自動切換。
- **零閃爍載入**：在 `document_start` 階段透過本機快取先套用主題變數，減少頁面載入瞬間的閃白。
- **卡片化資訊框與寬表格捲動**：將資訊框（Infobox）、資料表格（`.wikitable`）、導覽框（Navbox）與圖說整合成圓角卡片；過寬的表格會在卡片內水平捲動，避免截斷欄位。
- **條目顏色處理**：統一處理條目中直接寫死的背景色，同時保留 `.notheme`、氣候圖長條、捷運色塊與空白圖例的原始色彩。
- **閱讀偏好與快捷鍵**：工具列彈窗下方收合「閱讀偏好」面板，展開後可調整字體（無襯線／襯線，襯線只套用在條目標題與正文）、字級（15／16／18px）、欄寬（標準／寬版）與暖紙色調，並支援一鍵重設；非輸入區按 `Alt+Shift+T`（macOS 為 `Option+Shift+T`）可直接循環切換外觀。
- **精簡側欄與深色頁面細節**：隱藏右側重複的原生「外觀」面板，將左側目次整理成固定大綱，並補上修訂差異（Diff）、語法高亮區塊、圖庫縮圖的深色樣式與 RTL 縮圖靠左浮動。

---

## 本地開發與打包建置

```bash
# 安裝相依套件
npm install

# 啟動本地開發模式（支援 HMR 熱重載）
npm run dev

# 執行 TypeScript 型別檢查
npm run typecheck

# 建置 Chrome 未封裝擴充功能（輸出至 dist/chrome-mv3）
npm run build

# 建置 Safari 延伸功能資源（輸出至 dist/safari-mv2）
npx wxt build -b safari

# 打包 Chrome Web Store 上架用壓縮檔（輸出至 dist/wikicraft-<version>-chrome.zip）
npm run zip
```

---

## 在 Chrome 中載入未封裝項目進行測試

1. 執行 `npm run build`。
2. 在 Chrome 瀏覽器網址列輸入 `chrome://extensions/`。
3. 開啟右上角的 **「開發人員模式（Developer mode）」**。
4. 點擊左上角 **「載入未封裝項目（Load unpacked）」**，選擇專案中的 `dist/chrome-mv3` 資料夾。
5. 前往任意維基百科頁面（如 [臺灣條目](https://zh.wikipedia.org/zh-tw/臺灣)）即可檢視效果。

---

## 隱私權說明

WikiCraft 僅在 `*.wikipedia.org` 與 `*.m.wikipedia.org` 的本機瀏覽器中執行，不收集、不追蹤，也不傳輸任何使用者資料或瀏覽紀錄。詳細說明請見 [PRIVACY_POLICY.md](./PRIVACY_POLICY.md)。

---

## 贊助支持

WikiCraft 免費且開源。如果這個工具對你有幫助，歡迎贊助支持後續維護與更新（海外可用 Ko-fi，台灣可用歐付寶）：

[![在 Ko-fi 上贊助](https://img.shields.io/badge/Ko--fi-%E8%B4%8A%E5%8A%A9%E6%94%AF%E6%8C%81-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white)](https://ko-fi.com/cypresskuo)
[![透過歐付寶贊助](https://img.shields.io/badge/%E6%AD%90%E4%BB%98%E5%AF%B6-%E5%8F%B0%E7%81%A3%E8%B4%8A%E5%8A%A9%20(TWD)-00A651?style=for-the-badge)](https://payment.opay.tw/Broadcaster/Donate/DD53BD0D7CAEF85B9FA1E7F52004C359)
