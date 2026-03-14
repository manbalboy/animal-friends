0. Context Anchor
- Job ID: 0e4b1ed4-a395-4d9f-80a6-e4761eedea35
- Issue Title: [초초장기] 동물소리 교육앱

1. Layer Structure
- **Presentation Layer (UI/View)**: `MainScreen`, `DetailScreen`, `AnimalCard`, `ActionButtons`, `FeedbackState`, `StatusNotice`, `SoundHalo`. 사용자 인터페이스를 렌더링하고 사용자 터치 입력을 처리합니다. 상태(State)를 직접 변경하지 않고 Application Layer(ViewModel)에 액션을 위임합니다.
- **Application Layer (ViewModel)**: `useAnimalExperience.ts`, `animalExperienceContent.ts`. 비즈니스 로직과 UI 상태(Loading, Empty, Error, Success)를 관리합니다. 오디오 재생, 중단, 시각적 피드백 상태 등 핵심 애플리케이션 흐름을 제어합니다.
- **Data Layer (Repository/Model)**: `localAnimalRepository.ts`, `animal.ts`. 애플리케이션에 필요한 데이터를 제공합니다. MVP에서는 네트워크 요청 없이 로컬 JSON(`animals.json`)에서 10종의 동물 데이터를 읽어옵니다.
- **Infrastructure Layer**: 기기 오디오 시스템 제어(소리 재생/중지) 및 파일 시스템 접근을 담당합니다.

2. Component Boundaries
- **`MainScreen`**: 스크롤 없이 10개의 동물 카드 목록을 그리드 형태로 배치하는 레이아웃 역할만 수행합니다. 복잡한 상태를 가지지 않습니다.
- **`DetailScreen`**: 특정 동물의 대형 이미지, 이름, 소리 듣기 버튼을 배치합니다. 오디오 재생 상태에 따른 시각적 피드백(`SoundHalo`)을 표현하고, 화면 이탈 시 오디오 즉각 중단 이벤트를 트리거합니다.
- **`AnimalCard`**: 동물의 이미지와 이름을 렌더링하는 순수 UI 컴포넌트입니다. 터치 시 네비게이션 액션을 상위로 전달합니다.
- **`ActionButtons`**: 최소 64px 이상의 터치 영역을 보장하는 재사용 가능한 버튼 컴포넌트입니다. (재생, 뒤로 가기, 재시도 등)
- **`FeedbackState` & `StatusNotice`**: 에러, 로딩, 데이터 없음 등의 예외 상태를 아이들이 놀라지 않게 부드럽고 친근한 시각적 요소(스피너, 슬픈 동물 그림 등)로 렌더링합니다.
- **`localAnimalRepository`**: 데이터의 로딩 성공 및 실패 결과만 반환하며, UI 상태(Error/Loading UI)에 직접 관여하지 않습니다.

3. Data Contracts
- **동물 데이터 모델 (`animal.ts`)**:
  ```typescript
  interface Animal {
    id: string;
    name: string;        // 한국어 이름
    imagePath: string;   // 로컬 이미지 에셋 경로
    soundPath: string;   // 동물 울음소리 오디오 경로
    voicePath: string;   // 이름 음성 오디오 경로
  }
  ```
- **상태 계약 (State Contract)**:
  - `Loading`: 데이터 로드 중 (발자국 애니메이션 또는 스피너 표시)
  - `Success`: 10종 데이터 로드 완료 (메인 화면 그리드 노출)
  - `Error`: 데이터 파싱 실패 또는 파일 누락 (친화적 에러 UI 표시)
  - `Empty`: 데이터 배열이 비어있음 (숨바꼭질 메시지 표시)
- **통신 방식**: ViewModel이 뷰에 상태(State)와 제어 함수(Action)를 제공하고, View는 사용자 입력에 따라 함수를 호출하여 상태 업데이트를 유도합니다.

4. Quality Gates
- **구현 진입 조건**:
  - `MVP_SCOPE.md`와 `USER_FLOWS.md` 문서의 요구사항이 명확히 정의되어 있어야 함.
  - 10종의 동물 데이터(JSON)와 관련 미디어 에셋(이미지, 소리, 음성)이 준비되어야 함.
