// 앱의 "상태"를 한 곳에 모아둡니다.
const appState = {
  menuOpen: false,       // 모바일 메뉴가 열려 있는가?
  isScrolled: false,     // 스크롤이 60px을 넘었는가? (헤더 배경 변경용)
  showScrollTop: false,  // 스크롤이 300px을 넘었는가? (↑ 버튼 표시용)
  theme: 'light',        // 현재 테마: 'light' 또는 'dark'
};