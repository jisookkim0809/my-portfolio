// 앱의 "상태"를 한 곳에 모아둡니다.
const appState = {
  menuOpen: false,       // 모바일 메뉴가 열려 있는가?
  isScrolled: false,     // 스크롤이 60px을 넘었는가?
  showScrollTop: false,  // 스크롤이 300px을 넘었는가?
  theme: 'light',        // 현재 테마: 'light' 또는 'dark'
  projects: {
    status: 'loading',   // 'loading' | 'success' | 'error' | 'empty'
    items: [],           // GitHub에서 받아온 저장소 목록
    filter: '전체',      // 선택된 언어 필터
  },
  form: {
    errors: { name: '', email: '', message: '' }, // 비어 있으면 "문제없음"
    isSuccess: false,    // 제출에 성공했는가?
  },
};