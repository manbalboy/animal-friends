# 동물 친구들

`동물 친구들`은 Expo 기반 React Native 학습 앱입니다. 5~7세 아동이 동물 카드를 눌러 이름과 소리를 익히는 흐름에 맞춰 설계되어 있으며, 현재 구현은 로컬 JSON 데이터와 타이머 기반 재생 시뮬레이션으로 구성됩니다.

## 현재 기준선

2026년 3월 13일 기준 저장소 상태:

- 저장소 형태: Expo 단일 애플리케이션
- 앱 이름: `동물 친구들`
- 엔트리 포인트: `index.ts`, `App.tsx`
- 런타임: Expo `~55.0.6`, React `19.2.0`, React Native `0.83.2`
- 언어와 검사: TypeScript `~5.9.2`, `npm run typecheck`
- 데이터 원천: `src/data/animals.json`의 동물 10종
- 필수 환경 변수: 없음
- 앱 설정: `portrait`, `userInterfaceStyle: automatic`, iOS tablet 지원, Android predictive back gesture 비활성화
- 최신 로컬 검증 결과: `npm run typecheck` 통과, `npm test` 17개 스위트 87개 테스트 통과, `npm run test:coverage` 17개 스위트 87개 테스트 및 전체 100% 커버리지 통과
- 외부 보관 리포트: `TEST_REPORT_TEST_AFTER_IMPLEMENT.md`, `TEST_REPORT_TEST_AFTER_FIX.md`는 모두 `no executable e2e/test command found` 로그를 남긴 skip 보관본
- Preview 상태: 루트 `Dockerfile` 부재로 [`_docs/PREVIEW.md`](./_docs/PREVIEW.md) `skipped`
- 라이선스 파일: 루트 `LICENSE` 없음, 권리 정책은 [`COPYRIGHT.md`](./COPYRIGHT.md) 기준

## 빠른 시작

설치:

```bash
npm install
```

개발 서버 실행:

```bash
npm start -- --port 3100
npm run android -- --port 3100
npm run ios -- --port 3100
npm run web -- --port 3100
```

캐시 초기화:

```bash
npm start -- --port 3100 --clear
```

검증 명령:

```bash
npm run typecheck
npm test
npm run test:coverage
npm run test-ux-clarity
```

참고:

- 포트 `3100`은 문서와 운영 절차에서 권장하는 로컬 개발 포트이며, `package.json` 스크립트 자체는 포트를 강제하지 않습니다.
- `scripts/run-jest.js`는 외부 러너가 전달하는 `--run` 인자를 제거하고 Jest를 항상 `--runInBand`로 실행합니다.

## 프로젝트 구조

```text
.
├── App.tsx
├── index.ts
├── app.json
├── package.json
├── package-lock.json
├── scripts/
│   └── run-jest.js
├── assets/
├── src/
│   ├── components/
│   ├── data/
│   ├── screens/
│   ├── theme/
│   ├── types/
│   └── viewmodels/
├── tests/
│   ├── components/
│   ├── data/
│   ├── integration/
│   ├── screens/
│   ├── support/
│   ├── ui/
│   └── viewmodels/
├── _docs/
├── README.md
├── DEVELOPMENT_GUIDE.md
├── COPYRIGHT.md
├── TEST_REPORT_TEST_AFTER_FIX.md
└── TEST_REPORT_TEST_AFTER_IMPLEMENT.md
```

역할 요약:

- `src/data`: 로컬 JSON 데이터와 저장소 계약을 관리합니다.
- `src/viewmodels`: `useAnimalExperience`가 목록 상태, 상세 진입, 자동 재생, 오류 복구를 제어합니다.
- `src/screens`: `MainScreen`, `DetailScreen` 화면 구성을 담당합니다.
- `src/components`: 카드, 액션 버튼, 피드백, 레이아웃 조각을 제공합니다.
- `src/theme`: 디자인 토큰, 테마, 반응형 grid 계산을 담당합니다.
- `tests`: 화면, 통합 흐름, 뷰모델, 데이터, UI 회귀 테스트를 관리합니다.
- `_docs`: 계획, 리뷰, Preview, publish handoff 등 운영 문서를 보관합니다.

생성 산출물인 `.expo/`, `coverage/`, `node_modules/`는 위 구조 요약에서 제외했습니다.

## 앱 실행과 상태 흐름

1. `index.ts`가 `registerRootComponent(App)`로 Expo 엔트리를 등록합니다.
2. `App.tsx`가 `useColorScheme()`과 `getTheme()`로 현재 테마를 결정하고, `useAnimalExperience()` 결과에 따라 메인 또는 상세 화면을 렌더링합니다.
3. 기본 로더 `getAnimals()`는 `src/data/animals.json`을 동기적으로 읽기 때문에 최초 진입 시 바로 `ready` 상태가 될 수 있습니다. 커스텀 비동기 로더를 주입하거나 재로딩할 때는 `loading -> ready/empty/error` 전이를 따릅니다.
4. `MainScreen`은 `ready` 상태일 때 카드 목록을, 그 외 상태일 때 `FeedbackState`를 렌더링합니다.
5. 사용자가 카드를 누르면 상세 화면으로 전환되고 notice가 `소리를 들어봐!`로 바뀌며 재생 준비 상태가 시작됩니다.
6. 상세 화면 진입 `140ms` 뒤 자동 재생이 시작되고, 먼저 `soundText`, `900ms` 뒤 `voiceText`, `1800ms` 뒤 `다시 눌러봐!` notice가 표시됩니다.
7. 재생 실패 시 `소리를 못 들었어!` notice와 함께 사용자가 즉시 다시 시도할 수 있는 CTA 상태가 유지됩니다.
8. 현재 기본 `PlaybackController`는 no-op 구현이므로 실제 오디오 파일은 재생하지 않습니다.

