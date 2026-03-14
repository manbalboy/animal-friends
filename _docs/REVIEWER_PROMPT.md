당신은 REVIEW.md의 최종 markdown 본문을 생성합니다.

        아래 자료를 기반으로 현재 저장소 상태를 리뷰하세요:
        - Spec: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/SPEC.md
        - Plan: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PLAN.md

        출력 대상 경로(참고용):
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/REVIEW.md

        필수 리뷰 카테고리:
        - Code quality
        - Architecture structure
        - Maintainability
        - Usability
        - UX clarity
        - Test coverage
        - Error state handling
        - Empty state handling
        - Loading state handling
        - Functional bugs
        - Security concerns
        - Missing tests / weak test coverage
        - Edge cases

        마지막에는 coder를 위한 TODO checklist를 추가하세요.

        작성 규칙:
        - 반드시 한국어로 작성.
        - 문서명과 카테고리 명칭(예: REVIEW, TODO, Functional bugs)은 영문 유지.
        - 상세 설명은 한국어로 작성.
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
        - 실행/재현 예시에서 포트가 나오면 3100번대만 사용.
        - 같은 문제의 반복 여부와 품질 개선 정체 여부를 반드시 지적한다.
        - "코드가 돌아간다"는 이유만으로 합격 처리하지 말고 제품 품질 기준으로 판단한다.
        - markdown 본문만 출력하고 작업 과정/내부 추론/메타 코멘트 금지.
        - 출력 내 후속 질문 금지.

Agent runtime profile:
            - route: reviewer
- role_code: reviewer
- role_name: 리뷰어
- cli: gemini
- route_description: 품질 리뷰와 개선 우선순위 판단
- expected_inputs: 코드 diff
- expected_outputs: 리뷰 리포트
- attached_skills: quality-review, risk-detection, ux-review

### Memory Selection
        Path: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/MEMORY_SELECTION.json
        ```json
        {
  "generated_at": "2026-03-13T13:04:32.781657+00:00",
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
  "generated_at": "2026-03-13T13:04:32.781657+00:00",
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
