# 문서 최신화 계획

이 문서는 루트 기술 문서 3종과 `_docs/DOCUMENTATION_PLAN.md` 자체를 현재 저장소 상태와 맞춰 유지하기 위한 기준입니다. 문서만 수정하는 작업에서는 코드와 설정을 변경하지 않고, 실제 저장소 구조와 실제 검증 결과만 반영합니다.

## 현재 기준선

2026년 3월 13일 기준:

- 앱 형태: Expo 기반 단일 React Native 애플리케이션
- 앱 이름: `동물 친구들`
- 엔트리 포인트: `index.ts`, `App.tsx`
- 앱 설정: `portrait`, `userInterfaceStyle: automatic`, iOS tablet 지원, Android predictive back gesture 비활성화
- 데이터 원천: `src/data/animals.json`의 동물 10종
- 실행 스크립트: `npm start`, `npm run android`, `npm run ios`, `npm run web`
- 검증 스크립트: `npm run typecheck`, `npm test`, `npm run test:coverage`, `npm run test-ux-clarity`
- 권장 문서 포트: `3100`
- 최신 로컬 검증 결과: `npm run typecheck` 통과, `npm test` 17개 스위트 87개 테스트 통과, `npm run test:coverage` 17개 스위트 87개 테스트 및 전체 100% 커버리지 통과
- 외부 보관 리포트: `TEST_REPORT_TEST_AFTER_IMPLEMENT.md`, `TEST_REPORT_TEST_AFTER_FIX.md` 모두 `no executable e2e/test command found` 로그를 남긴 skip 보관본
- Preview 상태: 루트 `Dockerfile` 부재로 [`_docs/PREVIEW.md`](./PREVIEW.md) `skipped`
- 필수 환경 변수: 없음
- 라이선스 파일: 없음

## 문서별 책임

| 문서 | 핵심 독자 | 반드시 반영할 내용 | 우선 기준 소스 |
|---|---|---|---|
| `README.md` | 저장소 첫 진입자, 협업자 | 프로젝트 개요, 구조, 실행 방법, 최신 검증 결과, 앱 흐름, 운영 흐름, 현재 제약 | `package.json`, `app.json`, `App.tsx`, `index.ts`, `src/**`, `tests/**`, 기준 `_docs` 문서 |
| `COPYRIGHT.md` | 배포 담당자, 자산 검토자 | 권리 범위, 의존성 검토 절차, 앱 셸 자산 상태, 외부 자산 등록 방식, 배포 전 점검 | `package.json`, `package-lock.json`, `app.json`, `assets/**`, `TEST_REPORT_*.md`, `_docs/PREVIEW.md` |
| `DEVELOPMENT_GUIDE.md` | 개발자, 유지보수 담당자 | 설치, 실행, 품질 게이트, 수동 QA, 상태 전이 메모, 운영 문서 플로우, 문제 해결 | `package.json`, `scripts/run-jest.js`, `jest.config.js`, `jest.setup.ts`, `src/**`, `tests/**`, 기준 `_docs` 문서 |
| `_docs/DOCUMENTATION_PLAN.md` | 문서 유지보수 담당자 | 문서 책임 구분, 기준 소스, 갱신 트리거, 점검 순서, 현재 기준선 | 루트 문서 3종과 해당 근거 파일 전체 |

## 운영 단계와 문서 매핑

현재 `_docs` 운영 문서는 아래 순서로 읽는 것을 기준으로 합니다.

1. 입력과 요청 원문
   - `_docs/OPERATOR_INPUTS.json`
   - `_docs/SPEC.md`
   - `_docs/PRODUCT_BRIEF.md`
2. 사용자 흐름과 범위 정의
   - `_docs/USER_FLOWS.md`
   - `_docs/MVP_SCOPE.md`
3. 설계, 계획, 단계 계약
   - `_docs/ARCHITECTURE_PLAN.md`
   - `_docs/PLAN.md`
   - `_docs/PLAN_DEV.md`
   - `_docs/STAGE_CONTRACTS.md`
4. 구현과 검증
   - `src/**`
   - `tests/**`
   - `_docs/REVIEW.md`
   - `_docs/UX_REVIEW.md`
   - `_docs/IMPROVEMENT_PLAN.md`
5. Preview와 publish 준비
   - `_docs/PREVIEW.md`
   - `_docs/PUBLISH_CHECKLIST.md`
   - `_docs/PUBLISH_HANDOFF.md`
6. 루트 기술 문서 동기화
   - `README.md`
   - `COPYRIGHT.md`
   - `DEVELOPMENT_GUIDE.md`
   - `_docs/DOCUMENTATION_PLAN.md`

