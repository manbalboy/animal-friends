# 개발 가이드

이 문서는 현재 저장소의 개발, 실행, 테스트, 수동 검증, 문서 동기화 절차를 코드 기준으로 정리합니다. 기준 소스는 `package.json`, `app.json`, `index.ts`, `App.tsx`, `scripts/run-jest.js`, `src/**`, `tests/**`, `_docs/**`입니다.

## 저장소 개요

- 저장소 형태는 단일 Expo 애플리케이션입니다.
- 앱 엔트리 포인트는 `index.ts`, 앱 루트는 `App.tsx`입니다.
- 핵심 계층은 `src/data -> src/viewmodels -> src/screens / src/components` 구조입니다.
- 앱 코드, 테스트, 운영 문서를 같은 저장소에서 함께 관리합니다.
- `app.json` 기준 앱은 `portrait` 고정이며 자동 라이트/다크 모드 전환을 사용합니다.
- Preview는 [`_docs/PREVIEW.md`](./_docs/PREVIEW.md)에 기록되며 현재는 루트 `Dockerfile` 부재로 `skipped` 상태입니다.

## 개발 환경 전제

설치:

```bash
npm install
```

전제 조건:

- 패키지 매니저는 `npm`을 기준으로 사용합니다.
- 필수 환경 변수는 없습니다.
- 문서와 운영 절차에서는 포트 `3100` 사용을 권장하지만 스크립트 자체는 포트를 강제하지 않습니다.

## 일상 개발 루프

1. `npm install`로 의존성을 맞춥니다.
2. `npm start -- --port 3100` 또는 대상 플랫폼 명령으로 개발 서버를 띄웁니다.
3. 코드나 문서를 수정합니다.
4. 기본 품질 게이트로 `npm run typecheck`, `npm test`를 실행합니다.
5. 커버리지나 특정 UX 흐름 확인이 필요하면 `npm run test:coverage`, `npm run test-ux-clarity`를 추가로 실행합니다.
6. UI, 상태 전이, 자산, 권리 정책을 건드렸다면 수동 QA와 루트 문서 4종 검토를 함께 수행합니다.

## 실행 명령

| 명령 | 설명 |
|---|---|
| `npm start -- --port 3100` | Expo 개발 서버 실행 |
| `npm run android -- --port 3100` | Android 대상 실행 |
| `npm run ios -- --port 3100` | iOS 대상 실행 |
| `npm run web -- --port 3100` | 웹 대상 실행 |
| `npm start -- --port 3100 --clear` | Expo 및 Metro 캐시 초기화 |
| `npm run typecheck` | TypeScript 타입 검사 |
| `npm test` | 전체 Jest 테스트 실행 |
| `npm run test:coverage` | 커버리지 리포트와 함께 전체 테스트 실행 |
| `npm run test-ux-clarity` | UX clarity 통합 테스트만 단독 실행 |

보조 설명:

- `package.json`의 기본 스크립트는 `expo start`, `expo start --android`, `expo start --ios`, `expo start --web`입니다.
- `scripts/run-jest.js`는 외부 러너가 넘기는 `--run` 인자를 제거하고 Jest를 항상 `--runInBand`로 실행합니다.
- `coverage/`는 `npm run test:coverage` 결과로 생성되는 산출물입니다.

## 코드 구조와 책임

### 루트와 설정

- `app.json`: 앱 이름, orientation, 아이콘, 스플래시, Android adaptive icon, 웹 파비콘을 정의합니다.
- `package.json`: 실행과 테스트 스크립트, 런타임과 개발 의존성을 정의합니다.
- `jest.config.js`, `jest.setup.ts`: Jest preset, 커버리지 기준, 테스트 환경 초기화를 담당합니다.
- `README.md`, `DEVELOPMENT_GUIDE.md`, `COPYRIGHT.md`, `_docs/DOCUMENTATION_PLAN.md`: 루트 기술 문서와 문서 운영 기준입니다.

### 앱 계층

- `src/data/animals.json`: 동물 10종의 `id`, `name`, `emoji`, `soundText`, `voiceText`를 정의합니다.
- `src/data/localAnimalRepository.ts`: 로컬 JSON을 읽는 저장소 역할을 합니다.
- `src/viewmodels/useAnimalExperience.ts`: 컬렉션 상태, 상세 진입, 자동 재생, 오류 처리, 재시도를 제어합니다.
- `src/viewmodels/animalExperienceContent.ts`: notice 문구, collection state, playback state, feedback 콘텐츠를 정의합니다.
- `src/screens/MainScreen.tsx`: 카드 목록 또는 loading/empty/error 피드백을 렌더링합니다.
- `src/screens/DetailScreen.tsx`: back 버튼, hero, replay CTA, floating notice를 렌더링합니다.
- `src/components/**`: 카드, 액션 버튼, feedback, layout 조각을 제공합니다.
- `src/theme/**`: 디자인 토큰 연결, 라이트/다크 테마, 반응형 grid와 shadow 헬퍼를 제공합니다.

