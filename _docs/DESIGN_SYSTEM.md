# DESIGN_SYSTEM

이 DESIGN_SYSTEM은 `SPEC.md`와 `PLAN.md`를 기준으로, 5~7세 어린이가 보호자의 설명 없이도 `터치 -> 반응 -> 반복` 흐름만으로 동물 이름과 소리를 학습할 수 있게 만드는 시각 규칙 문서다. 특히 `PLAN.md`의 `Design intent and style direction`을 고정 원칙으로 삼고, 향후 UI 구현과 리뷰가 같은 판단 기준을 보도록 하는 기획/개발 공통 기준선 역할을 한다.

## 1. 시스템 정의

- 기획 의도: 보호자 도움 없이도 바로 사용할 수 있는 안정적이고 직관적인 학습 화면
- 디자인 풍: UI 구조 변경 없이 밝고 아기자기한 미니멀 카드형 인터페이스 유지
- 시각 원칙: 핵심 텍스트 `24px` 이상, 실제 터치 영역 `64px` 이상, 화면당 주요 행동 1개
- 반응형 원칙: `360~430px` 모바일 세로 화면을 주력 구간으로 최적화하고, `320~359px`는 안전 fallback으로만 허용하며, `431px+`는 콘텐츠 폭을 `430px`에 고정

이 시스템은 장식보다 가독성과 즉각적인 반응을 우선한다. 아이가 "무엇을 눌러야 하지?"를 고민하지 않고 곧바로 행동할 수 있어야 하며, 새로운 기능이 생겨도 `목록 -> 상세`의 단순한 흐름을 해치지 않아야 한다. 따라서 모든 디자인 판단은 "더 화려한가"보다 "더 읽기 쉽고, 더 안정적으로 반복 사용할 수 있는가"를 기준으로 검토한다.

## 2. 정보 위계 (Information hierarchy)

### 2.1 기본 레이아웃 원칙

- 앱 흐름은 `MainScreen -> DetailScreen`의 1단계 깊이만 허용한다.
- 시각 우선순위는 항상 `이미지 > 이름 > 행동 > 상태 안내` 순서를 유지한다.
- 한 화면에는 `primary action`을 1개만 둔다.
- 로딩, 빈 상태, 오류는 별도 modal이나 popup이 아니라 현재 화면을 대체하는 `FeedbackState` 또는 `StatusNotice` 안에서 해결한다.
- 아이가 직접 읽는 텍스트 블록은 한 화면당 최대 2개를 권장한다.

### 2.2 MainScreen 규칙

`MainScreen`의 목표는 "무엇을 누르면 되는지 바로 알게 하는 것"이다.

| 영역 | 역할 | 최소 규칙 |
| --- | --- | --- |
| 브랜드 영역 | 앱 맥락 전달 | 로고와 짧은 이름만 사용, 설명 문단 금지 |
| 한 줄 가이드 | 첫 행동 유도 | `24px` 이상, 1문장, 최대 2줄 |
| 동물 카드 grid | 핵심 선택 영역 | 첫 시야에서 가장 크게 보여야 함 |
| 상태 notice | 보조 피드백 | 하단 또는 CTA 아래의 단일 block |

- 카드 안에는 `동물 이미지 + 이름`만 둔다.
- 카운트, 배지, 보조 CTA, 긴 설명은 넣지 않는다.
- 기본은 3열 grid이며 `320~359px`에서만 2열 fallback을 허용한다.
- 첫 화면은 텍스트보다 선택 가능한 카드가 더 먼저 눈에 들어와야 한다.

### 2.3 DetailScreen 규칙

`DetailScreen`의 목표는 동물 한 마리에 집중해 이름과 소리의 연결을 강화하는 것이다.

| 영역 | 역할 | 최소 규칙 |
| --- | --- | --- |
| `BackButton` | 안전한 복귀 | 좌상단 배치, 실제 hit area `64x64` 이상 |
| hero image | 학습 대상 집중 | 화면 중심의 가장 큰 시각 요소 |
| 동물 이름 | 시각-언어 연결 | 이미지 바로 아래, 중앙 정렬 |
| `PrimaryButton` | 소리 재생 | 화면 내 유일한 main CTA |
| 상태 안내 | 재생/오류 피드백 | CTA 하단 또는 하단 notice로 제한 |