루트 기술 문서는 위 단계를 요약해 보여주는 역할이므로, `_docs`의 보조 프롬프트나 과거 보관 리포트보다 위 단계 핵심 문서와 실제 코드 상태를 우선 반영합니다.

## 사실 소스 우선순위

문서를 갱신할 때는 아래 순서로 사실 소스를 판단합니다.

1. 실제 코드와 설정
   - `package.json`, `app.json`, `App.tsx`, `index.ts`, `scripts/run-jest.js`, `src/**`, `tests/**`
2. 실제 명령 실행 결과
   - `npm run typecheck`
   - `npm test`
   - `npm run test:coverage`
   - 필요 시 `npm run test-ux-clarity`
3. 기준 운영 문서
   - `_docs/SPEC.md`
   - `_docs/PRODUCT_BRIEF.md`
   - `_docs/USER_FLOWS.md`
   - `_docs/MVP_SCOPE.md`
   - `_docs/ARCHITECTURE_PLAN.md`
   - `_docs/PLAN.md`
   - `_docs/PLAN_DEV.md`
   - `_docs/STAGE_CONTRACTS.md`
   - `_docs/REVIEW.md`
   - `_docs/UX_REVIEW.md`
   - `_docs/IMPROVEMENT_PLAN.md`
   - `_docs/PREVIEW.md`
   - `_docs/PUBLISH_CHECKLIST.md`
   - `_docs/PUBLISH_HANDOFF.md`
4. 보조 참고 자료
   - `_docs`의 프롬프트, 커밋 메시지, 메모리, 분석, shadow 산출물

보조 참고 자료는 문맥 파악에는 유용하지만, 루트 기술 문서의 직접 근거로 우선 사용하지 않습니다.

## 문서 갱신 시 우선 확인할 파일

- 실행 스크립트와 의존성: `package.json`, `package-lock.json`, `scripts/run-jest.js`
- 앱 메타데이터와 셸 자산: `app.json`, `assets/**`
- 앱 엔트리와 화면 분기: `index.ts`, `App.tsx`
- 데이터 구조와 상태 흐름: `src/types/animal.ts`, `src/data/animals.json`, `src/data/localAnimalRepository.ts`, `src/viewmodels/useAnimalExperience.ts`, `src/viewmodels/animalExperienceContent.ts`
- 화면과 테마 구조: `src/screens/**`, `src/components/**`, `src/theme/**`, `_docs/DESIGN_TOKENS.json`
- 테스트 설정과 범위: `jest.config.js`, `jest.setup.ts`, `tests/**`
- 운영 단계 산출물: `_docs/PLAN.md`, `_docs/PLAN_DEV.md`, `_docs/STAGE_CONTRACTS.md`, `_docs/REVIEW.md`, `_docs/UX_REVIEW.md`, `_docs/IMPROVEMENT_PLAN.md`
- Preview와 publish 문서: `_docs/PREVIEW.md`, `_docs/PUBLISH_CHECKLIST.md`, `_docs/PUBLISH_HANDOFF.md`
- 외부 보관 리포트: `TEST_REPORT_TEST_AFTER_IMPLEMENT.md`, `TEST_REPORT_TEST_AFTER_FIX.md`

## 문서별 갱신 트리거

### `README.md`

- 앱 이름, 지원 플랫폼, 앱 셸 자산 설정 변경
- 실행 명령, 포트 정책, 환경 변수 유무 변경
- `src/`, `tests/`, `_docs/` 구조 변경
- 동작 흐름, 타이머, 데이터 원천, 실제 미디어 연결 여부 변경
- 공식 품질 게이트, 보조 검증 명령, 최신 로컬 검증 수치 변경
- Preview 또는 publish 준비 상태 변경

### `COPYRIGHT.md`

- `package.json` 의존성 추가, 제거, 버전 변경
- `assets/` 신규 파일 추가 또는 교체
- `app.json` 자산 연결 경로 변경
- 실제 이미지, 오디오, 폰트, 마케팅 자산 도입
- Preview나 배포 번들링 방식 변경
- 저장소 공개 정책, 저작권 고지, `LICENSE` 파일 상태 변경

### `DEVELOPMENT_GUIDE.md`

- 로컬 실행 명령, 품질 게이트, 보조 검증 명령 변경
- Jest 설정, `scripts/run-jest.js`, 수동 QA 절차, 테스트 범위 변경
- 상태 전이 타이밍이나 사용자 복구 흐름 변경
- `_docs` 운영 루프, Preview, publish handoff 절차 변경
- 문서 전용 작업 방식과 검증 절차 변경

### `_docs/DOCUMENTATION_PLAN.md`

