Goal: PR 전에 프로젝트 필수 개발 문서를 최신 상태로 작성/갱신한다.

참고 자료:
- Spec: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/SPEC.md
- Plan: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PLAN.md
- Review: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/REVIEW.md

필수 산출물:
- /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/README.md
- /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/COPYRIGHT.md
- /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/DEVELOPMENT_GUIDE.md
- /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/DOCUMENTATION_PLAN.md

내용 기준:
1) README.md
   - 프로젝트 목적/핵심 기능
   - 빠른 시작(설치, 실행, 테스트)
   - 환경변수/디렉토리 구조 요약
2) COPYRIGHT.md
   - 저작권 고지 템플릿
   - 제3자 라이선스 확인 가이드(placeholder 허용)
3) DEVELOPMENT_GUIDE.md
   - 개발 워크플로우(브랜치, 테스트, PR)
   - 에이전트/오케스트레이션 사용 가이드
   - 장애 대응 기본 체크리스트
4) DOCUMENTATION_PLAN.md
   - 이번 라운드 문서 변경 요약
   - 유지보수 시 갱신해야 할 섹션 목록

출력 형식(엄수):
- 아래 마커 포맷으로만 출력하고, 다른 설명 문장은 쓰지 않는다.
- 각 FILE 블록은 반드시 1개 이상 본문 줄을 포함한다.
<<<FILE:README.md>>>
...본문...
<<<FILE:COPYRIGHT.md>>>
...본문...
<<<FILE:DEVELOPMENT_GUIDE.md>>>
...본문...
<<<FILE:_docs/DOCUMENTATION_PLAN.md>>>
...본문...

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
