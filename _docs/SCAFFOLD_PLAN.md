## 1. Repository State
- **현재 상태**: `existing` (기존 레포지토리)
- **설명**: 이미 `src/`, `tests/`, `assets/` 등 주요 컴포넌트, 뷰모델, 데이터 레이어 파일이 구조적으로 잘 갖춰져 있는 상태입니다. React Native (Expo) 기반의 Node 스택을 사용 중인 것으로 탐지되었습니다.

## 2. Bootstrap Mode
- **모드**: `extend`
- **설명**: 기존 구조를 대대적으로 재구성하지 않고 최대한 재사용합니다. 이미 존재하는 컴포넌트나 엔트리포인트를 훼손하지 않으면서, 이번 라운드의 핵심 MVP(10종 동물 데이터 로딩 및 재생)에 필요한 최소한의 디렉토리와 설정을 확장하고 안정화합니다.

## 3. Target Structure
기존 저장소에 주요 코드(`src/screens`, `src/components`, `src/data` 등)가 이미 존재하므로 이를 덮어쓰거나 재생성하지 않습니다. 앱 구동에 필요한 미디어 리소스 컨테이너만 명확히 정의합니다.

- **생성 대상**:
  - `assets/images/`: 10종 동물(개, 고양이, 소, 돼지, 닭, 사자, 코끼리, 양, 말, 원숭이)의 이미지 에셋을 보관할 디렉토리
  - `assets/sounds/`: 동물 울음소리 및 이름 음성 오디오 에셋을 보관할 디렉토리
- **유지 및 확인 대상**:
  - `src/data/animals.json`: 정의된 10종 동물 데이터 스키마 일치 여부
  - `src/theme/tokens.ts`: 버튼 최소 64px, 텍스트 최소 24px을 보장하는 디자인 토큰 유지

## 4. Required Setup Commands
MVP의 빠른 부트스트랩과 기존 코드 무결성 확인을 위한 최소 명령입니다.

```bash
# 의존성 패키지 설치
npm install

# MVP 에셋용 디렉토리 생성
mkdir -p assets/images assets/sounds

# 기존 앱 스켈레톤 정상 동작 및 테스트 통과 확인
npm test
```

## 5. App Skeleton Contracts
- **Entrypoint**: `App.tsx`가 최상위 진입점이며, 내부적으로 `src/screens/MainScreen.tsx`로 라우팅을 위임합니다.
- **Config**: `app.json`, `package.json`, `tsconfig.json`을 통해 플랫폼 설정과 타입스크립트 엄격성(컴파일 타임 에러 방지)을 보장합니다.
- **Test**: `jest.config.js`를 기반으로 `tests/` 하위의 로직(오디오 중단 무결성 등) 테스트 게이트를 반드시 통과해야 합니다.
- **Docs**: `README.md` 및 `DEVELOPMENT_GUIDE.md`를 통해 실행 방법과 아키텍처 규칙(Layer Structure, Component Boundaries)을 유지합니다.

## 6. Verification Checklist
- [ ] `npm install` 및 `npm test`가 오류 없이 성공적으로 실행되는가?
- [ ] `assets/images/` 및 `assets/sounds/` 폴더가 정상적으로 생성되었는가?
- [ ] `src/data/animals.json` 파일에 10종의 기초 동물 데이터가 형식에 맞게 존재하는가?
- [ ] UI 제약 조건(최소 64px 터치 영역, 24px 텍스트 크기, 스크롤 없음)이 기존 컴포넌트 코드에 반영될 준비가 되었는가?
- [ ] 부트스트랩 직후 핵심 애플리케이션 흐름에 크래시가 발생하지 않는가?

## 7. Risks And Deferrals
- **실제 미디어 에셋(이미지/사운드) 확보 지연**
  - **이유**: 고품질 실제 음원과 이미지를 구하는 데 시간이 소요되므로 초기 검증이 늦어질 수 있습니다.
  - **대처**: MVP 단계에서는 로직과 상태(State) 확인이 우선이므로 임시 플레이스홀더(더미 이미지/비프음)를 적용해 개발 및 테스트를 먼저 진행하고 추후 에셋만 교체합니다.
- **사용자 계정, 다국어 지원, 게임화 요소 등 확장 기능**
  - **이유**: 5~7세 대상의 직관적인 소리 재생이라는 '최우선 핵심 가치' 검증에 방해가 되며, MVP 범위를 초과합니다.
  - **대처**: 이번 라운드(extend)에서는 철저히 배제하고, 향후 MVP 피드백을 기반으로 한 다음 개선 루프(Improvement Loop)에서 도입 여부를 결정합니다.
- **복잡한 에러 복구 로직**
  - **이유**: 과도한 예외 처리 코드가 오히려 상태 관리를 꼬이게 할 수 있습니다.
  - **대처**: 이번에는 파일 누락이나 로딩 실패 시 기획된 '친근한 에러 UI 노출 및 재시도' 상태만 구현하며, 원인 불명의 오류가 3회 이상 재발 시 단순 우회(하드코딩 등) 전략으로 즉각 전환합니다.
