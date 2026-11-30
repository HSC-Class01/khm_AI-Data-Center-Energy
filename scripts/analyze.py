import json, os, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "energy.json"
OUT = ROOT / "data" / "analysis.json"

data = json.loads(DATA.read_text(encoding="utf-8"))
global_rows = sorted(data.get("global", []), key=lambda x: x["year"])
facts = []
for row in global_rows:
    facts.append(f'{row["year"]}: {row["value"]} TWh ({row.get("type", "unspecified")}; {row.get("source", "source not named")})')

prompt = """당신은 공공 통계 기반 데이터센터 에너지 분석가입니다.
아래에 제공된 데이터만 근거로 한국어 분석을 작성하세요.
수치를 만들어내지 말고, 전망은 실적과 구분하세요.
AI가 전력 증가의 유일한 원인이라고 단정하지 마세요.
국가별 데이터가 없으면 없다고 명시하세요.
분석은 1) 확인된 추세 2) 해석상 주의점 3) 추가로 확보할 데이터 순서로 3~5개 문단으로 작성하세요.

등록된 데이터:
""" + "\n".join(facts)

api_key = os.getenv("OPENAI_API_KEY")
analysis = None
if api_key:
    body = json.dumps({
        "model": os.getenv("OPENAI_MODEL", "gpt-4.1-mini"),
        "input": prompt
    }).encode()
    req = urllib.request.Request(
        "https://api.openai.com/v1/responses",
        data=body,
        headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req, timeout=60) as response:
        result = json.loads(response.read().decode())
    chunks = []
    for item in result.get("output", []):
        for part in item.get("content", []):
            if part.get("type") == "output_text":
                chunks.append(part.get("text", ""))
    analysis = "\n".join(chunks).strip()

if not analysis:
    by_year = {x["year"]: x for x in global_rows}
    lines = ["등록된 공개 데이터의 범위 안에서만 분석했습니다."]
    if 2024 in by_year and 2025 in by_year:
        a, b = by_year[2024]["value"], by_year[2025]["value"]
        lines.append(f'2024년 {a}TWh에서 2025년 {b}TWh로 변화했습니다. 계산된 증감률은 {(b/a-1)*100:.1f}%입니다.')
    lines.append("국가별 연속 데이터와 2017~2023년 수치는 아직 등록되지 않았습니다. 근거가 없는 값은 추정해 채우지 않았습니다.")
    lines.append("AI 외에도 클라우드, 일반 서버, 저장장치, 냉각, 효율 개선과 전력망 상황이 전력 수요에 영향을 줄 수 있습니다.")
    analysis = "\n\n".join(lines)

OUT.write_text(json.dumps({
    "generated_at": __import__("datetime").datetime.now(__import__("datetime").timezone.utc).isoformat(),
    "method": "OpenAI Responses API" if api_key else "rule-based fallback",
    "analysis": analysis
}, ensure_ascii=False, indent=2), encoding="utf-8")
print("Analysis generated:", OUT)
