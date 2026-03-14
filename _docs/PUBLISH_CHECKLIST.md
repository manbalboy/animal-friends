# PUBLISH CHECKLIST

## 적용 완료

- [x] `DESIGN_SYSTEM.md` 기준의 semantic token이 `src/theme`와 UI 계층에 연결되어 라이트/다크 모드 모두 동일한 구조로 동작함
- [x] `MainScreen`이 `320~359px` 2열 fallback, `360~430px` 3열 grid, `431px+` 430px clamp 규칙을 유지함
- [x] `MainScreen` steady state에서 가이드 문구만 남기고 중복 floating notice를 제거해 정보 위계를 단순화함
- [x] `DetailScreen`이 `BackButton -> hero image -> 동물 이름 -> PrimaryButton` 단일 CTA 흐름을 유지함
- [x] `AnimalCard`, `BackButton`, `PrimaryButton`이 최소 `64px` 터치 영역과 포커스 시각 피드백을 제공함
- [x] `FeedbackState`, `StatusNotice`, `SoundHalo`가 상태 토큰과 회복형 카피를 사용해 로딩/빈 상태/오류/재생 반응을 표현함
- [x] 상태 announcement가 `info/warning/error/success` 맥락을 포함하도록 정리되어 스크린리더에서 더 명확하게 읽힘
- [x] 시맨틱, 레이아웃, 회귀 검증이 `npm run typecheck`, `npm test`, `npm run test:coverage` 기준으로 통과함
- [x] 커버리지 리포트 기준 `16`개 스위트, `85`개 테스트, `Statements/Branches/Functions/Lines 100%`를 확인함

## 미완료

- [ ] `SUIT` 폰트를 실제 앱 자산으로 추가하고 런타임 로딩을 연결
- [ ] emoji placeholder를 실제 이미지 에셋으로 교체
- [ ] mock 재생 흐름을 실제 오디오 모듈 이벤트 기반으로 교체
- [ ] TalkBack, VoiceOver, 라이트/다크 모드 실기기 수동 QA 수행
- [ ] 무음 모드, 오디오 세션, 재생 실패 OS 예외 처리 보강