### 테스트 계층

- `tests/integration`: 핵심 사용자 흐름, UX clarity, 재생 실패 복구, 회귀 흐름 검증
- `tests/screens`: 메인/상세 화면과 앱 진입 흐름 검증
- `tests/viewmodels`: 상태 전이와 타이머 제어 검증
- `tests/components`: 버튼, 카드, notice, feedback 컴포넌트 검증
- `tests/ui`: 토큰과 레이아웃 계산 검증
- `tests/data`: 로컬 저장소 계약 검증
- `tests/support`: 공통 테스트 하네스

생성 산출물:

- `.expo/`: 로컬 Expo 작업 디렉터리
- `coverage/`: 커버리지 리포트
- `node_modules/`: 설치 의존성

위 디렉터리는 기준 소스가 아니라 생성 결과이므로 문서 근거를 잡을 때 우선순위를 낮게 둡니다.

## 앱 상태 전이 메모

1. `index.ts`가 `registerRootComponent(App)`로 앱을 등록합니다.
2. `App.tsx`가 `useColorScheme()`과 `getTheme()`로 테마를 선택하고 `useAnimalExperience()` 결과에 따라 메인 또는 상세 화면을 분기합니다.
3. 기본 로더 `getAnimals()`는 동기 JSON 로더이므로 최초 진입에서는 바로 `ready` 상태가 될 수 있습니다.
4. 재로딩 또는 비동기 로더 주입 시 `loading -> ready/empty/error` 전이를 따르며, 메인 화면은 이 상태를 `FeedbackState`로 대체 렌더링합니다.
5. 사용자가 카드를 누르면 detail로 전환되고 notice는 `소리를 들어봐!` 상태로 바뀝니다.
6. 상세 화면 진입 `140ms` 뒤 자동 재생이 시작되고, 즉시 `soundText`, `900ms` 뒤 `voiceText`, `1800ms` 뒤 `다시 눌러봐!`로 notice가 전환됩니다.
7. 재생 실패 시 `소리를 못 들었어!` notice를 유지하고 CTA로 즉시 재시도할 수 있습니다.
8. 기본 `PlaybackController`는 no-op 구현이므로 현재 재생은 시뮬레이션입니다.

## 자동 검증

기본 품질 게이트:

```bash
npm run typecheck
npm test
```

보조 검증:

```bash
npm run test:coverage
npm run test-ux-clarity
```

2026년 3월 13일 최신 로컬 검증 결과:

- `npm run typecheck`: 통과
- `npm test`: 통과, 17개 스위트 87개 테스트 성공
- `npm run test:coverage`: 통과, 17개 스위트 87개 테스트 성공, `Statements/Branches/Functions/Lines 100%`

테스트 환경 참고:

- `jest.config.js`는 `jest-expo` preset과 `tests/**/*.test.ts(x)` 매칭을 사용합니다.
- 전역 커버리지 임계값은 `branches/functions/lines/statements` 모두 100%입니다.
- `jest.setup.ts`는 `expo-status-bar`, Native Animated Helper를 목 처리하고, 각 테스트 후 `cleanup`, `jest.clearAllMocks`, `jest.useRealTimers()`를 실행합니다.
- 외부 보관 리포트보다 로컬 `npm run typecheck`, `npm test`, `npm run test:coverage` 결과를 공식 최신 기준으로 사용합니다.

## 수동 QA 체크리스트

- 라이트/다크 모드 전환 시 `MainScreen`, `DetailScreen`, CTA, notice 색상 토큰이 함께 전환되는지 확인합니다.
- `320px` 폭에서 2열, `360px` 이상에서 3열, `431px+`에서 최대 콘텐츠 폭 clamp 규칙이 유지되는지 확인합니다.
- 메인 화면에서 loading, empty, error 상태가 `FeedbackState`로 화면을 대체하는지 확인합니다.
- 상세 화면 진입 후 `140ms`, `900ms`, `1800ms` 시점의 notice 전환이 의도대로 보이는지 확인합니다.
- 재생 실패 뒤 `소리를 못 들었어!` notice와 다시 누를 수 있는 `소리 듣기` CTA 상태가 유지되는지 확인합니다.
- `app.json`에 연결된 아이콘, 스플래시, Android adaptive icon, 웹 파비콘이 각 플랫폼에서 깨지지 않는지 확인합니다.

## 운영 문서 플로우

이 저장소의 운영 문서는 `_docs`에 단계별로 정리되어 있으며, 현재 실무 흐름은 아래 순서를 따릅니다.