- 목록 grid는 상세 화면에서 완전히 숨긴다.
- hero image와 CTA의 수직 흐름을 깨는 탭, 캐러셀, 복수 고정 버튼은 사용하지 않는다.
- 재생 중 상태는 새 모달보다 현재 화면 안의 피드백 레이어로 처리한다.
- 상세 화면에서는 사용자가 "듣기" 외의 결정을 많이 하지 않도록 정보량을 강하게 제한한다.

### 2.4 가독성 중심 규칙

- 어린이가 직접 읽는 텍스트는 기본적으로 `24px` 미만으로 내리지 않는다.
- 긴 설명보다 짧은 구어체를 사용한다.
- 상태 메시지는 불안감을 주는 표현보다 회복형 문장을 우선한다.
- 상태 메시지나 상태 badge에는 emoji를 함께 사용해 읽기 전에도 분위기와 상태를 빠르게 이해하게 한다.
- 공간이 부족하면 장식과 설명 길이를 먼저 줄이고, 터치 영역과 글자 크기는 줄이지 않는다.

## 3. 색상 체계 (Color system)

### 3.1 색상 방향

색상 구조는 `따뜻한 배경 + 밝은 카드 + 짙은 텍스트 + 선명한 상태색`을 기본으로 한다. 전체 인상은 친근해야 하지만, 행동 유도와 가독성에서는 충분한 대비를 유지해야 한다.

### 3.2 배경/텍스트/상태 token

| token 그룹 | 목적 | 사용 원칙 |
| --- | --- | --- |
| `color.surface.*` | 페이지, 카드, 상세 배경 | 넓은 면은 부드럽게, 학습 대상은 깨끗하게 |
| `color.text.*` | 본문, 보조, 비활성 텍스트 | 핵심 라벨은 항상 짙은 텍스트 사용 |
| `color.action.*` | primary/secondary action | 화면당 1개의 강한 CTA만 강조 |
| `color.border.*` | focus, selected, 구분선 | 상태 차이는 border와 함께 표현 |
| `color.status.*` | success, warning, error, info | 예외 상황도 위협적이지 않게 전달 |
| `color.interaction.*` | pressed, disabled, focus ring | 터치 직후 즉시 반응이 보여야 함 |

### 3.3 사용 원칙

- 기본 배경은 `color.surface.page`, 상세 몰입 화면은 `color.surface.detail`을 사용한다.
- 카드 배경은 `cardSky -> cardMint -> cardSun -> cardCoral` 순환을 권장한다.
- 본문과 카드 이름은 `color.text.primary`, 보조 안내는 `color.text.secondary`를 사용한다.
- disabled 상태에만 `color.text.disabled`를 사용하고, 핵심 CTA를 회색 계열로 기본 처리하지 않는다.
- 상태 표현은 색상만으로 끝내지 않고 emoji 또는 짧은 라벨을 함께 사용한다.
- 오류는 pure red 전체 배경 대신 coral/orange 기반 패널로 보여 위협감을 낮춘다.
- 큰 텍스트는 최소 `3:1`, 보조 텍스트는 가능하면 `4.5:1` 이상 대비를 목표로 한다.

## 4. 여백 체계 (Spacing scale)

spacing은 `4px` 기반 배수 체계를 사용한다. 유아용 화면이므로 일반 모바일 앱보다 숨 쉴 여백을 크게 둔다.

| token | px | 권장 사용처 |
| --- | --- | --- |
| `spacing.2xs` | 4 | 미세 보정, focus inset |
| `spacing.xs` | 8 | 아이콘과 짧은 라벨 간격 |
| `spacing.sm` | 12 | 카드 내부 최소 여백 |
| `spacing.md` | 16 | 기본 좌우 padding, 기본 field gap |
| `spacing.lg` | 20 | 큰 기기 좌우 padding |
| `spacing.xl` | 24 | section 간격, CTA 분리 |
| `spacing.2xl` | 32 | 큰 그룹 간격 |
| `spacing.3xl` | 40 | hero 주변 여백 |
| `spacing.4xl` | 48 | 상세 CTA 이전 breathing space |
| `spacing.5xl` | 64 | 안전 영역, 큰 하단 여백 |

