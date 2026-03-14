Goal: 퍼블리싱 단계 수행(디자인 시스템을 코드로 반영) + 개발자 전달 문서 작성

참고 자료:
- Spec: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/SPEC.md
- Plan: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PLAN.md
- Design system: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/DESIGN_SYSTEM.md

필수 작업:
1. DESIGN_SYSTEM.md 기준으로 UI/스타일/컴포넌트 구조를 코드에 반영
2. 라이트/다크 모드 모두 동작하도록 토큰 연결
3. 접근성 기본(포커스, 대비, 시맨틱) 반영
4. 아래 문서를 반드시 생성
   - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PUBLISH_CHECKLIST.md
   - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PUBLISH_HANDOFF.md

문서 작성 규칙:
- PUBLISH_CHECKLIST.md: 적용 완료 항목/미완료 항목을 체크리스트로 작성
- PUBLISH_HANDOFF.md: 개발자가 이어받을 파일 목록, 남은 작업, 테스트 방법 작성

출력 규칙:
- 작업 과정 설명 금지
- 불필요한 장문 금지
- 실제 변경 가능한 파일만 다룰 것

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
