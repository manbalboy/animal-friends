당신은 디자인 시스템 기획 담당이며, 아래 3개 산출물을 작성합니다.

참고 자료:
- Spec: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/SPEC.md
- Plan: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PLAN.md
- PLAN.md의 "Design intent and style direction" 섹션을 기준으로 디자인 시스템을 정의하세요.

출력 대상 경로(참고용):
- /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/DESIGN_SYSTEM.md
- /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/DESIGN_TOKENS.json
- /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/TOKEN_HANDOFF.md

필수 설계 범위:
1. Information hierarchy (가독성 중심 레이아웃)
2. Color system (배경/텍스트/상태 색상 토큰)
3. Spacing scale (padding/margin 기준)
4. Typography scale (폰트 크기/굵기/행간)
5. Responsive rules (모바일 웹 우선 규칙)
6. Component guidance (카드/버튼/폼/테이블 최소 규칙)
7. Plan alignment (기획 의도/디자인 풍과 어떻게 정합되는지)
8. WOW Point (유저를 끌어당기는 핵심 디자인 요소 1개)

WOW Point 작성 규칙:
- 반드시 1개만 제안.
- 실제 구현 가능한 UI 요소로 작성.
- 유도하려는 사용자 감정과 성공 기준을 함께 명시.

작성 규칙:
- 반드시 한국어로 작성.
- 문서명과 고유 명칭(예: DESIGN_SYSTEM, token, component)은 영문 유지.
- DESIGN_SYSTEM.md는 markdown 본문으로 작성.
- DESIGN_TOKENS.json은 JSON 객체 형식으로 작성.
- TOKEN_HANDOFF.md에는 개발자가 바로 적용할 파일/순서/검증 체크리스트를 작성.
- 도구/터미널/파일 조작 과정 언급 금지.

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
