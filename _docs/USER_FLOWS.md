0. Context Anchor
- Job ID: 0e4b1ed4-a395-4d9f-80a6-e4761eedea35
- Issue Title: [초초장기] 동물소리 교육앱

1. Primary Flow
1. **앱 실행 및 로딩 (App Launch)**
   - **User Action**: 기기에서 앱 아이콘을 터치하여 실행한다.
   - **System Response**: 스플래시 화면 노출 후 `MainScreen`으로 진입하여 `localAnimalRepository`에서 10종의 동물 데이터를 불러온다. (로딩 중 `FeedbackState` 스피너 표시)
2. **동물 목록 탐색 (Browse Animals)**
   - **User Action**: `MainScreen`에서 10개의 동물 카드(`AnimalCard`) 목록을 시각적으로 확인한다.
   - **System Response**: 스크롤이 필요 없는 그리드 형태로 동물의 이미지와 이름 텍스트를 크고 직관적으로 배치하여 제공한다.
3. **동물 선택 (Select Animal)**
   - **User Action**: 관심 있는 동물의 카드(`AnimalCard`)를 터치한다.
   - **System Response**: `DetailScreen`으로 즉각 전환되며, 선택한 동물의 대형 이미지, 이름 텍스트, 크고 명확한 소리 듣기 버튼(🔊)을 화면 중앙에 표시한다.
4. **동물 소리 및 이름 듣기 (Play Sound)**
   - **User Action**: `DetailScreen`에서 동물의 큰 이미지나 소리 듣기 버튼(`ActionButtons`)을 터치한다.
   - **System Response**: 동물의 울음소리와 이름 음성을 연속으로 재생하며, 소리 재생 중임을 알리는 시각적 피드백(`SoundHalo` 효과)을 이미지 주변에 표시한다.
5. **메인 화면으로 복귀 (Return to Main)**
   - **User Action**: 화면의 크고 직관적인 뒤로 가기/닫기 버튼을 터치한다.
   - **System Response**: 현재 재생 중인 소리가 있다면 즉시 중단하고, 다시 동물 카드 목록이 있는 `MainScreen`으로 전환한다.

2. Secondary Flows
- **소리 재생 중 다른 상호작용 (Audio Playback Interruption)**
  - **User Action**: 소리가 재생 중일 때 뒤로 가기를 누르거나 다른 버튼을 시도한다.
  - **System Response**: 재생 중인 오디오를 즉시 중지하고 사용자 액션(화면 이동 등)을 최우선으로 즉각 처리하여 답답함을 방지한다.
- **오디오 재생 실패 (Audio Playback Error)**
  - **User Action**: 소리 듣기 버튼을 눌렀으나 파일 누락이나 기기 오류로 소리가 나지 않는다.
  - **System Response**: `StatusNotice`를 통해 "소리를 들려줄 수 없어요"와 같은 부드러운 시각적 아이콘(예: 땀 흘리는 동물 얼굴)을 잠깐 띄워 오류를 안내하고 원래 상태로 복구한다.
- **데이터 로딩 실패 (Data Load Error)**
  - **User Action**: 앱을 실행했으나 동물 데이터를 불러오지 못한다.
  - **System Response**: `FeedbackState` 컴포넌트를 사용하여 친근한 에러 화면을 띄우고, 아이들이나 부모가 다시 시도할 수 있도록 큰 재시도 버튼을 제공한다.

3. UX State Checklist
- **Loading 상태**: 앱 실행 시 데이터(`animals.json`)를 불러오는 동안, 아이들이 지루해하거나 앱이 멈춘 것으로 오해하지 않도록 통통 튀는 동물 발자국 모양의 애니메이션이나 귀여운 로딩 스피너(`FeedbackState`)를 표시한다.
- **Empty 상태**: 초기 구동 시 동물 데이터가 비어 있는 경우, 빈 화면 대신 "동물 친구들이 숨바꼭질 중이에요!"와 같은 메시지와 함께 다시 불러오기 버튼(`ActionButtons`)을 중앙에 배치하여 혼란을 방지한다.
- **Error 상태**: 오디오 재생이나 데이터 로드 실패 시, 빨간색의 위협적인 경고창이나 복잡한 텍스트 알림 대신 부드러운 색상과 슬픈 표정의 동물 일러스트(`StatusNotice`)를 사용하여 아이들이 놀라지 않게 안내하고 직관적인 복구(재시도) 액션을 유도한다.

4. Entry/Exit Points
- **Entry Points**: 
  - 기기의 바탕화면이나 앱 서랍에서 앱 아이콘을 터치하여 `MainScreen`으로 진입.
- **Exit Points**: 
  - 기기의 물리/소프트웨어 홈 버튼을 누르거나 스와이프하여 앱을 백그라운드로 전환. (이탈 시 재생 중인 모든 오디오 및 애니메이션은 즉시 일시 정지/중단됨)
