# Powering the AI Era

공공 통계와 연구기관 자료를 바탕으로 2017~2026년 데이터센터 전력 소비 및 규모 변화를 살펴보는 분석 에이전트입니다.

## 실행

GitHub Pages에서 `Settings → Pages → Deploy from a branch → main / (root)`를 선택하세요.

## 데이터 원칙

- 원자료에 확인되는 값만 숫자로 기록합니다.
- 실측·공식 추정·전망을 구분합니다.
- 2026년은 연간 확정치가 아니므로 잠정치 또는 전망으로만 표시합니다.
- 국가별 정의와 집계 범위가 다를 수 있어 출처와 한계를 함께 표시합니다.

## 데이터 출처 후보

- IEA: https://www.iea.org/reports/energy-and-ai
- 미국 LBNL: https://eta.lbl.gov/publications/2024-united-states-data-center
- 아일랜드 CSO: https://www.cso.ie/
- Eurostat: https://ec.europa.eu/eurostat
- 한국 공공데이터포털: https://www.data.go.kr/

## 현재 버전

대시보드와 분석 로직의 기본 골격입니다. 국가·연도별 원자료는 출처 확인 후 `data/energy.json`에 추가합니다. 데이터가 없는 연도는 추정 숫자로 채우지 않습니다.
