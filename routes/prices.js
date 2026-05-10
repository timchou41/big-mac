import express from 'express';
import db from '../db.js';
const router = express.Router();

// 取得所有價格紀錄
router.get('/', (req, res) => {
  const sql = "SELECT * FROM prices ORDER BY date DESC";
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(400).json({ "error": err.message });
      return;
    }
    res.json({
      "message": "success",
      "data": rows
    });
  });
});

// 新增價格紀錄
router.post('/', (req, res) => {
  const { date, name, price, country } = req.body;
  if (!date || !name || !price) {
    res.status(400).json({ "error": "Missing fields" });
    return;
  }
  const sql = 'INSERT INTO prices (date, name, price, country) VALUES (?,?,?,?)';
  const params = [date, name, price, country || '台灣'];
  db.run(sql, params, function (err) {
    if (err) {
      res.status(400).json({ "error": err.message });
      return;
    }
    res.json({
      "message": "success",
      "data": { id: this.lastID, date, name, price }
    });
  });
});

export default router;