## 테스트 구성

- 테스트 러너: Jest `~29.7.0`, `jest-expo`, `@testing-library/react-native`
- 설정 파일: `jest.config.js`, `jest.setup.ts`, `scripts/run-jest.js`
- 커버리지 기준: `branches/functions/lines/statements` 전역 100%
- 최신 검증 결과: `npm test` 17개 스위트 87개 테스트 통과, `npm run test:coverage` 전체 100% 커버리지 통과

테스트 디렉터리 역할:

- `tests/integration`: 핵심 사용자 흐름, UX clarity, 재생 실패 복구, 회귀 시나리오 검증
- `tests/screens`: 앱 진입, 메인/상세 화면 렌더링과 전환 검증
- `tests/viewmodels`: 상태 전이, 타이머, 오류 처리, 재생 제어 검증
- `tests/components`: 버튼, 카드, notice, feedback 컴포넌트 동작 검증
- `tests/ui`: 디자인 토큰과 레이아웃 계산 검증
- `tests/data`: 로컬 저장소 계약 검증
- `tests/support`: 공통 테스트 하네스

외부 보관 리포트보다 로컬 `npm run typecheck`, `npm test`, `npm run test:coverage` 결과를 최신 회귀 판단 기준으로 사용합니다.

## 운영 문서 플로우

현재 운영 문서는 아래 순서를 기준으로 읽습니다.

1. 입력과 목표 정의: `_docs/OPERATOR_INPUTS.json`, [`_docs/SPEC.md`](./_docs/SPEC.md), [`_docs/PRODUCT_BRIEF.md`](./_docs/PRODUCT_BRIEF.md)
2. 사용자 흐름과 범위 확정: [`_docs/USER_FLOWS.md`](./_docs/USER_FLOWS.md), [`_docs/MVP_SCOPE.md`](./_docs/MVP_SCOPE.md)
3. 설계와 개발 계획 수립: [`_docs/ARCHITECTURE_PLAN.md`](./_docs/ARCHITECTURE_PLAN.md), [`_docs/PLAN.md`](./_docs/PLAN.md), [`_docs/PLAN_DEV.md`](./_docs/PLAN_DEV.md), [`_docs/STAGE_CONTRACTS.md`](./_docs/STAGE_CONTRACTS.md)
4. 구현과 품질 검증: `src/**`, `tests/**`, [`_docs/REVIEW.md`](./_docs/REVIEW.md), [`_docs/UX_REVIEW.md`](./_docs/UX_REVIEW.md), [`_docs/IMPROVEMENT_PLAN.md`](./_docs/IMPROVEMENT_PLAN.md)
5. Preview와 publish 준비: [`_docs/PREVIEW.md`](./_docs/PREVIEW.md), [`_docs/PUBLISH_CHECKLIST.md`](./_docs/PUBLISH_CHECKLIST.md), [`_docs/PUBLISH_HANDOFF.md`](./_docs/PUBLISH_HANDOFF.md)
6. 루트 기술 문서 동기화: `README.md`, `DEVELOPMENT_GUIDE.md`, `COPYRIGHT.md`, [`_docs/DOCUMENTATION_PLAN.md`](./_docs/DOCUMENTATION_PLAN.md)

루트 문서를 갱신할 때는 `_docs`의 보조 프롬프트나 과거 보관 리포트보다 실제 코드, 실제 명령 실행 결과, 위 단계 핵심 문서를 우선 사실 소스로 사용합니다.

## 현재 제약

- 동물 표현은 이모지 기반이며 실제 이미지 파일을 사용하지 않습니다.
- 실제 오디오 모듈, 오디오 에셋, 외부 API 연동은 구현되어 있지 않습니다.
- 커스텀 폰트 파일은 없으며, `src/theme/tokens.ts`는 플랫폼 기본 fallback 폰트를 사용합니다.
- 루트 `Dockerfile`이 없어 Preview는 현재 `skipped` 상태입니다.
- 루트 `LICENSE` 파일이 없으므로 저장소 권리 정책은 [`COPYRIGHT.md`](./COPYRIGHT.md)를 기준으로 확인해야 합니다.

## 관련 문서

- [`DEVELOPMENT_GUIDE.md`](./DEVELOPMENT_GUIDE.md): 설치, 실행, 테스트, 수동 QA, 운영 절차
- [`COPYRIGHT.md`](./COPYRIGHT.md): 권리 범위, 의존성, 자산, 배포 전 확인 기준
- [`_docs/DOCUMENTATION_PLAN.md`](./_docs/DOCUMENTATION_PLAN.md): 루트 문서 유지보수 기준과 갱신 체크리스트