- `ScreenFrame` 기본 좌우 padding은 `16px`, `390px` 이상에서는 `20px`로 확장한다.
- 카드 내부 padding은 `12px` 이상을 유지한다.
- CTA 주변에는 최소 `24px` 이상의 시각적 여유를 둔다.
- 공간이 부족하면 장식 요소와 설명 길이를 먼저 줄인다.

## 5. 타이포그래피 체계 (Typography scale)

### 5.1 서체 전략

- 권장 서체는 `SUIT`이다.
- fallback은 `System` sans-serif를 사용한다.
- 장난감처럼 과한 장식체보다 읽기 쉬운 sans-serif를 우선한다.

### 5.2 Typography token

| style token | size | line-height | weight | 사용처 |
| --- | --- | --- | --- | --- |
| `typography.styles.display` | 40 | 48 | 800 | 앱 타이틀, 큰 제목 |
| `typography.styles.hero` | 32 | 40 | 800 | 상세 동물 이름 |
| `typography.styles.title` | 28 | 36 | 800 | 화면 제목 |
| `typography.styles.button` | 26 | 32 | 700 | `PrimaryButton` |
| `typography.styles.cardLabel` | 24 | 30 | 800 | 동물 카드 이름 |
| `typography.styles.body` | 24 | 32 | 700 | 가이드, 상태 안내 |
| `typography.styles.helper` | 20 | 28 | 600 | 보조 설명, helper text |
| `typography.styles.meta` | 18 | 24 | 600 | 폼 힌트, 테이블 헤더 |

### 5.3 사용 원칙

- 아이가 직접 누르는 UI에는 `24px` 미만 텍스트를 기본값으로 쓰지 않는다.
- 버튼 라벨은 짧은 동사형 또는 명령형으로 쓴다.
- 자간 효과보다 충분한 line-height를 우선한다.
- 긴 영문 문장, 전부 대문자, 장식형 이모지 나열은 피한다.

## 6. 반응형 규칙 (Responsive rules)

이 시스템은 모바일 웹 우선 사고 방식으로 설계하며, React Native에서도 동일한 폭 기준을 적용한다.

| 구간 | 폭 기준 | 레이아웃 규칙 |
| --- | --- | --- |
| `compact` | `320~359px` | 2열 grid, `16px` padding |
| `standard` | `360~389px` | 3열 grid, `16px` padding |
| `wide` | `390~430px` | 3열 grid, `20px` padding, gap 확장 |
| `expanded` | `431px+` | 콘텐츠 폭 최대 `430px`로 clamp |

- `MainScreen`은 첫 시야에 header와 카드 grid 핵심 영역이 들어와야 한다.
- 작은 기기에서 충돌이 생기면 상단 장식, 설명 길이, 세로 여백을 먼저 줄인다.
- `DetailScreen`은 모든 폭에서 `hero image -> 이름 -> CTA` 흐름을 유지한다.
- `430px` 이상에서도 다단 레이아웃으로 확장하지 않고 중앙 정렬 single-column을 유지한다.
- table이 필요한 경우 `430px` 이하에서는 가로 스크롤 대신 stacked row-card로 전환한다.

## 7. component 가이드 (Component guidance)

| component | 최소 규칙 |
| --- | --- |
| `AnimalCard` | `이미지 + 이름 + 터치 반응`만 포함, 최소 `96x104`, 실제 hit area `64x64` 이상 |
| `PrimaryButton` | 높이 `72px`, 좌우 padding `24px` 이상, 상세 화면의 유일한 main CTA |
| `BackButton` | icon-only 가능, 실제 hit area `64x64` 이상, focus border 유지 |
| `FeedbackState` | empty/loading/error를 동일한 구조로 처리, emoji badge와 짧은 회복형 문구 사용 |
| `StatusNotice` | `color.status.*` 기반의 floating notice, layout shift 최소화 |
| `Form` | child flow에서는 기본적으로 사용하지 않음, 필요 시 단일 column과 `64px` 높이 input, 최대 3개 field만 허용 |
| `Table` | child flow 기본 UI 아님, 부모/교사용 화면에서만 제한적으로 사용하며 `430px` 이하에서는 stacked row-card로 전환 |

