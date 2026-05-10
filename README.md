# 🍔 大麥克指數追蹤器 (Big Mac Index Tracker)

掌握美味的價值，追蹤全球最經典漢堡的物價變化。

## 🌟 專案特色

### 懷舊美式風 (Retro Diner Style)
- 採用 70-80 年代美式速食店經典視覺配色（鮮黃 #FFC72C、大紅 #DA291C）。
- 獨家的 **The BUN Search**（漢堡造型搜尋框）互動體驗。

### 通膨具象化 (Embodied Inflation)
- 透過 2000 年至 2026 年的長線數據對比，讓抽象的經濟數據變成直觀的漢堡價格漲幅。
- 提供跨國視角，實現微縮版的「大麥克指數」經濟分析。

### 技術實踐
- **輕巧架構**：Node.js ESM 模式搭配 SQLite3 嵌入式資料庫。
- **動態繪圖**：前端使用 Chart.js，根據資料庫中的 `country` 欄位自動生成動態多國趨勢線。

## 🛠️ 技術棧 (Tech Stack)

- **Backend**: Express.js
- **Database**: SQLite3
- **Frontend**: Vanilla JavaScript + Chart.js + Custom CSS

## 🚀 快速開始

1. 安裝依賴：`npm install`
2. 初始化數據：`node seed.js`
3. 啟動伺服器：`npm start`
4. 訪問：`http://localhost:3000`

---
*讓數據像漢堡一樣好消化。*