- **완료 조건 (Acceptance Criteria)**:
  - **오디오 제어 무결성**: 소리 재생 중 뒤로 가기를 누르거나 앱이 백그라운드로 전환될 때, 오디오가 **즉시 100% 중지**되어야 함.
  - **UX 제약 조건 검증**: 앱 내 모든 조작 버튼의 크기는 **64px 이상**, 텍스트 크기는 **24px 이상**이어야 하며, `MainScreen`은 어떤 상황에서도 **스크롤 없이 10개의 카드가 노출**되어야 함.
  - **상태 대응 검증**: 인위적으로 `animals.json` 파일을 손상시키거나 지웠을 때, 시스템 크래시 없이 기획된 **Error 상태 UI(친근한 일러스트 및 재시도 버튼)**가 렌더링되어야 함.

5. Loop Safety Rules
- **동일 문제 반복 제한 조건**: 동일한 버그(예: 오디오 중단 실패, 레이아웃 깨짐) 수정을 위해 **3회 이상 반복적인 코드 변경이 발생할 경우**, 현재의 구현 방식을 즉시 폐기하고 라이브러리 교체 또는 단순화된 우회 로직으로 전략을 전면 수정한다.
- **품질 점수 정체 감지 기준**: 2회의 개선 루프(Improvement Loop)를 거친 후에도 버튼 크기나 No Scroll 제약 조건이 해결되지 않으면, 디자인 레이아웃(그리드 비율 등)을 근본적으로 재설계한다.
- **품질 하락 감지 기준**: 에러 상태 처리나 UI 개선 등 새로운 코드를 추가한 직후 핵심 기능(앱 실행 및 오디오 재생)이 오작동할 경우, 즉각적인 품질 하락으로 간주하고 작업을 중단한다.
- **전략 변경 트리거 조건**: 로컬 JSON 파싱 로직에서 원인 불명의 에러가 지속 발생할 경우, 파일 로딩 방식을 폐기하고 데이터를 TypeScript 상수 배열(`const animals = [...]`)로 직접 하드코딩하는 방식으로 전략을 전환한다.
- **복구 후보(Git Rollback) 정책**: 각 플로우(로딩, 메인 화면, 상세 화면 재생)가 Quality Gates를 통과할 때마다 안정화 커밋을 생성한다. 품질 하락이나 무한 개선 루프 감지 시, 망설임 없이 가장 최근의 안정화 커밋으로 `git reset --hard`를 수행하여 깨끗한 상태에서 다시 시작한다.

6. Technology Decisions
- **프레임워크**: React Native (또는 Expo) - 단일 코드베이스로 모바일 앱을 구성할 수 있으며, 오디오 제어(Expo AV) 및 UI 구성에 유리합니다.
- **언어**: TypeScript - 컴파일 타임에 데이터 계약(`Animal` 스키마) 위반을 감지하고 런타임 에러를 방지하여 어린이 사용자의 앱 강제 종료 경험을 최소화합니다.
- **상태 관리**: React Hooks (Custom Hook `useAnimalExperience`) - 초기 MVP의 단순한 상태(데이터 로드, 오디오 재생)를 관리하기에 충분하며, 과도한 외부 라이브러리 도입으로 인한 복잡도를 줄입니다.
- **스타일링**: 내장 StyleSheet - 타겟 사용자(5~7세)를 위한 절대적인 크기(64px 버튼 등)와 직관적인 비율을 엄격하게 제어하기 위해 외부 UI 프레임워크에 의존하지 않고 바닐라 스타일링을 채택합니다.

7. Extension Points
- **다국어 및 음성 확장**: 데이터 스키마(`Animal`)에 `voicePath_en`, `name_en` 필드를 추가하고, ViewModel에서 locale 정보를 주입받아 재생할 파일을 동적으로 결정할 수 있도록 설계합니다.
- **동물 데이터 확장**: `localAnimalRepository`의 반환 로직을 수정하여 추후 원격 API 통신이나 카테고리 필터링이 가능하도록 인터페이스(Interface) 기반으로 분리해 둡니다.
- **인터랙션 확장**: `SoundHalo` 및 `FeedbackState` 컴포넌트를 독립적으로 유지하여, 추후 Lottie 같은 고급 애니메이션 라이브러리로 쉽게 교체(Drop-in replacement)할 수 있도록 컴포넌트 결합도를 낮게 유지합니다.
