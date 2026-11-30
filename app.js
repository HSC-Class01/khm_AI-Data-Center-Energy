const DATA_URL = 'data/energy.json';
let globalChart;
const number = value => new Intl.NumberFormat('en-US').format(value);
const typeLabel = type => ({estimate:'추정치', forecast:'전망치', actual:'실측치', provisional:'잠정치', model:'모델 추정치'}[type] || type);
async function start() {
  const response = await fetch(DATA_URL);
  if (!response.ok) throw new Error('energy.json을 불러오지 못했습니다.');
  render(await response.json());
}
function render(data) {
  const global2024 = data.global.find(item => item.year === 2024);
  const global2025 = data.global.find(item => item.year === 2025);
  const global2030 = data.global.find(item => item.year === 2030);
  const us2024 = data.countries.find(item => item.country === '미국' && item.year === 2024);
  document.querySelector('#latest').textContent = global2025 ? number(global2025.value) : '—';
  document.querySelector('#growth').textContent = global2024 && global2025 ? '+' + ((global2025.value / global2024.value - 1) * 100).toFixed(1) + '%' : '—';
  document.querySelector('#forecast').textContent = global2030 ? number(global2030.value) : '—';
  document.querySelector('#usLatest').textContent = us2024 ? number(us2024.value) : '—';
  const labels = data.global.map(item => String(item.year));
  const values = data.global.map(item => item.value);
  const colors = data.global.map(item => item.type === 'forecast' ? '#f4b96b' : '#79e0c0');
  if (globalChart) globalChart.destroy();
  globalChart = new Chart(document.querySelector('#globalChart'), {
    type: 'line',
    data: { labels, datasets: [{ label: '전력 소비량 (TWh)', data: values, borderColor: '#79e0c0', backgroundColor: 'rgba(121,224,192,.08)', pointBackgroundColor: colors, pointRadius: 6, borderWidth: 3, spanGaps: false, tension: .22, fill: true }] },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#c5d1d9' } }, tooltip: { callbacks: { label: item => item.raw + ' TWh · ' + typeLabel(data.global[item.dataIndex].type) } } },
      scales: { x: { ticks: { color: '#91a2b0' }, grid: { color: '#263746' } }, y: { beginAtZero: true, ticks: { color: '#91a2b0' }, grid: { color: '#263746' }, title: { display: true, text: 'TWh', color: '#91a2b0' } } }
    }
  });
  document.querySelector('#countryRows').innerHTML = data.countries.map(item =>
    '<tr><td>' + item.country + '</td><td>' + item.year + '</td><td>' + number(item.value) + ' ' + item.unit + '</td><td>' + typeLabel(item.type) + '</td><td><a href="' + item.url + '" target="_blank" rel="noopener">원문 ↗</a></td></tr>'
  ).join('') || '<tr><td colspan="5">검증된 국가별 데이터가 아직 없습니다.</td></tr>';
  document.querySelector('#sourceList').innerHTML = data.sources.map(source =>
    '<article class="source-card"><span>' + source.category + '</span><h3>' + source.name + '</h3><p>' + source.description + '</p><a href="' + source.url + '" target="_blank" rel="noopener">자료 보기 ↗</a></article>'
  ).join('');
}
start().catch(error => {
  document.querySelector('#countryRows').innerHTML = '<tr><td colspan="5">데이터를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.</td></tr>';
  console.error(error);
});