# Codex Task

목표: 기존 한 페이지씩 넘기는 만화 뷰어를 삭제하지 않고, 웹툰식 세로 연속 스크롤 읽기 모드를 추가한다.

핵심 요구:

1. 기존 페이지 넘김 뷰어 유지
2. 새 `WebtoonScrollViewer` 컴포넌트 추가
3. 사용자가 상단 메뉴에서 페이지 / 웹툰 모드를 전환할 수 있게 한다
4. 웹툰 모드는 여러 페이지 이미지를 세로로 이어 붙여 자연스럽게 스크롤되게 한다
5. 이미지 사이 여백은 기본 0으로 한다
6. 긴 세로 이미지도 비율을 유지해 표시한다
7. 빠른 탐색 슬라이더, 페이지 번호 입력, 책갈피, 마지막 읽은 위치 저장, 배경색 변경, 자동 스크롤, 화면 회전 고정을 추가한다
8. 기존 뷰어 기능은 제거하지 않는다

구현 방식:

- React Native + Expo + TypeScript
- 페이지 넘김 모드: `react-native-pager-view`
- 웹툰 스크롤 모드: `@shopify/flash-list`
- 이미지 표시: `expo-image`
- 설정/책갈피/진행률 저장: `@react-native-async-storage/async-storage`
- 화면 회전 고정: `expo-screen-orientation`

검증:

- `npm run test`
- `npm run typecheck`
