# Webtoon Mobile Viewer

React Native + Expo + TypeScript 기반 모바일 만화 뷰어 예제입니다. 기존 한 페이지씩 넘기는 페이지 뷰어와 웹툰식 세로 연속 스크롤 뷰어를 분리해 확장하기 쉽게 구성했습니다.

## 포함 기능

- 페이지 / 웹툰 모드 전환
- 웹툰식 세로 연속 스크롤
- 빠른 탐색 슬라이더
- 페이지 번호 직접 입력 이동
- 책갈피 추가 / 삭제 / 이동
- 마지막 읽은 위치 저장
- 배경색 변경
- 좌→우 / 우→좌 읽기 방향 전환
- 폭 맞춤 / 전체 맞춤
- 자동 스크롤
- 화면 회전 고정
- 탭으로 상단/하단 메뉴 숨김 또는 표시

## 실행

```bash
npm install
npx expo install expo-status-bar expo-image expo-screen-orientation @react-native-async-storage/async-storage @react-native-community/slider @shopify/flash-list react-native-pager-view react-native-gesture-handler react-native-reanimated react-native-safe-area-context
npm run start
```

Windows에서 APK를 만들려면 `BUILD_APK.bat`을 더블클릭해도 됩니다. 중간에 Expo 로그인이 필요하면 무료 Expo 계정으로 로그인하세요. 빌드가 끝나면 터미널에 APK 다운로드 링크가 표시됩니다.

## 테스트

```bash
npm run test
npm run typecheck
```

## 실제 앱으로 확장할 다음 단계

1. 로컬 이미지 폴더 불러오기
2. ZIP / CBZ 압축 파일 열기
3. PDF 페이지 이미지 변환
4. 파일명 자연 정렬
5. 작품 목록 / 회차 목록
6. 썸네일 생성
7. 확대 상태 유지
8. 밝기 조절
9. 자동 스크롤 속도 세부 조절
10. 서버 API 연동
