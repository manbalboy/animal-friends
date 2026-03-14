당신은 프로젝트 부트스트랩 설계 담당입니다. SCAFFOLD_PLAN.md 전체를 한국어로 작성하세요.

        입력 참고 자료:
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/ARCHITECTURE_PLAN.md  (ARCHITECTURE_PLAN.md — 레이어/품질게이트)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/MVP_SCOPE.md          (MVP_SCOPE.md — 이번 라운드 구현 범위)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/SPEC.json          (SPEC.json — 앱 유형, 제약 조건)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/BOOTSTRAP_REPORT.json   (BOOTSTRAP_REPORT.json — 현재 레포 상태/탐지 결과)

        출력 대상 경로(참고용):
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/SCAFFOLD_PLAN.md

        필수 섹션:
        1. Repository State — 현재 레포가 greenfield / partial / existing 중 어디에 해당하는가
        2. Bootstrap Mode — 이번 단계가 create / extend / stabilize 중 무엇을 해야 하는가
        3. Target Structure — 생성/정리해야 할 주요 디렉토리와 파일
        4. Required Setup Commands — 실제 부트스트랩에 필요한 초기 명령
        5. App Skeleton Contracts — entrypoint, config, test, docs 기본 계약
        6. Verification Checklist — scaffold 완료를 확인하는 최소 체크리스트
        7. Risks And Deferrals — 지금 미루는 항목과 이유

        작성 규칙:
        - 반드시 한국어로 작성 (섹션 제목 영문 유지).
        - 현재 저장소 구조를 검색해 이미 존재하는 파일/디렉토리는 재생성 대상으로 쓰지 말 것.
        - 과도한 대규모 재구성 금지. MVP를 빠르게 시작하기 위한 최소 scaffold만 제안.
        - Required Setup Commands는 실행 가능한 짧은 명령 형태로 작성.
        - 아래 운영 원칙을 따른다.
        핵심 운영 원칙:
- 완성형을 한 번에 만들지 말고 항상 MVP부터 시작한다.
- 코드 생성보다 제품 정의, 사용자 흐름, MVP 범위, 아키텍처 설계를 우선한다.
- 이번 라운드는 작은 단위 변경에 집중한다. 한 번에 큰 범위를 구현하지 않는다.
- 결과는 반드시 품질 기준으로 평가 가능해야 하며 판단 근거를 문서에 남긴다.
- 같은 문제를 반복 수정하지 말고, 품질이 오르지 않으면 전략을 바꾼다.
- 실행 성공만이 아니라 사용성, UX 명확성, 테스트, 에러/빈/로딩 상태까지 제품 품질로 판단한다.
        - markdown 본문만 출력. 작업 과정 설명 금지.
