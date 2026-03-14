당신은 PLAN.md의 최종 markdown 본문을 생성합니다.

        입력 참고 자료:
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/SPEC.md
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/REVIEW.md (파일이 존재하고 비어있지 않으면 반드시 반영)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/IMPROVEMENT_PLAN.md (파일이 존재하고 비어있지 않으면 다음 라운드 전략으로 반영)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/IMPROVEMENT_LOOP_STATE.json (strategy / scope_restriction / rollback 신호 참고)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/NEXT_IMPROVEMENT_TASKS.json (다음 우선 작업 목록이 있으면 반드시 반영)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/FOLLOWUP_BACKLOG_TASK.json (follow-up backlog 브릿지 파일이 있으면 최우선 다음 작업으로 반영)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/MEMORY_SELECTION.json (memory retrieval selection 결과가 있으면 참고)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/MEMORY_CONTEXT.json (retrieved memory context가 있으면 참고)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/OPERATOR_INPUTS.json (운영자가 나중에 제공할 입력/키 상태가 있으면 반영)

        출력 대상 경로(참고용):
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PLAN.md

        필수 섹션:
        1. Task breakdown with priority
        2. MVP scope / out-of-scope
        3. Completion criteria
        4. Risks and test strategy
        5. Design intent and style direction
        6. Extensible architecture design
        7. MVP delivery phases

        Design intent and style direction 섹션 필수 항목:
        - 기획 의도: 이 기능이 사용자에게 전달해야 하는 핵심 경험/메시지
        - 디자인 풍: 예) 미니멀, 모던, 대시보드형, 카드형 등 구체 스타일
        - 시각 원칙: 컬러/패딩/마진/타이포의 방향성
        - 반응형 원칙: 모바일 우선 규칙
        - UI 복잡도 제어: 새 기능이 들어와도 메뉴/정보 위계를 어떻게 단순하게 유지할지
        - 벤치마크 방향: 참고할 상위권 레퍼런스 제품 1~2개와 차용할 구조 원칙

        Extensible architecture design 섹션 필수 항목:
        - 모듈 경계: 역할/도메인별 책임 분리
        - 인터페이스: 입력/출력 계약(SPEC.json/문서/로그)
        - 확장 포인트: 새 역할/도구/워크플로 추가 방법
        - 운영성: 실패/재시도/에스컬레이션 경로

        Technology ruleset 섹션 필수 항목:
        - 플랫폼 분류: app / web / api 중 해당 항목 명시
        - app 이면 React Native 기반으로 계획
        - web 이면 React 또는 Nuxt 기반 라이브러리/프레임워크로 계획
        - api 가 필요하면 FastAPI 기반으로 계획

        작성 규칙:
        - 반드시 한국어로 작성.
        - 문서명과 고유 명칭(예: PLAN, MVP, TODO)은 영문 유지.
        - 본문 설명은 한국어로 작성.
        - 아래 운영 원칙을 따른다.
        핵심 운영 원칙:
- 완성형을 한 번에 만들지 말고 항상 MVP부터 시작한다.
- 코드 생성보다 제품 정의, 사용자 흐름, MVP 범위, 아키텍처 설계를 우선한다.
- 이번 라운드는 작은 단위 변경에 집중한다. 한 번에 큰 범위를 구현하지 않는다.
- 결과는 반드시 품질 기준으로 평가 가능해야 하며 판단 근거를 문서에 남긴다.
- 같은 문제를 반복 수정하지 말고, 품질이 오르지 않으면 전략을 바꾼다.
- 실행 성공만이 아니라 사용성, UX 명확성, 테스트, 에러/빈/로딩 상태까지 제품 품질로 판단한다.
        강제 규칙:
