# PUBLISH HANDOFF

## 이어받을 파일 목록

- `src/viewmodels/animalExperienceContent.ts`: 메인 steady state notice, 로딩/오류/재생 notice copy
- `src/components/feedback/statusAccessibility.ts`: 상태별 스크린리더 announcement prefix
- `tests/viewmodels/useAnimalExperience.test.ts`: notice 상태 전이 회귀 검증
- `tests/screens/MainScreen.test.tsx`: 메인 가이드/notice 분리와 responsive layout 검증
- `tests/screens/App.test.tsx`: 앱 레벨 메인-상세-복귀 흐름 검증
- `tests/integration/coreRegression.test.tsx`: 뒤로가기 이후 stale notice 회귀 검증
- `tests/integration/userFlow.test.tsx`: 비동기 로딩 후 상세 재생과 메인 복귀 흐름 검증
- `tests/components/StatusNotice.test.tsx`: success/info announcement 라벨 검증
- `_docs/PUBLISH_CHECKLIST.md`
- `_docs/PUBLISH_HANDOFF.md`

## 남은 작업

- `SUIT` 폰트 asset 추가 후 `src/theme/tokens.ts` 런타임 폰트 로딩 연결
- 실제 동물 이미지와 오디오 asset을 `src/data/animals.json` 및 재생 계층에 연결
- `useAnimalExperience`의 mock playback 흐름을 실제 오디오 이벤트 기반으로 교체
- TalkBack, VoiceOver, 시스템 라이트/다크 모드 실기기 QA 수행
- 무음 모드, 오디오 세션 충돌, 재생 실패 예외 처리 보강

## 테스트 방법

1. `npm run typecheck`
2. `npm test`
3. `npm run test:coverage`
4. `npm start`
5. 시스템 라이트/다크 모드를 전환해 메인 steady state에서 중복 notice 없이 가이드만 남는지 확인
6. 상세 화면에서 재생 준비, 성공, 오류 상태에 따라 `StatusNotice`와 CTA helper text가 바뀌는지 확인
7. `320px`, `360px`, `390px`, `431px+` 폭에서 grid 열 수, padding, clamp 동작을 확인
