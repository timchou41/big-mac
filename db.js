import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 資料庫檔案路徑
const dbPath = path.join(__dirname, 'db', 'sqlite.db');

// 開啟資料庫
const db = new (sqlite3.verbose().Database)(dbPath, (err) => {
  if (err) {
    console.error('無法開啟資料庫:', err.message);
  } else {
    console.log('成功連接到 SQLite 資料庫:', dbPath);
    
    // 初始化資料表
    db.serialize(() => {
      db.run(`CREATE TABLE IF NOT EXISTS prices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        country TEXT NOT NULL DEFAULT '台灣'
      )`, (err) => {
        if (err) {
          console.error('建立資料表失敗:', err.message);
        } else {
          console.log('價格資料表 (prices) 已準備就緒。');
        }
      });
    });
  }
});

export default db;
