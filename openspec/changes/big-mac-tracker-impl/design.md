## Context

目前專案是一個基於 Express 的基本 Web 架構，已有 `db.js` 處理 SQLite。本設計將新增一個 `prices` 資料表與對應的 CRUD API，前端則使用 Vanilla JavaScript 處理互動。

## Goals / Non-Goals

**Goals:**
- 在 SQLite 建立 `prices` 資料表。
- 實作資料寫入與讀取的 REST API。
- 建立一個響應式的單頁 Web 介面。

**Non-Goals:**
- 用戶認證與權限管理（目前所有人皆可讀寫）。
- 進階的圖表可視化（本階段僅限表格呈現）。

## Decisions

- **資料庫選擇**: 使用現有的 `sqlite3`。`prices` 表結構：`id`, `date`, `name`, `price`。
- **前端架構**: 直接在 `public/index.html` 撰寫前端邏輯，配合 CSS 進行美學風格設計（紅色與黃色配色）。
- **API 路徑**: 
  - `GET /api/prices`: 取得所有紀錄。
  - `POST /api/prices`: 新增紀錄。

## Risks / Trade-offs

- **[Risk]** 直接在前端搜尋會有效能問題（當數據量大時） → **Mitigation**: 初期數據量小，可接受。未來可優化為後端搜尋 API。
- **[Risk]** SQL Injection 攻擊 → **Mitigation**: 使用 `sqlite3` 的預處理語句 (Parameterized queries)。
