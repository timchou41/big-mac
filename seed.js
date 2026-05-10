import db from './db.js';

const data = [
  // 台灣數據
  { date: '2000-01-01', name: '大麥克', price: 70, country: '台灣' },
  { date: '2001-01-01', name: '大麥克', price: 70, country: '台灣' },
  { date: '2002-01-01', name: '大麥克', price: 70, country: '台灣' },
  { date: '2003-01-01', name: '大麥克', price: 70, country: '台灣' },
  { date: '2004-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2005-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2006-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2007-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2008-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2009-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2010-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2011-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2012-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2013-01-01', name: '大麥克', price: 79, country: '台灣' },
  { date: '2014-01-01', name: '大麥克', price: 79, country: '台灣' },
  { date: '2015-01-01', name: '大麥克', price: 79, country: '台灣' },
  { date: '2016-01-01', name: '大麥克', price: 69, country: '台灣' },
  { date: '2017-01-01', name: '大麥克', price: 69, country: '台灣' },
  { date: '2018-01-01', name: '大麥克', price: 69, country: '台灣' },
  { date: '2019-01-01', name: '大麥克', price: 72, country: '台灣' },
  { date: '2020-01-01', name: '大麥克', price: 72, country: '台灣' },
  { date: '2021-01-01', name: '大麥克', price: 72, country: '台灣' },
  { date: '2022-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2023-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2024-01-01', name: '大麥克', price: 75, country: '台灣' },
  { date: '2025-01-01', name: '大麥克', price: 78, country: '台灣' },
  { date: '2026-01-01', name: '大麥克', price: 78, country: '台灣' },
  
  // 美國數據 (依使用者提供之歷史價格)
  { date: '2000-01-01', name: '大麥克', price: 69, country: '美國' },
  { date: '2001-01-01', name: '大麥克', price: 74, country: '美國' },
  { date: '2002-01-01', name: '大麥克', price: 82, country: '美國' },
  { date: '2003-01-01', name: '大麥克', price: 86, country: '美國' },
  { date: '2004-01-01', name: '大麥克', price: 82, country: '美國' },
  { date: '2005-01-01', name: '大麥克', price: 80, country: '美國' },
  { date: '2006-01-01', name: '大麥克', price: 89, country: '美國' },
  { date: '2007-01-01', name: '大麥克', price: 98, country: '美國' },
  { date: '2008-01-01', name: '大麥克', price: 97, country: '美國' },
  { date: '2009-01-01', name: '大麥克', price: 114, country: '美國' },
  { date: '2010-01-01', name: '大麥克', price: 113, country: '美國' },
  { date: '2011-01-01', name: '大麥克', price: 105, country: '美國' },
  { date: '2012-01-01', name: '大麥克', price: 120, country: '美國' },
  { date: '2013-01-01', name: '大麥克', price: 126, country: '美國' },
  { date: '2014-01-01', name: '大麥克', price: 129, country: '美國' },
  { date: '2015-01-01', name: '大麥克', price: 133, country: '美國' },
  { date: '2016-01-01', name: '大麥克', price: 144, country: '美國' },
  { date: '2017-01-01', name: '大麥克', price: 137, country: '美國' },
  { date: '2018-01-01', name: '大麥克', price: 140, country: '美國' },
  { date: '2019-01-01', name: '大麥克', price: 147, country: '美國' },
  { date: '2020-01-01', name: '大麥克', price: 142, country: '美國' },
  { date: '2021-01-01', name: '大麥克', price: 138, country: '美國' },
  { date: '2022-01-01', name: '大麥克', price: 154, country: '美國' },
  { date: '2023-01-01', name: '大麥克', price: 175, country: '美國' },
  { date: '2024-01-01', name: '大麥克', price: 187, country: '美國' },
  { date: '2025-01-01', name: '大麥克', price: 189, country: '美國' },
  { date: '2026-01-01', name: '大麥克', price: 193, country: '美國' }
];

db.serialize(() => {
  // 先清空舊資料以確保乾淨
  db.run("DELETE FROM prices");
  
  const insert = db.prepare("INSERT INTO prices (date, name, price, country) VALUES (?, ?, ?, ?)");
  data.forEach(item => {
    insert.run(item.date, item.name, item.price, item.country);
  });
  
  insert.finalize((err) => {
    if (err) {
      console.error("插入歷史數據失敗:", err.message);
    } else {
      console.log("大麥克歷史數據 (含美國及台灣) 插入成功。");
    }
    process.exit();
  });
});