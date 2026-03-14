당신은 제품 범위 결정 전문가입니다. MVP_SCOPE.md 전체를 한국어로 작성하세요.

        입력 참고 자료:
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PRODUCT_BRIEF.md  (PRODUCT_BRIEF.md)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/USER_FLOWS.md     (USER_FLOWS.md)
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/SPEC.json      (SPEC.json — scope_in / scope_out)

        아래에 입력 파일 내용이 인라인으로 포함되어 있습니다. 실제 범위와 흐름을 기준으로 결정하세요.
        ### PRODUCT_BRIEF.md Content
        Path: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/PRODUCT_BRIEF.md
        ```md
        0. Context Anchor
- Job ID: 0e4b1ed4-a395-4d9f-80a6-e4761eedea35
- Issue Title: [초초장기] 동물소리 교육앱

1. Product Goal
5~7세 어린이들이 글을 읽지 못해도 직관적인 터치만으로 동물 이름과 소리를 쉽게 배우고 즐길 수 있는 독립적인 교육 환경을 제공한다.

2. Problem Statement
기존 책은 소리를 들을 수 없고, 영상은 상호작용이 불가능하며, 기존의 학습 앱은 아이들의 흥미를 지속하기 어려워 부모의 지속적인 도움 없이 아이 스스로 동물 소리와 이름을 학습하기 어렵다.

3. Target Users
- 1차 사용자: 5~7세 어린이 (글을 읽지 못하며 직관적인 시각/청각적 피드백이 필요한 실사용자)
- 2차 사용자: 부모 및 유치원 교사 (아이들이 안전하고 독립적으로 학습할 수 있는 도구를 찾는 보호자 및 교육자)

4. Core Value
글을 몰라도 사용할 수 있는 크고 직관적인 UI(최소 64px 이상의 버튼, 24px 이상의 텍스트)와 스크롤이 없는 단순한 화면 구성을 통해, 부모의 개입 없이도 아이가 혼자 터치하며 즉각적인 시청각적 반응을 얻을 수 있는 100% 상호작용 교육 경험을 제공한다.

5. Scope Inputs
- 10종의 기초 동물 데이터 제공 (개, 고양이, 소, 돼지, 닭, 사자, 코끼리, 양, 말, 원숭이)
- 동물 목록 화면(메인 화면): 동물 카드 그리드 제공 및 터치 시 상세 화면 이동
- 동물 상세 화면: 큰 동물 그림, 동물 이름 텍스트, 소리 듣기 버튼(🔊) 제공
- 소리 재생 기능: 이미지나 버튼 터치 시 동물 소리와 동물 이름 음성 연속 재생

6. Success Metrics
- 앱 신규 설치 수
- 1회 실행 시 평균 앱 사용 체류 시간
- 주간 활성 사용자 재방문율(Retention Rate)

7. Non-Goals
- 사용자 계정 생성 및 로그인 기능
- 앱 내 광고 삽입 및 결제 유도
- 점수 경쟁, 레벨업 등 복잡한 게임화 요소
- 영어 이름 지원 및 상세 동물 설명 제공 (초기 MVP에서 제외)
- 스크롤을 요구하는 복잡한 내비게이션 및 화면 전환
        ```
        ### USER_FLOWS.md Content
        Path: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/USER_FLOWS.md
        ```md
        0. Context Anchor
- Job ID: 0e4b1ed4-a395-4d9f-80a6-e4761eedea35
- Issue Title: [초초장기] 동물소리 교육앱

1. Primary Flow
1. **앱 실행 및 로딩 (App Launch)**
   - **User Action**: 기기에서 앱 아이콘을 터치하여 실행한다.
   - **System Response**: 스플래시 화면 노출 후 `MainScreen`으로 진입하여 `localAnimalRepository`에서 10종의 동물 데이터를 불러온다. (로딩 중 `FeedbackState` 스피너 표시)
2. **동물 목록 탐색 (Browse Animals)**
   - **User Action**: `MainScreen`에서 10개의 동물 카드(`AnimalCard`) 목록을 시각적으로 확인한다.
   - **System Response**: 스크롤이 필요 없는 그리드 형태로 동물의 이미지와 이름 텍스트를 크고 직관적으로 배치하여 제공한다.
3. **동물 선택 (Select Animal)**
   - **User Action**: 관심 있는 동물의 카드(`AnimalCard`)를 터치한다.
   - **System Response**: `DetailScreen`으로 즉각 전환되며, 선택한 동물의 대형 이미지, 이름 텍스트, 크고 명확한 소리 듣기 버튼(🔊)을 화면 중앙에 표시한다.
4. **동물 소리 및 이름 듣기 (Play Sound)**
   - **User Action**: `DetailScreen`에서 동물의 큰 이미지나 소리 듣기 버튼(`ActionButtons`)을 터치한다.
   - **System Response**: 동물의 울음소리와 이름 음성을 연속으로 재생하며, 소리 재생 중임을 알리는 시각적 피드백(`SoundHalo` 효과)을 이미지 주변에 표시한다.
5. **메인 화면으로 복귀 (Return to Main)**
   - **User Action**: 화면의 크고 직관적인 뒤로 가기/닫기 버튼을 터치한다.
   - **System Response**: 현재 재생 중인 소리가 있다면 즉시 중단하고, 다시 동물 카드 목록이 있는 `MainScreen`으로 전환한다.

2. Secondary Flows
- **소리 재생 중 다른 상호작용 (Audio Playback Interruption)**
  - **User Action**: 소리가 재생 중일 때 뒤로 가기를 누르거나 다른 버튼을 시도한다.
  - **System Response**: 재생 중인 오디오를 즉시 중지하고 사용자 액션(화면 이동 등)을 최우선으로 즉각 처리하여 답답함을 방지한다.
- **오디오 재생 실패 (Audio Playback Error)**
  - **User Action**: 소리 듣기 버튼을 눌렀으나 파일 누락이나 기기 오류로 소리가 나지 않는다.
  - **System Response**: `StatusNotice`를 통해 "소리를 들려줄 수 없어요"와 같은 부드러운 시각적 아이콘(예: 땀 흘리는 동물 얼굴)을 잠깐 띄워 오류를 안내하고 원래 상태로 복구한다.
- **데이터 로딩 실패 (Data Load Error)**
  - **User Action**: 앱을 실행했으나 동물 데이터를 불러오지 못한다.
  - **System Response**: `FeedbackState` 컴포넌트를 사용하여 친근한 에러 화면을 띄우고, 아이들이나 부모가 다시 시도할 수 있도록 큰 재시도 버튼을 제공한다.

3. UX State Checklist
- **Loading 상태**: 앱 실행 시 데이터(`animals.json`)를 불러오는 동안, 아이들이 지루해하거나 앱이 멈춘 것으로 오해하지 않도록 통통 튀는 동물 발자국 모양의 애니메이션이나 귀여운 로딩 스피너(`FeedbackState`)를 표시한다.
- **Empty 상태**: 초기 구동 시 동물 데이터가 비어 있는 경우, 빈 화면 대신 "동물 친구들이 숨바꼭질 중이에요!"와 같은 메시지와 함께 다시 불러오기 버튼(`ActionButtons`)을 중앙에 배치하여 혼란을 방지한다.
- **Error 상태**: 오디오 재생이나 데이터 로드 실패 시, 빨간색의 위협적인 경고창이나 복잡한 텍스트 알림 대신 부드러운 색상과 슬픈 표정의 동물 일러스트(`StatusNotice`)를 사용하여 아이들이 놀라지 않게 안내하고 직관적인 복구(재시도) 액션을 유도한다.

4. Entry/Exit Points
- **Entry Points**: 
  - 기기의 바탕화면이나 앱 서랍에서 앱 아이콘을 터치하여 `MainScreen`으로 진입.
- **Exit Points**: 
  - 기기의 물리/소프트웨어 홈 버튼을 누르거나 스와이프하여 앱을 백그라운드로 전환. (이탈 시 재생 중인 모든 오디오 및 애니메이션은 즉시 일시 정지/중단됨)
        ```
        ### SPEC.json Content
        Path: /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/SPEC.json
        ```json
        {
  "schema_version": "1.0",
  "repository": "manbalboy/agent-hub",
  "app_type": "app",
  "issue": {
    "number": 115,
    "url": "https://github.com/manbalboy/agent-hub/issues/115",
    "title": "[초초장기] 동물소리 교육앱"
  },
  "goal": "# 동물 소리 학습 앱 PRD",
  "scope_in": [
    "# 동물 소리 학습 앱 PRD",
    "## 1. 제품 개요",
    "**제품명 (가칭)**",
    "동물 친구들 (Animal Friends)",
    "**목적**",
    "5~7세 아이들이 **동물 이름과 소리를 쉽게 배우는 교육용 앱**"
  ],
  "scope_out": [
    "요청 본문에 없는 신규 대기능 추가",
    "전체 시스템 구조 재작성",
    "자동 머지/자동 배포"
  ],
  "acceptance_criteria": [
    "핵심 목표('# 동물 소리 학습 앱 PRD')가 재현 가능하게 동작한다.",
    "실행/검증 방법이 문서로 제공된다.",
    "범위(in/out)와 리스크가 문서에 명시된다."
  ],
  "constraints": [
    "우선순위 규칙: SPEC.json > SPEC.md > issue 원문",
    "MVP 우선, 과도한 범위 확장 금지",
    "보안/파괴적 명령은 승인 없이 실행 금지"
  ],
  "risks": [
    {
      "name": "요구사항 모호성",
      "mitigation": "모호 항목은 보완 질문으로 명확화"
    },
    {
      "name": "범위 확장",
      "mitigation": "scope_out 명시 및 게이트로 차단"
    }
  ],
  "validation": {
    "test_strategy": "핵심 기능 재현 + 기본 테스트 명령 통과",
    "required_reports": [
      "PLAN.md",
      "REVIEW.md",
      "STATUS.md"
    ]
  },
  "artifacts": [
    "SPEC.md",
    "SPEC.json",
    "PLAN.md"
  ],
  "priority_order": [
    "SPEC.json",
    "SPEC.md",
    "issue_body"
  ],
  "raw_request": "---\n\n# 동물 소리 학습 앱 PRD\n\n## 1. 제품 개요\n\n**제품명 (가칭)**\n동물 친구들 (Animal Friends)\n\n**목적**\n5~7세 아이들이 **동물 이름과 소리를 쉽게 배우는 교육용 앱**\n\n**제품 타입**\n교육 / 학습 앱 (게임 아님)\n\n**핵심 기능**\n\n* 동물 그림 보기\n* 동물 소리 듣기\n* 동물 이름 음성 듣기\n\n---\n\n# 2. 타겟 사용자\n\n### 주요 사용자\n\n* 5~7세 어린이\n\n### 보조 사용자\n\n* 부모\n* 유치원 교사\n\n---\n\n# 3. 사용자 문제\n\n아이들이 동물 이름과 소리를 배우는 방법이 제한적\n\n문제점\n\n* 책은 소리가 없음\n* 영상은 인터랙션 없음\n* 단순 학습 앱은 재미 없음\n\n---\n\n# 4. 제품 목표\n\n아이들이 **터치만으로 동물 소리를 듣고 이름을 배울 수 있는 앱**\n\n목표\n\n* 쉽고 직관적인 UI\n* 글을 못 읽어도 사용 가능\n* 부모 도움 없이 사용 가능\n\n---\n\n# 5. 핵심 기능\n\n## 5.1 동물 목록 화면\n\n사용자는 동물 카드 목록을 볼 수 있다.\n\n동물 예시\n\n* 개\n* 고양이\n* 소\n* 돼지\n* 닭\n* 사자\n* 코끼리\n* 원숭이\n* 양\n* 말\n\n총 10~20개\n\n---\n\n## 5.2 동물 소리 재생\n\n사용자가 동물 이미지를 터치하면\n\n1️⃣ 동물 소리 재생\n2️⃣ 동물 이름 음성 재생\n\n예\n\n개 클릭\n\n멍멍\n\"강아지!\"\n\n---\n\n## 5.3 동물 상세 화면\n\n구성\n\n* 큰 동물 그림\n* 이름 텍스트\n* 소리 버튼\n\n버튼\n\n🔊 소리 듣기\n\n---\n\n# 6. 화면 구조\n\n## 화면 1: 메인 화면\n\n구성\n\n앱 로고\n동물 카드 그리드\n\n예\n\n🐶 🐱 🐮\n🐷 🐔 🦁\n🐘 🐵 🐑\n\n카드 터치 → 상세 화면 이동\n\n---\n\n## 화면 2: 동물 상세\n\n구성\n\n큰 동물 그림\n\n예\n\n🐶\n\n텍스트\n\n\"강아지\"\n\n버튼\n\n🔊 소리 듣기\n\n뒤로가기 버튼\n\n---\n\n# 7. UX 디자인 원칙\n\n아이 UX 중요\n\n### UI 규칙\n\n버튼 크기\n\n최소\n64px 이상\n\n색상\n\n* 밝은 색\n* 대비 높은 색\n\n텍스트\n\n* 큰 글씨\n* 24px 이상\n\n---\n\n# 8. 콘텐츠\n\n### 동물 리스트\n\n초기 버전\n\n| 동물  | 소리  |\n| --- | --- |\n| 개   | 멍멍  |\n| 고양이 | 야옹  |\n| 소   | 음머  |\n| 돼지  | 꿀꿀  |\n| 닭   | 꼬끼오 |\n| 사자  | 어흥  |\n| 코끼리 | 뿌우  |\n| 양   | 메에  |\n| 말   | 히잉  |\n| 원숭이 | 우끼  |\n\n---\n\n# 9. 기술 요구사항\n\n## 플랫폼\n\n초기\n\n* Android\n\n추후\n\n* iOS\n\n---\n\n## 개발 프레임워크 (추천)\n\n초보용\n\n* React Native\n\n\n---\n\n## 데이터 구조 예시\n\n```json\n[\n  {\n    \"name\": \"dog\",\n    \"korean\": \"강아지\",\n    \"image\": \"dog.png\",\n    \"sound\": \"dog.mp3\"\n  }\n]\n```\n\n---\n\n# 10. MVP 범위\n\n최초 출시 버전\n\n포함\n\n* 동물 10종\n* 이미지\n* 소리 재생\n* 동물 상세 화면\n\n제외\n\n* 로그인\n* 광고\n* 점수\n* 레벨\n\n---\n\n# 11. 출시 목표\n\n### 버전 1.0\n\n동물 소리 학습 앱\n\n### 이후 업데이트\n\n* 동물 추가\n* 영어 이름\n* 동물 설명\n\n---\n\n# 12. 성공 지표\n\n학습 앱 기준\n\n지표\n\n* 설치 수\n* 앱 사용 시간\n* 재방문율\n\n---\n\n# 13. 일정 예시\n\n| 단계  | 기간 |\n| --- | -- |\n| 기획  | 1일 |\n| 디자인 | 1일 |\n| 개발  | 3일 |\n| 테스트 | 1일 |\n\n총\n\n약 1주\n\n---\n\n# 14. 리스크\n\n문제\n\n* 동물 소리 저작권\n* 이미지 저작권\n\n해결\n\n* 무료 리소스 사용\n* 직접 제작\n\n---\n\n# 15. 확장 아이디어\n\n추후 기능\n\n* 동물 퀴즈\n* 동물 애니메이션\n* AR 동물 보기\n\n\n\n---\n\n\n**앱 화면 와이어프레임**\n **무료 동물 이미지/소리 리소스 사이트**\n **앱스토어 출시 체크리스트**\n\n\n--- \n\n앱 어플리케이션 제공 \n\n-- \n\n**절대원칙**\n- 어린이들이 사용할 앱이기때문에 화면이 단순해야하며 아기자기해야한다. \n_ 스크롤을 최대한 안사용하고 단순하고 간편한 ui 여야한다.",
  "_quality": {
    "validation": {
      "passed": true,
      "score": 100,
      "reject_codes": [],
      "findings": []
    },
    "rewrites": [],
    "risk_report": {
      "risks": [],
      "risk_count": 0
    },
    "issue_context": {
      "keywords": [
        "초초장기",
        "동물소리",
        "교육앱",
        "동물",
        "소리",
        "학습",
        "prd",
        "제품",
        "개요",
        "제품명",
        "가칭",
        "친구들"
      ],
      "line_count": 180
    },
    "repo_context": {
      "stack": [
        "node"
      ],
      "has_readme_excerpt": true
    }
  }
}
        ```

        출력 대상 경로(참고용):
        - /home/docker/agentHub/workspaces/baby-b/manbalboy__agent-hub/_docs/MVP_SCOPE.md

        필수 섹션:
        0. Context Anchor — 아래 두 줄을 정확히 포함
           - Job ID: 0e4b1ed4-a395-4d9f-80a6-e4761eedea35
           - Issue Title: [초초장기] 동물소리 교육앱
        1. In Scope — 이번 MVP에 반드시 포함되는 기능 목록 (우선순위 표기)
        2. Out of Scope — 의도적으로 제외한 기능과 제외 이유
        3. MVP Acceptance Gates — MVP가 완료되었다고 판단하는 최소 조건 (최소 3개)
        4. Post-MVP Candidates — MVP 이후 개선 루프에서 다룰 후보 기능
        5. Scope Decision Rationale — 범위 결정의 근거 (리소스, 리스크, 사용자 우선순위)

        작성 규칙:
        - 반드시 한국어로 작성 (섹션 제목 영문 유지).
        - "In Scope" 각 항목에는 우선순위(P1/P2)와 완료 조건을 함께 작성.
        - MVP Acceptance Gates는 재현 가능하고 검증 가능한 조건이어야 함.
        - 저장소 현황을 검색해 이미 구현된 기능은 In Scope에서 제외하거나 개선 범위로 표기.
        - 아래 운영 원칙을 따른다.
        핵심 운영 원칙:
- 완성형을 한 번에 만들지 말고 항상 MVP부터 시작한다.
- 코드 생성보다 제품 정의, 사용자 흐름, MVP 범위, 아키텍처 설계를 우선한다.
- 이번 라운드는 작은 단위 변경에 집중한다. 한 번에 큰 범위를 구현하지 않는다.
- 결과는 반드시 품질 기준으로 평가 가능해야 하며 판단 근거를 문서에 남긴다.
- 같은 문제를 반복 수정하지 말고, 품질이 오르지 않으면 전략을 바꾼다.
- 실행 성공만이 아니라 사용성, UX 명확성, 테스트, 에러/빈/로딩 상태까지 제품 품질로 판단한다.
        - markdown 본문만 출력. 작업 과정 설명 금지.