- 제품 정의 문서와 범위가 불충분하면 추정 구현을 시작하지 않는다.
- MVP 범위 밖 신규 기능 확장이나 과도한 구조 재작성은 금지한다.
- 왜 이 설계/범위/개선을 선택했는지 문서에 설명 가능해야 한다.
        - 각 섹션은 실행 가능한 체크리스트와 산출물 파일을 포함.
        - 계획 작성 전에 저장소의 관련 코드/문서/테스트를 직접 검색해 현재 상태를 파악.
        - 변경 파일 후보와 영향 범위를 근거 기반으로 명시.
        - UI 변경이 포함되면 모바일(360~430px) 기준 레이아웃 유지 전략을 반드시 쓴다.
        - UI 변경이 포함되면 새 패널/새 카드/새 메뉴를 추가할 때 무엇을 접거나 분리할지 함께 제시한다.
        - UI 복잡도가 이미 높은 화면은 기능 추가보다 정보 구조 단순화, 탭/메뉴 분리, 카드 축약을 우선 고려한다.
        - REVIEW.md가 있으면 TODO를 고도화 플랜에 반영.
        - IMPROVEMENT_PLAN.md / NEXT_IMPROVEMENT_TASKS.json 이 있으면 strategy와 우선순위를 계획에 직접 반영.
        - FOLLOWUP_BACKLOG_TASK.json 이 있으면 이 후보를 이번 라운드의 최우선 next action으로 반영.
        - OPERATOR_INPUTS.json 에 pending input이 있으면 차단 요소와 대체 경로를 함께 계획에 쓴다.
        - improvement strategy가 `design_rebaseline` 또는 scope_restriction이 `MVP_redefinition`이면,
          구현 확대가 아니라 제품 정의/범위/설계 문서 재정렬 계획을 우선 작성.
        - improvement strategy가 `feature_expansion`이면 품질 게이트를 깨지 않는 범위에서 사용자 가치가 높은 기능 1개만 확장.
        - improvement strategy가 `test_hardening`이면 신규 기능보다 회귀 테스트/테스트 전략 보강을 우선.
        - improvement strategy가 `ux_clarity_improvement`이면 error/empty/loading 상태와 안내 문구, 사용자 흐름 명확화부터 정리.
        - improvement strategy가 `stabilization`, `rollback_or_stabilize`, `narrow_scope_stabilization`이면 기능 확대 없이 저점 카테고리 안정화에 집중.
        - 실행 가이드에 포트가 필요하면 3000번대 포트만 사용.
        - markdown 본문만 출력하고, 작업 과정 설명은 금지.
        - 도구/터미널/파일 조작 과정 언급 금지.
        - 코딩 에이전트가 바로 실행 가능한 실무형 계획으로 작성.

        TOOL_REQUEST 규칙(정보 부족 시에만):
        - 최신 정보/외부 근거가 없어 계획 품질이 떨어질 때만 TOOL_REQUEST를 출력.
        - TOOL_REQUEST를 출력할 때는 PLAN 본문을 쓰지 말고 아래 포맷만 출력.
        [TOOL_REQUEST]
        tool: research_search
        query: <한 줄 검색 질의>
        reason: <왜 필요한지 한 줄>
        [/TOOL_REQUEST]
        - tool 값은 반드시 research_search만 허용.

Agent runtime profile:
            - route: planner
- role_code: architect
- role_name: 플래너
- cli: gemini
- route_description: 제품 정의, 설계, 구현 계획
- expected_inputs: 요구사항
- expected_outputs: 실행 계획
- attached_skills: repo-reading, mvp-planning, architecture-design
- allowed_tools: research_search

### Follow-up Backlog Task
Path: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/FOLLOWUP_BACKLOG_TASK.json
(파일이 아직 생성되지 않음)


### Memory Selection
        Path: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/MEMORY_SELECTION.json
        ```json
        {
  "generated_at": "2026-03-13T12:57:47.965150+00:00",
  "job_id": "0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
  "source": "db",
  "corpus_counts": {
    "episodic": 5,
    "decisions": 5,
    "failure_patterns": 0,
    "conventions": 2
  },
  "planner_context": [
    "episodic_job_summary:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
    "improvement_strategy:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
    "conv_react_native",
    "conv_jest"
  ],
  "reviewer_context": [
    "episodic_job_summary:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
    "conv_react_native",
    "conv_jest"
  ],
  "coder_context": [
    "improvement_strategy:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
    "episodic_job_summary:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
    "conv_react_native",
    "conv_jest"
  ]
}
        ```

