import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import { fileURLToPath } from 'url';

import indexRouter from './routes/index.js';
import usersRouter from './routes/users.js';
import pricesRouter from './routes/prices.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/api/prices', pricesRouter);

// 範例：新增 GET 功能 - 根據年份查詢
app.get('/api/query', (req, res) => {
  const year = req.query.year;
  if (!year || year.length !== 4) {
    return res.status(400).json({ error: '請提供四位數年份參數 (例如: ?year=2024)' });
  }

  // 使用 strftime 提取年份進行篩選
  const sql = "SELECT * FROM prices WHERE strftime('%Y', date) = ? ORDER BY date DESC";
  import('./db.js').then(dbModule => {
    const db = dbModule.default;
    db.all(sql, [year], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (!rows || rows.length === 0) {
        return res.status(404).json({ message: `找不到 ${year} 年的資料` });
      }
      res.json(rows);
    });
  });
});

// 範例：新增 GET 功能 - 獲取所有數據 (由舊到新)
app.get('/api/all', (req, res) => {
  const sql = "SELECT * FROM prices ORDER BY date ASC";
  import('./db.js').then(dbModule => {
    const db = dbModule.default;
    db.all(sql, [], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    });
  });
});

export default app;
