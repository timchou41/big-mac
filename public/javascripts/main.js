const priceForm = document.getElementById('priceForm');
const priceTableBody = document.querySelector('#priceTable tbody');
const searchInput = document.getElementById('searchInput');

let allPrices = [];
let priceChart = null;

// 獲取所有資料
async function fetchPrices() {
  const res = await fetch('/api/prices');
  const result = await res.json();
  if (result.message === 'success') {
    allPrices = result.data;
    renderTable(allPrices);
    renderChart(allPrices);
  }
}

// 渲染折線圖
function renderChart(data) {
  const ctx = document.getElementById('priceChart').getContext('2d');
  
  // 依照日期由舊到新排序
  const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
  
  // 自動抓取所有不重複的國家
  const countries = Array.from(new Set(sortedData.map(d => d.country)));
  const labels = Array.from(new Set(sortedData.map(d => d.date))).sort();

  // 定義配色方案
  const colorMap = {
    '台灣': { border: '#DA291C', bg: 'rgba(218, 41, 28, 0.1)' },
    '美國': { border: '#3c3b6e', bg: 'rgba(60, 59, 110, 0.1)' },
    '日本': { border: '#bc002d', bg: 'rgba(188, 0, 45, 0.1)' },
    '韓國': { border: '#0047a0', bg: 'rgba(0, 71, 160, 0.1)' }
  };

  const datasets = countries.map((country, index) => {
    const countryData = sortedData.filter(d => d.country === country);
    const color = colorMap[country] || { 
      border: `hsl(${index * 137.5}, 70%, 50%)`, 
      bg: `hsla(${index * 137.5}, 70%, 50%, 0.1)` 
    };

    return {
      label: `${country}大麥克 (TWD)`,
      data: countryData.map(d => ({ x: d.date, y: d.price })),
      borderColor: color.border,
      backgroundColor: color.bg,
      borderWidth: 3,
      tension: 0.3,
      fill: true
    };
  });

  if (priceChart) {
    priceChart.destroy();
  }

  priceChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: datasets
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: false,
          ticks: { callback: value => '$' + value }
        }
      },
      plugins: {
        legend: {
          labels: {
            font: { family: "'Courier New', Courier, monospace", weight: 'bold' }
          }
        }
      }
    }
  });
}

// 渲染表格
function renderTable(data) {
  priceTableBody.innerHTML = '';
  
  // 顯示時依照日期從新到舊
  const displayData = [...data].sort((a, b) => new Date(b.date) - new Date(a.date));

  displayData.forEach((item) => {
    // 依據國家計算個別趨勢
    const sameCountryData = allPrices
      .filter(d => d.country === item.country)
      .sort((a,b) => new Date(a.date) - new Date(b.date));
    
    const itemIndex = sameCountryData.findIndex(d => d.id === item.id);
    const prevItem = sameCountryData[itemIndex - 1];
    
    let trendHtml = '➖';
    if (prevItem) {
      if (item.price > prevItem.price) {
        trendHtml = '<span class="trend-up">▲ 漲價</span>';
      } else if (item.price < prevItem.price) {
        trendHtml = '<span class="trend-down">▼ 降價</span>';
      }
    }

    const row = document.createElement('tr');
    // 動態顏色：如果有預設顏色就用，沒有就用灰黑色
    const countryColors = { '美國': '#3c3b6e', '台灣': '#DA291C', '日本': '#bc002d', '韓國': '#0047a0' };
    const countryColor = countryColors[item.country] || '#333';

    row.innerHTML = `
      <td>${item.date}</td>
      <td style="font-weight:bold; color:${countryColor}">${item.country}</td>
      <td>${item.name}</td>
      <td>$${item.price}</td>
      <td>${trendHtml}</td>
    `;
    
    row.onclick = () => showCard(item);
    priceTableBody.appendChild(row);
  });
}

// 顯示價格卡片
function showCard(item) {
  document.getElementById('card-date').innerText = item.date;
  document.getElementById('card-price').innerText = `$${item.price}`;
  document.getElementById('card-name').innerText = item.name;
  document.getElementById('modal-overlay').style.display = 'flex';
}

// 關閉卡片
document.getElementById('close-modal').onclick = () => {
  document.getElementById('modal-overlay').style.display = 'none';
};

window.onclick = (event) => {
  const modal = document.getElementById('modal-overlay');
  if (event.target == modal) {
    modal.style.display = 'none';
  }
};

// 提交表單
priceForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = {
    date: document.getElementById('date').value,
    country: document.getElementById('country').value,
    name: document.getElementById('name').value,
    price: parseFloat(document.getElementById('price').value)
  };

  const res = await fetch('/api/prices', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });

  if (res.ok) {
    alert('新增成功！');
    priceForm.reset();
    document.getElementById('name').value = '大麥克'; // 恢復預設值
    fetchPrices();
  }
});

// 搜尋功能
searchInput.addEventListener('input', (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = allPrices.filter(item => 
    item.name.toLowerCase().includes(keyword) || 
    item.date.includes(keyword) ||
    item.country.toLowerCase().includes(keyword)
  );
  renderTable(filtered);
});

// 初始化
fetchPrices();
