# TOKEN_HANDOFF

## 1. 적용 기준

- `_docs/DESIGN_TOKENS.json`을 단일 기준 원본으로 사용한다.
- 이번 라운드의 목적은 신규 UI 확장보다 기존 child-facing UX 원칙을 회귀 없이 유지하는 것이다.
- `src/theme/tokens.ts`는 JSON을 그대로 export하고, key rename 없이 타입 안전성만 보강한다.
- `src/theme/index.ts`는 semantic getter와 breakpoint 계산만 담당하고, component 내부에서 hex 값과 숫자 상수를 직접 선언하지 않는다.
- child-facing UI는 `touchMin 64`, `fontSize 24+`, `primary action 1개`, `360~430px 주력 최적화` 규칙을 최우선으로 적용한다.

## 2. 적용 대상 파일

| 파일 | 역할 | 적용 포인트 |
| --- | --- | --- |
| `_docs/DESIGN_TOKENS.json` | token 원본 | color, spacing, typography, size, breakpoint, component 기준값과 fallback/emoji 규칙 |
| `src/theme/tokens.ts` | token import 및 타입 노출 | JSON 구조를 안전하게 코드에 연결 |
| `src/theme/index.ts` | semantic theme 조합 | `getGridMetrics`, `getStatusPalette`, `getTypographyStyle`, `getFocusHaloStyle`를 token 중심으로 유지 |
| `src/components/layout/ScreenFrame.tsx` | 공통 화면 프레임 | page/detail 배경, safe area, 최대 폭 `430`, 기본 padding |
| `src/components/cards/AnimalCard.tsx` | 메인 카드 | 4색 card rotation, `cardLabel`, selected border, press feedback |
| `src/components/actions/PrimaryButton.tsx` | 상세 CTA | `buttonHeight`, `horizontalPadding`, disabled helper text |
| `src/components/actions/BackButton.tsx` | 복귀 액션 | 실제 hit area `64x64`, focus halo, secondary tone |
| `src/components/feedback/FeedbackState.tsx` | empty/loading/error | status palette, 짧은 문구, 회복 액션 |
| `src/components/feedback/StatusNotice.tsx` | floating feedback | `color.status.*`, `feedback.minHeight`, floating shadow |
| `src/components/feedback/SoundHalo.tsx` | WOW Point | `component.soundHalo`와 `motion.scale.wowPulse` 기반 반응 연출 |
| `src/viewmodels/animalExperienceContent.ts` | 상태 카피 원본 | 회복형 문장, 짧은 안내, tone별 notice 문구 유지 |
| `src/screens/MainScreen.tsx` | 목록 화면 | 2열/3열 grid, 최소 텍스트, 카드 중심 진입 |
| `src/screens/DetailScreen.tsx` | 상세 화면 | hero image, 이름, CTA 1개, `SoundHalo` 동기화 |
| `App.tsx` | 화면 분기 | `MainScreen`과 `DetailScreen` 간 1단계 흐름 유지 |
| `tests/ui/tokens.test.ts` | token 회귀 검증 | 최소 크기, semantic status mapping, 대비 기준 검증 |
| `tests/ui/layout.test.tsx` | 반응형 회귀 검증 | `320/360/390/430` 폭 규칙 검증 |
| `tests/components/ActionButtons.test.tsx` | 버튼 회귀 검증 | `touchMin`, button height, helper text, focus/pressed 반응 검증 |
| `tests/components/FeedbackState.test.tsx` | fallback 회귀 검증 | emoji badge, tone 매핑, 단일 복구 액션 규칙 검증 |
| `tests/components/SoundHalo.test.tsx` | WOW Point 검증 | `200ms` 응답, wow token 사용, reset 동작 검증 |
| `tests/components/StatusNotice.test.tsx` | 상태 notice 회귀 검증 | floating 상태 노출, semantic palette, 짧은 단문 규칙 검증 |
| `tests/screens/App.test.tsx` | 핵심 흐름 검증 | 목록 진입, 상세 전환, 재생, 복귀 흐름 검증 |

## 3. 적용 순서