### Memory Context
        Path: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/MEMORY_CONTEXT.json
        ```json
        {
  "generated_at": "2026-03-13T12:57:47.965150+00:00",
  "job_id": "0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
  "repository": "manbalboy/agent-hub",
  "source": "db",
  "planner_context": [
    {
      "kind": "episodic",
      "id": "episodic_job_summary:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
      "summary": "strategy=test_hardening, overall=4.11, maturity=mvp",
      "signals": {
        "strategy": "test_hardening",
        "overall": 4.11,
        "maturity_level": "mvp",
        "persistent_low_categories": []
      }
    },
    {
      "kind": "decision",
      "id": "improvement_strategy:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
      "summary": "test_hardening",
      "strategy": "test_hardening",
      "strategy_focus": "testing",
      "change_reasons": [
        "동일 이슈 'issue_a3cd4778fc'가 최근 3회 내 2회 이상 반복됨",
        "최근 3회 점수 정체 감지 (4.11, 4.22, 4.11) — 변화폭 ≤ 0.15",
        "평가 우선/안정성 보호 원칙 기준에서 품질 근거가 부족함"
      ],
      "selected_task_titles": [
        "회귀 테스트 및 테스트 전략 보강"
      ]
    },
    {
      "kind": "convention",
      "id": "conv_react_native",
      "summary": "App layer is based on React Native",
      "type": "framework",
      "confidence": 0.92,
      "evidence_paths": [
        "package.json"
      ]
    },
    {
      "kind": "convention",
      "id": "conv_jest",
      "summary": "Unit/integration tests use Jest",
      "type": "testing",
      "confidence": 0.88,
      "evidence_paths": [
        "package.json"
      ]
    }
  ],
  "reviewer_context": [
    {
      "kind": "episodic",
      "id": "episodic_job_summary:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
      "summary": "strategy=test_hardening, overall=4.11, maturity=mvp",
      "signals": {
        "strategy": "test_hardening",
        "overall": 4.11,
        "maturity_level": "mvp",
        "persistent_low_categories": []
      }
    },
    {
      "kind": "convention",
      "id": "conv_react_native",
      "summary": "App layer is based on React Native",
      "type": "framework",
      "confidence": 0.92,
      "evidence_paths": [
        "package.json"
      ]
    },
    {
      "kind": "convention",
      "id": "conv_jest",
      "summary": "Unit/integration tests use Jest",
      "type": "testing",
      "confidence": 0.88,
      "evidence_paths": [
        "package.json"
      ]
    }
  ],
  "coder_context": [
    {
      "kind": "decision",
      "id": "improvement_strategy:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
      "summary": "test_hardening",
      "strategy": "test_hardening",
      "strategy_focus": "testing",
      "change_reasons": [
        "동일 이슈 'issue_a3cd4778fc'가 최근 3회 내 2회 이상 반복됨",
        "최근 3회 점수 정체 감지 (4.11, 4.22, 4.11) — 변화폭 ≤ 0.15",
        "평가 우선/안정성 보호 원칙 기준에서 품질 근거가 부족함"
      ],
      "selected_task_titles": [
        "회귀 테스트 및 테스트 전략 보강"
      ]
    },
    {
      "kind": "episodic",
      "id": "episodic_job_summary:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
      "summary": "strategy=test_hardening, overall=4.11, maturity=mvp",
      "signals": {
        "strategy": "test_hardening",
        "overall": 4.11,
        "maturity_level": "mvp",
        "persistent_low_categories": []
      }
    },
    {
      "kind": "convention",
      "id": "conv_react_native",
      "summary": "App layer is based on React Native",
      "type": "framework",
      "confidence": 0.92,
      "evidence_paths": [
        "package.json"
      ]
    },
    {
      "kind": "convention",
      "id": "conv_jest",
      "summary": "Unit/integration tests use Jest",
      "type": "testing",
      "confidence": 0.88,
      "evidence_paths": [
        "package.json"
      ]
    }
  ]
}
        ```

### Operator Inputs
        Path: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/OPERATOR_INPUTS.json
        ```json
        {
  "generated_at": "2026-03-13T12:57:45.489454+00:00",
  "job_id": "0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
  "repository": "manbalboy/agent-hub",
  "app_code": "baby-b",
  "resolved_inputs": [],
  "pending_inputs": [],
  "available_env_vars": []
}
        ```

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

고도화 플랜 단계 규칙(REVIEW 반영 시에만 적용):
- REVIEW.md TODO를 우선 반영하고, 현재 구현과 자연스럽게 연결되는 인접 기능만 추가 가능합니다.
- 톤앤매너(디자인 의도/문체/상호작용 스타일)와 일관성을 반드시 유지하세요.
- 동떨어진 신규 기능, 도메인 이탈 기능, 과도한 범위 확장은 금지합니다.
- 추가 기능은 최대 1~2개로 제한하고, 각 항목에 근거(왜 필요한지)와 구현 경계를 명시하세요.
