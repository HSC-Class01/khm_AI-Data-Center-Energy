# Powering the AI Era

**Global Data Center Electricity & Infrastructure Observatory (2017–2026)**

AI 확산과 클라우드 서비스 성장에 따른 데이터센터 전력 소비 및 인프라 확장을 추적하는 리서치 대시보드입니다.

## Dashboard
https://hsc-class01.github.io/khm_AI-Data-Center-Energy/

## 분석 범위
- 세계 데이터센터 전력 소비량: IEA 모델 추정치 및 시나리오
- 미국 전력 소비량: Lawrence Berkeley National Laboratory 연구
- 글로벌 하이퍼스케일 시설 수와 용량: Synergy Research Group
- 데이터센터 시장 공급과 전력망 제약: CBRE
- 운영자 관점의 전력·효율·AI 대응: Uptime Institute

## 데이터 원칙
- 실측, 모델 추정, 시장 추정, 전망을 구분합니다.
- 출처에서 확인되는 값만 기록하고, 확인되지 않은 연도는 보간하지 않습니다.
- 서로 다른 정의의 지표(TWh, GW, 시설 수, 공실률)를 하나의 값처럼 비교하지 않습니다.
- 데이터센터 전력 소비 증가를 AI 하나의 영향으로 단정하지 않습니다.
- 2026년 연간 실적은 확정치로 취급하지 않습니다.

## 기술
정적 HTML/CSS/JavaScript 대시보드이며 Chart.js를 사용합니다. 데이터는 `data/energy.json`에서 읽습니다. 별도 API 키 없이 GitHub Pages에서 동작합니다.

## GitHub Pages 설정
Repository → Settings → Pages → Deploy from a branch → Branch: `main` → Folder: `/(root)` → Save

## 주요 출처
- IEA Energy and AI Observatory: https://www.iea.org/data-and-statistics/data-tools/energy-and-ai-observatory
- Berkeley Lab 2025 Update: https://escholarship.org/uc/item/33m6w3x0
- Synergy Research Group: https://www.srgresearch.com/articles/hyperscale-operators-to-account-for-67-of-all-data-center-capacity-by-2031
- CBRE Global Data Center Trends 2026: https://www.cbre.com/insights/reports/global-data-center-trends-2026
- Uptime Institute Global Data Center Survey 2025: https://uptimeinstitute.com/resources/research-and-reports/uptime-institute-global-data-center-survey-results-2025

## Update
새 보고서가 공개되면 원문을 확인한 후 `data/energy.json`에 출처와 함께 반영합니다.