1. `_docs/DESIGN_TOKENS.json`에서 기준 token을 먼저 확정한다.
2. `src/theme/tokens.ts`에서 JSON export와 타입이 그대로 유지되는지 확인한다.
3. `src/theme/index.ts`에서 breakpoint, status palette, typography helper가 token만 참조하도록 맞춘다.
4. `src/components/layout/ScreenFrame.tsx`에 background, padding, 최대 폭 규칙을 먼저 고정한다.
5. `AnimalCard`, `PrimaryButton`, `BackButton`에 size, spacing, typography token을 연결한다.
6. `FeedbackState`, `StatusNotice`, `SoundHalo`에 status, motion, wow token을 연결하고 `animalExperienceContent.ts`의 카피 톤이 문서 원칙과 맞는지 확인한다.
7. `MainScreen`, `DetailScreen`, `App.tsx`에서는 화면 조합만 담당하고 숫자 계산은 theme helper에 남긴다.
8. 마지막으로 `tests/ui/tokens.test.ts`, `tests/ui/layout.test.tsx`, `tests/components/ActionButtons.test.tsx`, `tests/components/FeedbackState.test.tsx`, `tests/components/StatusNotice.test.tsx`, `tests/components/SoundHalo.test.tsx`, `tests/screens/App.test.tsx`로 회귀를 검증한다.

## 4. 구현 메모

- 카드 배경 순서는 `cardSky -> cardMint -> cardSun -> cardCoral`를 권장한다.
- `MainScreen`은 `360~430px`에서 3열을 기본으로 유지하고 `320~359px`에서만 2열 fallback을 허용한다.
- `DetailScreen`은 modal이 아니라 full-screen branch여야 한다.
- `PrimaryButton` disabled 상태는 opacity만 낮추지 말고 helper text 또는 `disabledReason`을 함께 보여준다.
- `FeedbackState`와 `StatusNotice`는 tone별 color token을 공유하되, copy는 아이에게 부담을 주지 않는 회복형 문장과 emoji를 함께 유지한다.
- `StatusNotice`는 단문 텍스트만으로도 동작 가능하지만, `FeedbackState`는 반드시 emoji badge를 유지해 읽기 전 인지를 돕는다.
- 상태 문구는 가능하면 `14자` 안쪽의 짧은 구어체를 유지하고, 설명이 길어지면 상태 패널보다 helper text로 내린다.
- `status.error`는 pure red 경고창처럼 보이지 않도록 coral/orange 계열의 밝은 배경과 진한 readable text를 유지한다.
- 로딩, 빈 상태, 오류는 `component.layout.fallbackMode`에 맞춰 modal이 아니라 현재 화면 대체 방식으로 처리한다.
- `SoundHalo`는 새 CTA나 새 화면이 아니라 기존 상세 화면의 피드백 레이어 안에서만 구현한다.

## 5. 검증 체크리스트

- [ ] `src/components`, `src/screens` 안에 임의 hex 값과 임의 font size 하드코딩이 없다.
- [ ] `src/viewmodels/animalExperienceContent.ts`의 notice/feedback 문구가 회복형 톤과 짧은 구어체 원칙을 유지한다.
- [ ] `touchMin`, `buttonHeight`, `cardLabel`, `body`, `button`이 각각 `64`, `72`, `24+`, `24+`, `24+` 규칙을 유지한다.
- [ ] `getGridMetrics()` 기준으로 `360/390/430` 폭에서 주력 규칙이 유지되고 `320`은 fallback 규칙으로만 동작한다.
- [ ] `MainScreen` 카드 정보가 `이미지 + 이름` 범위를 넘지 않는다.
- [ ] `DetailScreen`에서 `PrimaryButton`은 한 번에 1개만 노출된다.
- [ ] empty/loading/error가 `FeedbackState` 또는 `StatusNotice`로만 처리되며 modal/popup을 추가하지 않는다.
- [ ] `StatusNotice`가 `success`, `warning`, `error`, `info` semantic palette와 정확히 매핑된다.
- [ ] 상태 피드백에 emoji badge 또는 emoji copy가 포함되어 읽기 전에도 톤이 전달된다.
- [ ] `BackButton`, `PrimaryButton`, 카드 터치 영역이 모두 실제 `64x64` 이상을 유지한다.
- [ ] `SoundHalo`가 `component.soundHalo`와 `motion.scale.wowPulse`를 사용하며 하드코딩 값에 의존하지 않는다.
- [ ] 재생 시작 후 `200ms` 이내에 `SoundHalo` 반응이 시작되고 layout shift가 없다.
- [ ] `430px` 이하에서 table 시나리오가 생기면 horizontal scroll table 대신 stacked row-card를 사용한다.
