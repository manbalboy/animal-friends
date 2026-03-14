# 저작권 및 라이선스 가이드

2026년 3월 13일 기준 이 저장소에는 별도의 `LICENSE` 파일이 없습니다. 따라서 저장소 자체 산출물은 별도 허가가 없는 한 기본적으로 `All rights reserved` 기준으로 취급합니다.

이 문서는 코드, 문서, 데이터, 앱 셸 자산, 생성 산출물의 권리 범위와 제3자 요소를 추가할 때의 점검 절차를 정리합니다.

## 정책 요약

- 앱 코드, 테스트, 문서, 디자인 토큰, 로컬 데이터는 저장소 고유 산출물로 관리합니다.
- `package.json`, `package-lock.json`에 기록된 외부 패키지는 각 패키지의 개별 라이선스를 따릅니다.
- `assets/`의 앱 셸 자산은 현재 저장소에 포함되어 있지만 외부 배포 전에는 출처와 사용 허용 범위를 다시 확인해야 합니다.
- 커스텀 폰트는 현재 번들링하지 않으며, `src/theme/tokens.ts`는 플랫폼 기본 fallback 폰트를 사용합니다.
- 실제 이미지, 오디오, 폰트, 마케팅 자산을 추가하면 이 문서와 관련 루트 문서를 함께 갱신해야 합니다.
- 저장소 공개 정책을 바꾸려면 `LICENSE` 파일 추가 여부와 함께 이 문서를 다시 정리해야 합니다.

## 현재 저장소의 권리 범위

| 구분 | 위치 | 현재 상태 | 비고 |
|---|---|---|---|
| 애플리케이션 코드 | `App.tsx`, `index.ts`, `src/**`, `scripts/run-jest.js` | 프로젝트 자체 저작물 | 화면, 상태, 로컬 데이터 로딩, 재생 시뮬레이션 포함 |
| 테스트와 설정 | `tests/**`, `jest.config.js`, `jest.setup.ts`, `tsconfig.json`, `app.json` | 프로젝트 자체 저작물 | 테스트 하네스, 타입 설정, 앱 메타데이터 포함 |
| 루트 문서와 운영 문서 | `README.md`, `DEVELOPMENT_GUIDE.md`, `COPYRIGHT.md`, `_docs/**` | 프로젝트 자체 저작물 | 계획, 설계, 리뷰, Preview, publish handoff, 보조 산출물 포함 |
| 디자인 토큰과 테마 | `_docs/DESIGN_TOKENS.json`, `src/theme/**` | 프로젝트 자체 저작물 | 색상, 타이포그래피, 반응형 규칙 포함 |
| 로컬 콘텐츠 데이터 | `src/data/animals.json` | 프로젝트 자체 저작물 | 동물 10종 메타데이터 |
| 앱 셸 자산 | `assets/icon.png`, `assets/splash-icon.png`, `assets/favicon.png`, `assets/android-icon-*.png` | 출처 재확인 필요 | `app.json`에 연결된 실행 자산 |
| 생성 리포트와 산출물 | `coverage/**`, `TEST_REPORT_TEST_AFTER_IMPLEMENT.md`, `TEST_REPORT_TEST_AFTER_FIX.md`, `.expo/**` | 내부 보관 또는 로컬 산출물 | 테스트, Preview, 로컬 실행 보조 목적 |

## 제3자 요소

### 오픈소스 의존성

현재 `package.json` 기준 주요 의존성은 아래와 같습니다.

| 패키지 | 버전 | 용도 |
|---|---|---|
| `expo` | `~55.0.6` | 앱 런타임과 개발 서버 |
| `expo-status-bar` | `~55.0.4` | 상태 바 렌더링 |
| `react` | `19.2.0` | UI 런타임 |
| `react-native` | `0.83.2` | 네이티브 앱 프레임워크 |
| `@testing-library/react-native` | `^13.3.3` | UI 테스트 |
| `jest` | `~29.7.0` | 테스트 러너 |
| `jest-expo` | `~55.0.9` | Expo용 Jest preset |
| `react-test-renderer` | `^19.2.0` | 테스트 렌더러 |
| `typescript` | `~5.9.2` | 정적 타입 검사 |

패키지 라이선스는 버전 문자열만으로 확정하지 말고, 설치된 패키지의 `package.json` `license` 필드와 `LICENSE*` 파일을 함께 확인해야 합니다.

### 이모지와 플랫폼 렌더링

- `src/data/animals.json`의 동물 표현은 텍스트 이모지로 저장됩니다.
- 실제 글리프 렌더링은 운영체제와 플랫폼 폰트에 의존합니다.
- 저장소는 별도 이모지 폰트나 커스텀 폰트 에셋을 번들링하지 않습니다.

### 현재 저장소에 없는 외부 미디어