- 문서 책임 구분 변경
- 기준 소스 목록 변경
- 갱신 트리거나 점검 순서 변경
- 최신 로컬 검증 수치 변경
- Preview 상태나 배포 프로세스 기준 변경

## 문서 갱신 절차

1. 변경된 코드, 설정, 자산, `_docs` 파일을 확인합니다.
2. 해당 변경이 어떤 문서에 영향을 주는지 분류합니다.
3. 문서에 적을 실행 명령, 테스트 수치, 상태값은 실제 저장소에서 다시 확인합니다.
4. 숫자나 품질 결과를 갱신하면 `npm run typecheck`, `npm test`, `npm run test:coverage`를 재실행합니다.
5. 외부 러너 리포트를 인용할 때는 최신 로컬 결과와 분리해서 표기합니다.
6. Preview나 publish 상태를 언급한다면 `_docs/PREVIEW.md`, `_docs/PUBLISH_CHECKLIST.md`, `_docs/PUBLISH_HANDOFF.md`와 충돌이 없는지 확인합니다.
7. 루트 문서 3종과 `_docs/DOCUMENTATION_PLAN.md` 사이에 표현 충돌이 없는지 검토합니다.
8. 문서만 수정하는 작업이면 코드와 설정 파일 diff가 섞이지 않았는지 확인합니다.

## 변경 유형별 영향도

| 변경 유형 | 함께 갱신할 문서 |
|---|---|
| 스크립트, 의존성, 앱 메타데이터 변경 | `README.md`, `DEVELOPMENT_GUIDE.md`, 필요 시 `COPYRIGHT.md` |
| 테스트 범위, Jest 설정, 로컬 검증 수치 변경 | `README.md`, `DEVELOPMENT_GUIDE.md`, `_docs/DOCUMENTATION_PLAN.md` |
| 자산, 폰트, 오디오, 외부 미디어 추가 | `README.md`, `COPYRIGHT.md`, 필요 시 `DEVELOPMENT_GUIDE.md` |
| `_docs` 운영 단계 문서 추가 또는 플로우 변경 | `README.md`, `DEVELOPMENT_GUIDE.md`, `_docs/DOCUMENTATION_PLAN.md` |
| Preview 또는 배포 방식 변경 | `README.md`, `DEVELOPMENT_GUIDE.md`, `COPYRIGHT.md`, `_docs/DOCUMENTATION_PLAN.md` |
| 라이선스 정책 변경 | `COPYRIGHT.md`, `README.md`, `_docs/DOCUMENTATION_PLAN.md` |

## 점검 체크리스트

- 루트 문서 3종과 `_docs/DOCUMENTATION_PLAN.md`의 최신 로컬 검증 수치가 같은지 확인합니다.
- 외부 보관 리포트 설명이 네 문서에서 같은 의미로 쓰였는지 확인합니다.
- 실행 명령이 `package.json` 스크립트와 충돌하지 않는지 확인합니다.
- 앱 흐름 설명이 `App.tsx`, `src/viewmodels/useAnimalExperience.ts`, `src/viewmodels/animalExperienceContent.ts`, `src/screens/**`와 일치하는지 확인합니다.
- 자산과 권리 설명이 `app.json`, `assets/**`, `COPYRIGHT.md`와 일치하는지 확인합니다.
- Preview 설명이 `_docs/PREVIEW.md` 상태와 일치하는지 확인합니다.
- 문서만 수정하는 라운드라면 코드 파일 diff가 없는지 확인합니다.

## 드리프트 위험 포인트

- 테스트 수치가 가장 먼저 낡습니다. 과거 문서에 적힌 스위트 수나 테스트 수를 복사하지 말고 실제 명령 출력으로 갱신합니다.
- Preview 상태는 루트 `Dockerfile` 유무와 직접 연결되므로 배포 방식을 바꾸면 먼저 `_docs/PREVIEW.md`를 확인합니다.
- 권리 문서는 `assets/**`, `app.json`, `package.json`이 조금만 바뀌어도 빠르게 오래됩니다.
- 보관 리포트는 PASS여도 skip 결과일 수 있으므로 루트 문서의 품질 근거로 직접 사용하지 않습니다.

## 다음 정비 후보

- 실제 오디오 재생이 붙으면 오디오 파이프라인과 권리 검토 절차를 별도 문서로 분리할지 검토합니다.
- Docker 기반 Preview 또는 스토어 배포 자동화가 들어오면 릴리스 가이드를 `_docs/PUBLISH_CHECKLIST.md`와 분리할지 검토합니다.
- 외부 자산이 늘어나면 `COPYRIGHT.md`의 placeholder 표를 실제 자산 인벤토리로 전환합니다.
