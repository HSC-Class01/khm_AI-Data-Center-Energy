const DATA_URL='data/energy.json';
const palette=['#79e0c0','#f4b96b','#8daaff','#e78cba','#b5a0ff','#e5d36e','#6dc6df','#f08d72','#a9d47d','#c4a0ff'];
const fmt=v=>new Intl.NumberFormat('en-US',{maximumFractionDigits:3}).format(v);
let worldChart,countryChart;
async function init(){if(typeof Chart==='undefined')throw new Error('차트 라이브러리(Chart.js)를 불러오지 못했습니다. 페이지를 새로고침하거나 잠시 후 다시 접속해 주세요.');const r=await fetch(DATA_URL);if(!r.ok)throw new Error('데이터 파일을 불러오지 못했습니다. (HTTP '+r.status+')');const d=await r.json();render(d);}
function render(d){
 const w24=d.world.find(x=>x.year===2024),w25=d.world.find(x=>x.year===2025);
 document.querySelector('#worldLatest').textContent=w25?fmt(w25.value):'자료 없음';
 document.querySelector('#worldGrowth').textContent=w24&&w25?'+'+((w25.value/w24.value-1)*100).toFixed(1)+'%':'—';
 document.querySelector('#topCountry').textContent=d.countries[0]?.country||'—';
 renderWorld(d);renderCountries(d);renderTable(d);renderSources(d);
}
function renderWorld(d){
 const ctx=document.querySelector('#worldChart');
 if(worldChart)worldChart.destroy();
 const points=d.world.map(o=>({x:o.year,y:o.value,source:o.source,note:o.note,type:o.type}));
 worldChart=new Chart(ctx,{type:'line',data:{datasets:[{label:'세계 합계',data:points,borderColor:'#79e0c0',backgroundColor:'#79e0c0',pointRadius:6,pointHoverRadius:9,showLine:false,borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,parsing:false,plugins:{legend:{labels:{color:'#cbd5dc'}},tooltip:{callbacks:{title:items=>items.length?items[0].raw.x+'년':'',label:item=>item.raw.y+' TWh · '+item.raw.type,afterBody:items=>items.length?[items[0].raw.source,items[0].raw.note]:[]}}},scales:{x:{type:'linear',min:2017,max:2026,ticks:{stepSize:1,color:'#9aabb7',callback:v=>v},grid:{color:'#263746'},title:{display:true,text:'연도',color:'#9aabb7'}},y:{beginAtZero:true,ticks:{color:'#9aabb7'},grid:{color:'#263746'},title:{display:true,text:'TWh',color:'#9aabb7'}}}}});
 const years=d.years.map(y=>{const o=d.world.find(x=>x.year===y);return '<div><b>'+y+'</b><span>'+(o?fmt(o.value)+' TWh':'자료 없음')+'</span></div>'}).join('');
 const ranges=(d.world_estimates||[]).map(o=>'<tr><td>'+o.year+'</td><td>'+(o.low===o.high?fmt(o.low):fmt(o.low)+'–'+fmt(o.high))+' TWh</td><td>'+o.source+'</td><td>'+o.scope+'</td></tr>').join('');
 document.querySelector('#worldTable').innerHTML=years+'<div class="estimate-note"><h3>2017–2023년 세계 추정치 참고</h3><p>이 기간은 조사 방법에 따라 결과 차이가 커서 하나의 연속 통계로 단정하지 않습니다. 아래 범위는 각 연구의 별도 추정치이며, 위 그래프의 IEA 계열 값과 직접 연결해 성장률을 계산하면 안 됩니다.</p><div class="table-wrap"><table><thead><tr><th>연도</th><th>추정 범위</th><th>출처</th><th>측정 범위·방법</th></tr></thead><tbody>'+ranges+'</tbody></table></div></div>';
}
function renderCountries(d){
 const datasets=d.countries.map((country,i)=>({label:country.country,data:country.observations.map(o=>({x:o.year,y:o.value,source:o.source,scope:o.scope,url:o.url})),showLine:false,pointRadius:7,pointHoverRadius:10,pointBackgroundColor:palette[i],pointBorderColor:palette[i],borderColor:palette[i]}));
 if(countryChart)countryChart.destroy();
 countryChart=new Chart(document.querySelector('#countryChart'),{type:'scatter',data:{datasets},options:{responsive:true,maintainAspectRatio:false,parsing:false,plugins:{legend:{position:'bottom',labels:{color:'#cbd5dc',usePointStyle:true,boxWidth:8,padding:15}},tooltip:{callbacks:{title:items=>items.length?items[0].raw.x+'년':'',label:item=>item.dataset.label+': '+fmt(item.raw.y)+' TWh',afterBody:items=>items.length?[items[0].raw.scope,items[0].raw.source]:[]}}},scales:{x:{type:'linear',min:2017,max:2026,ticks:{stepSize:1,color:'#9aabb7',callback:v=>v},grid:{color:'#263746'},title:{display:true,text:'연도',color:'#9aabb7'}},y:{beginAtZero:true,ticks:{color:'#9aabb7'},grid:{color:'#263746'},title:{display:true,text:'TWh',color:'#9aabb7'}}}}});
}
function renderTable(d){
 const years=d.years;
 document.querySelector('#countryTable thead').innerHTML='<tr><th>국가</th>'+years.map(y=>'<th>'+y+'</th>').join('')+'</tr>';
 document.querySelector('#countryTable tbody').innerHTML=d.countries.map(c=>'<tr><th>'+c.country+'</th>'+years.map(y=>{const os=c.observations.filter(v=>v.year===y);return os.length?'<td title="'+os.map(o=>o.source+' · '+o.scope).join(' | ')+'">'+os.map(o=>fmt(o.value)).join(' / ')+'</td>':'<td class="missing">자료 없음</td>'}).join('')+'</tr>').join('');
}
function renderSources(d){
 document.querySelector('#sourceList').innerHTML=d.sources.map(s=>'<article class="source-card"><span>'+s.category+'</span><h3>'+s.name+'</h3><p>'+s.description+'</p><a href="'+s.url+'" target="_blank" rel="noopener">원문 및 근거 보기 ↗</a></article>').join('');
}
init().catch(e=>{console.error(e);document.querySelector('#worldLatest').textContent='오류';document.querySelector('#worldChart').parentElement.innerHTML='<div class="chart-error">그래프를 표시하지 못했습니다.<br><small>'+e.message+'</small></div>';document.querySelector('#countryChart').parentElement.innerHTML='<div class="chart-error">국가별 그래프를 표시하지 못했습니다.<br><small>'+e.message+'</small></div>';});