- 실제 동물 사진, 삽화, 오디오 파일, 음성 파일은 포함되어 있지 않습니다.
- 커스텀 폰트 파일과 `assets/fonts` 디렉터리는 현재 없습니다.
- Preview용 Docker 이미지, 컨테이너 빌드 설정, 스토어 배포 자동화 설정은 없습니다.

### 앱 셸 자산 주의사항

- `app.json`은 `assets/icon.png`, `assets/splash-icon.png`, `assets/favicon.png`, Android adaptive icon 자산을 참조합니다.
- 이 파일들은 앱 실행에 쓰이지만 배포 전에는 원본 제작 경위와 사용 허용 범위를 다시 확인해야 합니다.
- 자산을 교체하거나 추가하면 이 문서와 `README.md`를 함께 갱신합니다.

## 외부 리포트와 생성 산출물 해석

- `TEST_REPORT_TEST_AFTER_IMPLEMENT.md`, `TEST_REPORT_TEST_AFTER_FIX.md`는 외부 AgentHub 러너 결과를 보관하는 문서입니다.
- 두 파일 모두 현재 보관본 기준으로 `no executable e2e/test command found` 로그를 남긴 skip 보관본입니다.
- 따라서 이 리포트는 최신 로컬 회귀 상태나 배포 적합성을 직접 증명하지 않습니다.
- `coverage/`와 `.expo/`도 생성 산출물이므로 재배포 권리나 공개 허가를 의미하지 않습니다.
- 최신 품질 상태는 로컬 `npm run typecheck`, `npm test`, `npm run test:coverage` 결과를 기준으로 판단합니다.

## 저작권 고지 템플릿

```text
Copyright (c) [연도] [권리자]
All rights reserved.
```

예시:

```text
Copyright (c) 2026 manbalboy
All rights reserved.
```

## 제3자 라이선스 확인 절차

1. `package.json`, `package-lock.json`에서 신규 의존성 추가, 제거, 버전 변경 여부를 확인합니다.
2. `node_modules/<패키지>/package.json`에서 `license` 필드를 확인합니다.
3. 같은 패키지의 `LICENSE`, `LICENSE.md`, 공식 저장소 문서를 확인해 재배포 조건과 상업적 사용 조건을 검토합니다.
4. 앱 셸 자산은 `app.json` 연결 경로와 `assets/**` 실제 파일 목록이 일치하는지 함께 확인합니다.
5. 필요하면 아래 명령으로 일회성 요약 점검을 수행합니다.

```bash
npx license-checker --summary
```

`license-checker`는 저장소 기본 의존성이 아니므로, 점검 후 영구 의존성으로 추가할 필요는 없습니다.

## 외부 자산 등록 절차

이미지, 오디오, 폰트, 마케팅 자산을 새로 추가할 때는 아래 정보를 실제 값으로 남깁니다.

| 자산명 | 경로 | 출처 URL | 저작자 | 라이선스 | 사용 조건 메모 |
|---|---|---|---|---|---|
| placeholder | `assets/...` | 확인 필요 | 확인 필요 | 확인 필요 | 병합 전에 실제 값으로 교체 |

권장 순서:

1. 자산의 원본 출처와 권리자를 확보합니다.
2. 저장 경로를 `assets/` 또는 별도 자산 디렉터리로 확정합니다.
3. `app.json` 또는 코드 참조 경로를 업데이트합니다.
4. 이 문서와 관련 루트 문서에 자산 출처, 사용 조건, 배포 범위를 기록합니다.

## 배포 전 점검 항목

- `package.json`에 런타임 또는 개발 의존성이 추가되었는지 확인합니다.
- `assets/`에 신규 자산이 들어왔는지 확인합니다.
- `app.json`에 연결된 아이콘, 스플래시, Android adaptive icon, 웹 파비콘의 원본 경위를 확인합니다.
- 실제 이미지, 오디오, 폰트가 번들링됐다면 출처와 허용 범위를 이 문서에 기록합니다.
- `TEST_REPORT_TEST_AFTER_IMPLEMENT.md`, `TEST_REPORT_TEST_AFTER_FIX.md`를 최신 로컬 테스트 결과로 오해하지 않도록 publish 체크리스트와 함께 검토합니다.
- 저장소 공개 정책을 바꾸려면 `LICENSE` 파일 추가 여부와 루트 문서를 같이 갱신합니다.

## 문서 갱신 트리거

다음 변경이 발생하면 이 문서를 함께 갱신합니다.

- `package.json` 또는 `package-lock.json` 변경
- `assets/` 신규 파일 추가 또는 교체
- `app.json` 자산 연결 경로 변경
- 실제 이미지, 오디오, 폰트, 마케팅 자산 도입
- Preview 또는 배포 번들링 방식 변경
- 저장소 공개 정책 또는 저작권 고지 변경
- `LICENSE` 파일 추가 또는 삭제
