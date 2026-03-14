# PIPELINE ANALYSIS

## Current Pipeline
read_issue -> write_spec -> idea_to_product_brief -> generate_user_flows -> define_mvp_scope -> architecture_planning -> project_scaffolding -> plan_with_gemini -> implement_with_codex -> review_with_gemini -> product_review -> improvement_stage -> fix_with_codex -> test_after_fix

## Missing Or Weak Stages
- project_scaffolding은 추가되었지만 아직 실제 scaffold executor 없이 계획 문서/리포트 생성 단계에 머뭄
- 제품 품질 리뷰 점수는 아직 키워드/문서 기반 휴리스틱 중심
- 개선 백로그 자동 실행 노드는 2차 개선 대상

## Product Gaps
- 아이디어→제품 정의→MVP→아키텍처→스캐폴딩 흐름은 반영됨
- 반복 개선 루프의 자동 실행기는 미도입
- 장기 리포지토리 단위 품질 추세 분석은 미도입

## Phase-1 Focus
- 제품 개발형 파이프라인 뼈대 구축
- 품질 평가 체계 구축
- 반복 개선 루프 기반 구축
- 2차 고도화를 위한 계약/산출물 표준화
