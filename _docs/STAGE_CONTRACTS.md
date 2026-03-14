# STAGE CONTRACTS

자동 생성 문서입니다. 각 단계의 입출력 계약을 정의합니다.

## idea_to_product_brief
- 입력: SPEC.md, SPEC.json, issue metadata
- 출력: PRODUCT_BRIEF.md
- 성공 조건: Goal/Problem/Target Users/Core Value/Success Metrics 섹션 존재
- 실패 조건: 문서 미생성 또는 핵심 섹션 누락
- 다음 단계 전달 데이터: goal, target_users, scope_inputs, success_metrics

## generate_user_flows
- 입력: PRODUCT_BRIEF.md
- 출력: USER_FLOWS.md
- 성공 조건: Primary/Secondary Flow + UX State Checklist(loading/empty/error) 존재
- 실패 조건: 흐름 단계 또는 상태 정의 누락
- 다음 단계 전달 데이터: primary_flow_steps, secondary_flows, ux_state_checklist

## define_mvp_scope
- 입력: PRODUCT_BRIEF.md, USER_FLOWS.md, SPEC.json
- 출력: MVP_SCOPE.md
- 성공 조건: In Scope / Out of Scope / Acceptance Gates 명시
- 실패 조건: 범위 구분 누락 또는 게이트 미정의
- 다음 단계 전달 데이터: in_scope, out_of_scope, acceptance_gates

## architecture_planning
- 입력: MVP_SCOPE.md, USER_FLOWS.md
- 출력: ARCHITECTURE_PLAN.md
- 성공 조건: Layer/Component/Data Contract/Quality Gate/Loop Safety 섹션 존재
- 실패 조건: 아키텍처 경계나 루프 안전 규칙 누락
- 다음 단계 전달 데이터: component_boundaries, quality_gates, loop_safety_rules

## project_scaffolding
- 입력: ARCHITECTURE_PLAN.md, MVP_SCOPE.md, SPEC.json, repo context
- 출력: SCAFFOLD_PLAN.md, BOOTSTRAP_REPORT.json
- 성공 조건: Repository State / Bootstrap Mode / Target Structure / Verification Checklist 존재
- 실패 조건: 스캐폴딩 전략 또는 레포 상태 판단 누락
- 다음 단계 전달 데이터: repository_state, bootstrap_mode, required_setup_commands

## product_review
- 입력: REVIEW.md, TEST_REPORT_*.md, UX_REVIEW.md, ARCHITECTURE_PLAN.md
- 출력: PRODUCT_REVIEW.json, REVIEW_HISTORY.json, IMPROVEMENT_BACKLOG.json, REPO_MATURITY.json, QUALITY_TREND.json
- 성공 조건: 9개 품질 카테고리 점수 + 개선 후보 + quality gate 생성
- 실패 조건: 필수 점수 누락 또는 payload validation 실패
- 다음 단계 전달 데이터: overall_score, categories_below_threshold, improvement_candidates, maturity_level, trend_direction

## improvement_stage
- 입력: PRODUCT_REVIEW.json, REVIEW_HISTORY.json, IMPROVEMENT_BACKLOG.json
- 출력: IMPROVEMENT_LOOP_STATE.json, IMPROVEMENT_PLAN.md, NEXT_IMPROVEMENT_TASKS.json
- 성공 조건: 반복/정체/하락 감지 + 전략 변경 여부 + 다음 작업 리스트 생성
- 실패 조건: 루프 가드 계산 실패 또는 개선 작업 산출물 미생성
- 다음 단계 전달 데이터: strategy, next_scope_restriction, rollback_recommended, next_tasks
