## Why

目前專案缺乏追蹤物價變化的功能。為了幫助使用者了解大麥克的物價趨勢與經濟意義，我們需要建立一個專用的紀錄與查詢工具。

## What Changes

- 建立 SQLite 資料庫表單 `prices` 用於儲存物價數據。
- 提供 Web 介面用於輸入日期、名稱與價格。
- 提供歷史數據列表與關鍵字搜尋功能。
- 整合 Express 路由與 API 以支援資料增刪查改。

## Capabilities

### New Capabilities
- `big-mac-tracker`: 核心功能，包含資料輸入與簡易查詢介面。

### Modified Capabilities
- (None)

## Impact

- `app.js`: 新增路由掛載。
- `db.js`: 新增資料表結構定義。
- `routes/prices.js`: 新增處理物價 API 的邏輯。
- `public/`: 建立前端介面 HTML/CSS/JS。