1. 입력과 요청 원문: `_docs/OPERATOR_INPUTS.json`, [`_docs/SPEC.md`](./_docs/SPEC.md), [`_docs/PRODUCT_BRIEF.md`](./_docs/PRODUCT_BRIEF.md)
2. 사용자 흐름과 범위: [`_docs/USER_FLOWS.md`](./_docs/USER_FLOWS.md), [`_docs/MVP_SCOPE.md`](./_docs/MVP_SCOPE.md)
3. 계획과 단계 계약: [`_docs/ARCHITECTURE_PLAN.md`](./_docs/ARCHITECTURE_PLAN.md), [`_docs/PLAN.md`](./_docs/PLAN.md), [`_docs/PLAN_DEV.md`](./_docs/PLAN_DEV.md), [`_docs/STAGE_CONTRACTS.md`](./_docs/STAGE_CONTRACTS.md)
4. 구현과 테스트: `src/**`, `tests/**`
5. 리뷰와 개선: [`_docs/REVIEW.md`](./_docs/REVIEW.md), [`_docs/UX_REVIEW.md`](./_docs/UX_REVIEW.md), [`_docs/IMPROVEMENT_PLAN.md`](./_docs/IMPROVEMENT_PLAN.md)
6. Preview와 publish handoff: [`_docs/PREVIEW.md`](./_docs/PREVIEW.md), [`_docs/PUBLISH_CHECKLIST.md`](./_docs/PUBLISH_CHECKLIST.md), [`_docs/PUBLISH_HANDOFF.md`](./_docs/PUBLISH_HANDOFF.md)
7. 루트 기술 문서 동기화: `README.md`, `COPYRIGHT.md`, `DEVELOPMENT_GUIDE.md`, [`_docs/DOCUMENTATION_PLAN.md`](./_docs/DOCUMENTATION_PLAN.md)

보조 프롬프트, 커밋 메시지, 메모리 산출물은 문맥 파악용 참고 자료이며, 루트 문서의 직접 근거로는 실제 코드와 위 단계 핵심 문서를 우선 사용합니다.

## 문서 갱신 규칙

- 구조, 실행 명령, 테스트 수치, 자산 경로, Preview 상태가 바뀌면 루트 문서 4종을 함께 검토합니다.
- 문서에 숫자나 상태값을 적을 때는 실제 저장소와 실제 명령 결과를 먼저 확인합니다.
- 외부 보관 리포트는 최신 검증 결과로 오해하지 않도록 로컬 실행 결과와 분리해서 기록합니다.
- 문서만 수정하는 작업에서는 코드와 설정 파일을 바꾸지 않습니다.

## 문제 해결 체크리스트

### 개발 서버가 뜨지 않을 때

1. `npm install`로 의존성을 다시 맞춥니다.
2. `npm start -- --port 3100 --clear`로 Expo와 Metro 캐시를 비웁니다.
3. `app.json`, `index.ts`, `App.tsx` 연결 상태를 확인합니다.

### 테스트가 실패할 때

1. `npm test`를 다시 실행해 실패 스위트를 확인합니다.
2. `npm run test-ux-clarity`로 UX 회귀만 별도로 재현할 수 있는지 확인합니다.
3. `jest.setup.ts`의 목 설정과 타이머 초기화가 테스트 의도와 충돌하지 않는지 확인합니다.
4. 접근성 레이블, 버튼 라벨, notice 문구, 타이머 시점 변경 여부를 확인합니다.
5. 상태 전이를 바꿨다면 `tests/viewmodels`, `tests/screens`, `tests/components`, `tests/integration`을 같이 갱신합니다.

### 타입 체크가 실패할 때

1. `src/types/animal.ts`와 `src/data/animals.json` 구조가 일치하는지 확인합니다.
2. `tsconfig.json`의 `resolveJsonModule`, `moduleResolution: bundler`, `verbatimModuleSyntax` 전제가 현재 코드와 충돌하지 않는지 확인합니다.
3. 토큰 타입이나 theme 헬퍼를 바꿨다면 `src/theme/**`와 `tests/ui/**`를 함께 확인합니다.

### Preview가 계속 skipped일 때

1. 루트에 `Dockerfile`이 실제로 필요한지 먼저 확인합니다.
2. Preview 배포를 도입했다면 [`_docs/PREVIEW.md`](./_docs/PREVIEW.md), [`_docs/PUBLISH_CHECKLIST.md`](./_docs/PUBLISH_CHECKLIST.md), [`_docs/PUBLISH_HANDOFF.md`](./_docs/PUBLISH_HANDOFF.md), `README.md`를 같이 갱신합니다.
3. Docker 기반 Preview를 도입하지 않을 계획이면 현재 `skipped` 사유를 문서에 유지합니다.
