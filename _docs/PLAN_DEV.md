# PLAN

## 1. Task breakdown with priority

이번 라운드는 `test_hardening` 전략과 `P1_only` 범위 제한에 따라 신규 기능 추가 없이 테스트 커버리지 보호 장치 마련 및 안정화에 집중합니다.

- **[P1] `jest.config.js` 커버리지 보호 장치 마련**
  - 설명: `jest.config.js`에 `coverageThreshold`를 추가하여 전역 100% 커버리지를 강제하는 보호 장치를 마련합니다. (Branches, Functions, Lines, Statements)
  - 선행조건: 없음
  - 산출물: `jest.config.js` 변경
  - 담당역할: Coder
- **[P1] 커버리지 보호 장치 검증**
  - 설명: `coverageThreshold` 추가 후 정상적으로 단위 테스트가 실행 및 통과되는지 확인합니다.
  - 선행조건: `jest.config.js` 설정 완료
  - 산출물: 커버리지 검증 및 테스트 리포트 확인
  - 담당역할: Coder
- **[P2] 디바이스 접근성 및 개선 계획 수립 (백로그)**
  - 설명: 실제 디바이스 환경에서의 접근성(VoiceOver, TalkBack) 지원 및 폰트 에셋 로딩 최적화를 위한 다음 단계 준비. (현재 단계에서는 문서 기록 유지)

## 2. MVP scope / out-of-scope

**MVP Scope (이번 라운드 범위)**
- `jest.config.js` 테스트 커버리지 임계값(coverageThreshold) 100% 적용.
- 전체 단위 및 통합 테스트의 100% 커버리지 만족 및 성공 여부 검증.

**Out-of-scope (이번 라운드 비범위)**
- 신규 UI 컴포넌트 추가 및 기존 비즈니스 로직 수정.
- 실제 디바이스 접근성(TalkBack/VoiceOver) 코드 구현 (현재는 테스트 안정화에만 집중).
- 애플리케이션의 새로운 도메인 확장.

## 3. Completion criteria

- `jest.config.js` 파일에 `coverageThreshold` 설정(`global: { branches: 100, functions: 100, lines: 100, statements: 100 }`)이 올바르게 반영되어야 한다.
- `npm run test:coverage` (또는 `node ./scripts/run-jest.js --coverage`) 명령어 실행 시 에러 없이 커버리지 조건을 충족하며 `PASS` 되어야 한다.
- 기존 설정된 앱의 핵심 기능 및 로직에 회귀(Regression) 오류가 없어야 한다.

## 4. Risks and test strategy

**Risks**
- 너무 엄격한 커버리지 제한(100%)으로 인해 차후 사소한 코드 수정 시에도 테스트 실패가 발생할 수 있음.
- `jest.config.js`의 문법적 오류로 인해 전체 테스트 파이프라인이 차단될 위험 존재.

**Test strategy**
- `jest.config.js` 수정 즉시 로컬에서 전체 테스트 스위트를 실행하여 회귀 여부와 커버리지 달성 여부를 검증한다.
- 현재 코드의 커버리지가 이미 100%이므로 즉각적인 코드 보강은 필요 없으나, 설정 오작동 시 이전 버전으로 신속하게 롤백(Rollback) 후 재검토한다.

## 5. Design intent and style direction

*현재 라운드는 테스트 안정화 단계이므로 기존 디자인 원칙을 엄격하게 유지합니다.*

- **기획 의도**: 5~7세 어린이들이 글씨를 모르거나 부모의 도움 없이도 쉽게 동물 이름과 소리를 학습할 수 있는 환경 제공.
- **디자인 풍**: 친근하고 단순한 카드형, 아기자기한 미니멀/모던 UI.
- **시각 원칙**: 밝고 대비가 높은 색상 활용, 터치 영역은 최소 64px, 텍스트는 24px 이상 유지하여 가독성과 조작성 극대화.
- **반응형 원칙**: 모바일 기기(360~430px 너비) 중심의 레이아웃 유지, 스크롤을 최대한 배제하고 화면을 단순하게 구성.
- **UI 복잡도 제어**: 에러, 빈 화면, 로딩 상태 시 기존 화면을 대체하는 단일 복구 액션을 제공하여 정보 계층을 단순하게 보호.
- **벤치마크 방향**: 유아용 학습 애플리케이션의 직관적이고 즉각적인 시청각 피드백 구조 차용.

## 6. Extensible architecture design

*이번 테스트 안정화는 아래의 아키텍처 원칙을 견고히 하기 위해 수행됩니다.*

- **모듈 경계**: 프론트엔드 계층(`components`, `screens`)과 비즈니스 로직(`viewmodels`), 데이터 제공 계층(`data`)의 명확한 분리를 유지하여 결합도를 낮춤.
- **인터페이스**: `types/animal.ts`와 같은 일관된 데이터 인터페이스를 준수하여 예측 가능성 확보.
- **확장 포인트**: 신규 동물이나 타겟 언어(영어 등) 확장이 필요할 시, UI 컴포넌트의 변경 없이 `localAnimalRepository`와 `animals.json` 데이터만을 조작하도록 설계 유지.
- **운영성**: 테스트 커버리지 100% 보호 장치를 통해, 향후 발생할 수 있는 실패나 회귀 오류를 조기에 차단하고 안전한 에스컬레이션 경로 제공.

## 7. MVP delivery phases

- **Phase 1 (Current)**: 커버리지 보호 장치 적용 (`test_hardening`) 및 기존 100% 커버리지 달성 확인 안정화.
- **Phase 2 (Next)**: TalkBack 및 VoiceOver 등 실제 디바이스 환경 기반의 접근성(Accessibility) 검증 및 고도화.
- **Phase 3 (Future)**: 신규 동물(10종 이상) 추가 및 영어 이름/음성 등 확장 기능 도입.

## Technology ruleset
- 플랫폼 분류: App (React Native 환경 기반으로 계획)
기반으로 계획 및 유지됨. API 확장은 제외됨.