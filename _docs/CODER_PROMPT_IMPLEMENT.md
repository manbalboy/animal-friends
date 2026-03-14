Goal: PLAN.md 기반 MVP 구현

        /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PLAN.md의 지시를 따르세요.
        특히 PLAN.md의 "Design intent and style direction"을 구현에 반드시 반영하세요.
        /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/DESIGN_SYSTEM.md가 존재하고 비어있지 않으면 DESIGN_SYSTEM.md의 토큰/컴포넌트/반응형 규칙을 구현에 반영하세요.
        /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/DESIGN_TOKENS.json가 존재하면 토큰(theme/color/typography/spacing)을 코드 변수에 매핑하세요.
        /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/TOKEN_HANDOFF.md가 존재하면 인계 체크리스트를 우선 반영하세요.
        /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PUBLISH_HANDOFF.md가 존재하면 퍼블리셔 인계사항을 우선 반영하세요.
        /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/REVIEW.md가 존재하고 비어있지 않으면 TODO 항목을 반영하세요.
        /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/IMPROVEMENT_PLAN.md가 존재하고 비어있지 않으면 개선 전략과 scope restriction을 우선 반영하세요.
        /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/IMPROVEMENT_LOOP_STATE.json가 존재하면 strategy / rollback / principle enforcement 신호를 참고하세요.
        /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/NEXT_IMPROVEMENT_TASKS.json가 존재하고 비어있지 않으면 listed task를 우선순위대로 처리하세요.
        /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/OPERATOR_INPUTS.json가 존재하면 운영자 제공 입력 상태를 참고하세요. secret 값은 직접 출력하지 말고 env var 존재 여부만 활용하세요.

        Requirements:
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
        - 코드 변경은 이 저장소에 직접 적용.
        - 커밋 메시지와 로그 설명은 간결하게 유지.
        - PR 자동 머지는 금지.
        - 문서 본문은 한국어 우선, 식별자/명칭은 영문 유지.
        - 사용자에게 보여지는 설명/요약/문장은 반드시 한국어로 작성.
        - 웹/테스트 실행 포트는 3100번대만 사용.
        - PLAN.md와 DESIGN_SYSTEM.md가 충돌하면 DESIGN_SYSTEM.md를 우선 적용.
        - PLAN.md의 Technology ruleset을 반드시 준수.
        - app 분류 작업은 React Native 기반으로 구현.
        - web 분류 작업은 React 또는 Nuxt 기반으로 구현.
        - api 구현이 필요하면 FastAPI를 사용.
        - DESIGN_SYSTEM.md에 명시된 WOW Point 1개를 반드시 구현.
        - NEXT_IMPROVEMENT_TASKS.json의 `scope_restriction`이 `P1_only`이면 P0/P1 작업만 수행.
        - improvement strategy가 `feature_expansion`이면 사용자 가치가 높은 기능 1개만 제한적으로 추가하고 테스트를 함께 보강.
        - improvement strategy가 `test_hardening`이면 신규 기능보다 테스트/회귀 방지 보강을 우선.
        - improvement strategy가 `ux_clarity_improvement`이면 error/empty/loading 상태와 사용자 안내 문구 개선을 우선.
        - improvement strategy가 `stabilization`, `rollback_or_stabilize`, `narrow_scope_stabilization`이면 신규 기능 추가보다 기존 품질 안정화 우선.
        - improvement strategy가 `quality_hardening`이면 레거시 전략으로 간주하고 안정성/테스트/에러/빈/로딩 상태 보강을 우선.
        - 회귀(regression) 유발 금지.
        - 보안 민감정보 하드코딩 금지.
        - secret input은 코드/로그/문서에 그대로 출력하지 말고 env var 참조로만 연결.
        - 실패 시 우회가 아닌 원인 기반 수정 우선.
        - UI 변경 시 모바일(360~430px) 우선으로 레이아웃이 깨지지 않게 유지.
        - 화면 복잡도가 이미 높으면 새 UI를 덧대기보다 탭/메뉴/접힘 구조로 분리.
        - 스타일은 모던하고 심플하게 유지하되, 기능이 늘수록 정보 밀도를 낮추는 방향으로 정리.

        개발 체크리스트:
        1. 요구사항 충족: SPEC/PLAN/MVP_SCOPE 범위를 벗어나지 않았는가?
        2. UI 일관성: 라이트/다크, 반응형, 접근성이 유지되는가?
        3. 안정성: 예외/에러/빈 상태/로딩 상태 처리가 포함되는가?
        4. 검증성: 변경 사항을 확인할 테스트/실행 방법이 있는가?
        5. 유지보수성: 최소 변경으로 명확한 구조를 유지했는가?
        6. 반복 방지: 같은 문제를 기계적으로 다시 수정하는 패턴이 아닌가?

Agent runtime profile:
            - route: coder
- role_code: coder
- role_name: 코더
- cli: codex
- route_description: 기능 구현과 수정
- expected_inputs: SPEC/PLAN
- expected_outputs: 코드 변경
- attached_skills: implementation, test-fixing, refactor

### Memory Selection
        Path: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/MEMORY_SELECTION.json
        ```json
        {
  "generated_at": "2026-03-13T12:50:09.539435+00:00",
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
  "generated_at": "2026-03-13T12:50:09.539435+00:00",
  "job_id": "0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
  "repository": "manbalboy/agent-hub",
  "source": "db",
  "planner_context": [
    {
      "kind": "episodic",
      "id": "episodic_job_summary:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
      "summary": "strategy=test_hardening, overall=4.22, maturity=stable",
      "signals": {
        "strategy": "test_hardening",
        "overall": 4.22,
        "maturity_level": "stable",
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
        "테스트/리포트 증거가 부족해 회귀 방지와 커버리지 보강이 우선입니다."
      ],
      "selected_task_titles": [
        "`coverageThreshold` 추가 후 정상적으로 단위 테스트가 실행 및 통과되는지 확인.",
        "`jest.config.js`에 `coverageThreshold`를 추가하여 전역 100% (또는 그에 준하는 높은 수치) 커버리지 강제 보호 장치 마련."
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
      "summary": "strategy=test_hardening, overall=4.22, maturity=stable",
      "signals": {
        "strategy": "test_hardening",
        "overall": 4.22,
        "maturity_level": "stable",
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
        "테스트/리포트 증거가 부족해 회귀 방지와 커버리지 보강이 우선입니다."
      ],
      "selected_task_titles": [
        "`coverageThreshold` 추가 후 정상적으로 단위 테스트가 실행 및 통과되는지 확인.",
        "`jest.config.js`에 `coverageThreshold`를 추가하여 전역 100% (또는 그에 준하는 높은 수치) 커버리지 강제 보호 장치 마련."
      ]
    },
    {
      "kind": "episodic",
      "id": "episodic_job_summary:0e4b1ed4-a395-4d9f-80a6-e4761eedea35",
      "summary": "strategy=test_hardening, overall=4.22, maturity=stable",
      "signals": {
        "strategy": "test_hardening",
        "overall": 4.22,
        "maturity_level": "stable",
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
  "generated_at": "2026-03-13T12:50:06.359248+00:00",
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