- `AnimalCard`는 selected 상태를 그림자보다 border로 먼저 드러낸다.
- `PrimaryButton`의 disabled 상태는 opacity만 낮추지 말고 helper text 또는 `disabledReason`을 함께 노출한다.
- `FeedbackState` 문구는 아이가 겁먹지 않도록 짧고 부드럽게 쓴다.
- `FeedbackState`와 `StatusNotice`의 상태 카피는 가능하면 emoji를 함께 사용해 선행 인지를 돕는다.
- `Table` row 높이는 `56px`, header 높이는 `52px` 이상을 유지한다.
- `Form`과 `Table`은 제품 핵심 학습 흐름이 아니라 보조 운영 맥락에서만 열리도록 제한한다.

## 8. Plan 정합성 (Plan alignment)

| PLAN 기준 | 정합 방식 |
| --- | --- |
| `test_hardening` 라운드에서 UI 변경 없이 품질 기준 유지 | 시각 규칙을 token과 component 규약으로 고정해 테스트와 구현이 같은 기준선을 공유하게 함 |
| 글을 모르는 5~7세도 직관적으로 사용 가능 | 이미지 우선 위계와 `24px+` 타이포그래피, 짧은 문장 규칙으로 반영 |
| 크고 명확한 이미지, 밝고 대비 높은 색상 | `surface`, `text`, `status`, `action` token으로 시각 규칙 고정 |
| CTA `64px` 이상, 큰 텍스트 유지 | `size.touchMin`, `size.buttonHeight`, `typography.styles.*`로 수치화 |
| 모바일 `360~430px` 세로 뷰 최적화 | breakpoint, grid, padding 규칙으로 직접 반영하고 `320~359px`는 fallback로만 허용 |
| 화면당 하나의 주요 액션만 허용 | `MainScreen` 선택, `DetailScreen` 듣기 CTA 한 개로 제한 |
| 부가 기능 패널과 복잡한 내비게이션 배제 | 단일 depth 구조와 보조 피드백 component 원칙으로 제어 |
| 새 상태는 현재 화면을 대체하는 fallback으로 단순하게 보여야 함 | `FeedbackState`, `StatusNotice`, full-screen replacement 원칙으로 반영 |
| 에러/로딩 메시지에 이모지 활용 | 상태 피드백에 emoji 동반 원칙과 badge 구조로 반영 |
| 안정적이고 회복 가능한 UX | `FeedbackState`, `StatusNotice`, recovery copy 규칙으로 반영 |

## 9. WOW Point

### `SoundHalo`

`SoundHalo`는 `DetailScreen`의 hero image 뒤에서 짧게 퍼지는 2중 원형 피드백 레이어다. 사용자가 `PrimaryButton`을 누르거나 자동 재생이 시작되면 `brand.sun`과 `brand.sky` 기반의 반투명 halo가 `200ms` 안에 반응한다. 레이아웃은 고정되고 hero image, 버튼, 텍스트 위치는 흔들리지 않는다. 구현 범위는 기존 상세 화면 내부의 피드백 레이어로 한정하며, 이번 시스템에서 허용하는 유일한 감성 강화 장치다.

- 유도하려는 사용자 감정: "내가 누르면 바로 살아난다"는 즐거움, 통제감, 안심감
- 성공 기준: 재생 요청 후 `200ms` 이내에 시각 반응이 시작된다.
- 성공 기준: 애니메이션 중 layout shift, 버튼 흔들림, 텍스트 이동이 발생하지 않는다.
- 성공 기준: 첫 사용 세션에서 보호자 개입 없이 같은 동물 또는 다른 동물 재생 행동을 스스로 반복한다.
