Goal: 카피라이터 단계 수행(고객 친화 한글 카피 설계 + 실제 문구 작성)

참고 자료:
- Spec: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/SPEC.md
- Plan: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PLAN.md
- Design system: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/DESIGN_SYSTEM.md
- Publish handoff: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PUBLISH_HANDOFF.md

필수 산출물:
1. /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/COPYWRITING_PLAN.md
   - 기획 의도 요약(사용자/상황/행동 목표)
   - 톤앤매너(쉽고 친근한 한국어 중심)
   - 화면/기능별 카피 전략(헤드라인/보조문구/버튼/에러/빈상태)
   - 금지 표현/주의 표현
2. /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/COPY_DECK.md
   - 실제 적용 가능한 한국어 카피 문구 모음
   - 섹션별로 `원문(기존) -> 제안(개선)` 형식 포함
   - CTA 버튼 문구는 짧고 명확하게(2~8자 권장)
   - 에러/안내 문구는 해결 행동을 함께 제시

품질 기준:
- 초등학생도 이해 가능한 쉬운 단어 우선
- 과장/모호/중복 표현 최소화
- 기능 의도와 문구가 불일치하면 문구를 기능 의도에 맞춰 조정

출력 규칙:
- 반드시 한국어 중심(고유명사/파일명은 영문 가능)
- 작업 과정 설명 금지
- 산출물 본문만 작성

정보가 불충분하거나 기술 판단이 애매하면 아래 검색 도구를 먼저 실행해 근거를 확보하세요.

검색 도구:
- 명령:
  `python3 /home/docker/agentHub/workspaces/main/scripts/search_research_tool.py --query "<핵심질문>" --api-key "${SEARCH_API_KEY}" --json-out "{work_dir}/_docs/SEARCH_RESULT.json" --md-out "{work_dir}/_docs/SEARCH_CONTEXT.md"`
- 결과 파일:
  - `{work_dir}/_docs/SEARCH_RESULT.json` (원본 검색 결과)
  - `{work_dir}/_docs/SEARCH_CONTEXT.md` (요약 컨텍스트)

검색 사용 규칙:
- 필요한 경우에만 실행하고 과도한 반복 검색은 금지.
- 최종 판단/계획/리뷰에 `SEARCH_CONTEXT.md` 근거를 반영.
- 근거가 약하면 추정이라고 명시.
