// Reads only the public build output. API credentials never enter the browser.
(() => {
  'use strict';
  const status = document.querySelector('#insights-status');
  const facts = document.querySelector('#insights-facts');
  const commentary = document.querySelector('#insights-commentary');
  const title = document.querySelector('#insights-mode');
  const details = document.querySelector('#insights-details');
  if (!status || !facts || !commentary || !title || !details) return;

  function addSource(li, row) {
    if (typeof row.url !== 'string' || !row.url || typeof row.source !== 'string' || !row.source) return;
    let url;
    try { url = new URL(row.url); } catch { return; }
    if (url.protocol !== 'https:' || url.username || url.password) return;
    const link = document.createElement('a');
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = '출처 ↗';
    link.setAttribute('aria-label', `출처: ${row.source}`);
    link.title = row.source;
    li.append(' ', link);
  }

  async function load() {
    try {
      const response = await fetch('./data/analysis.json', { cache: 'no-cache' });
      if (response.status === 404) {
        status.textContent = '아직 공개된 요약이 없습니다. GitHub Actions 배포가 완료되면 표시됩니다.';
        return;
      }
      if (!response.ok) throw new Error('Summary fetch failed');
      const data = await response.json();
      if (data.schema !== 1 || !Array.isArray(data.facts) || typeof data.commentary !== 'string') {
        throw new Error('Invalid summary schema');
      }
      const nodes = [];
      for (const row of data.facts) {
        if (!row || typeof row.text !== 'string') continue;
        const li = document.createElement('li');
        li.textContent = row.text;
        addSource(li, row);
        nodes.push(li);
      }
      facts.replaceChildren(...nodes);
      facts.hidden = !nodes.length;
      const ai = data.method === 'ai' && data.ai_status === 'generated';
      title.textContent = ai ? 'AI 해설' : '데이터 기반 자동 요약 · AI 미사용';
      commentary.textContent = data.commentary;
      details.hidden = false;
      const dt = new Date(data.generated_at);
      const updated = Number.isFinite(dt.getTime())
        ? ` · ${new Intl.DateTimeFormat('ko-KR', {dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Seoul'}).format(dt)} KST`
        : '';
      status.textContent = `수치는 저장소 데이터에서 계산했습니다${updated}.`;
    } catch {
      status.textContent = '요약을 불러오지 못했습니다. 기존 차트와 표는 계속 이용할 수 있습니다.';
    }
  }
  load();
})();
