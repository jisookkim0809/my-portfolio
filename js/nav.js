// 기준값 (README에도 적습니다)
const NAV_SCROLL_THRESHOLD = 60;   // 헤더 배경 변경: 스크롤 60px 이상
const SCROLL_TOP_THRESHOLD = 300;  // ↑ 버튼 표시: 스크롤 300px 이상

// ----- 1) 요소 선택 -----
const navHeader = document.querySelector('#header');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav__link'); // 여러 개 → querySelectorAll
const hamburgerBtn = document.querySelector('#hamburger');
const scrollTopBtn = document.querySelector('#scroll-top');

// ----- 2) 화면 업데이트: 상태를 보고 클래스를 맞춘다 -----
const renderMenu = () => {
  navMenu.classList.toggle('active', appState.menuOpen);
  hamburgerBtn.classList.toggle('active', appState.menuOpen);
  hamburgerBtn.setAttribute('aria-expanded', String(appState.menuOpen));
};

const renderScrollState = () => {
  navHeader.classList.toggle('scrolled', appState.isScrolled);
  scrollTopBtn.classList.toggle('show', appState.showScrollTop);
};

// ----- 3) 이벤트가 일어났을 때 할 일 -----
const handleHamburgerClick = () => {
  appState.menuOpen = !appState.menuOpen;
  renderMenu();
};

const handleKeydown = (event) => {
  if (event.key === 'Escape' && appState.menuOpen) {
    appState.menuOpen = false;
    renderMenu();
    hamburgerBtn.focus(); // 포커스를 버튼으로 돌려줌
  }
};

const handleNavLinkClick = () => {
  appState.menuOpen = false; // 메뉴 항목을 누르면 메뉴를 닫는다
  renderMenu();
};

const handleScroll = () => {
  const { scrollY } = window; // 구조분해 할당: window.scrollY를 scrollY로 꺼냄
  appState.isScrolled = scrollY > NAV_SCROLL_THRESHOLD;
  appState.showScrollTop = scrollY > SCROLL_TOP_THRESHOLD;
  renderScrollState();
};

const handleScrollTopClick = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// ----- 4) 이벤트 연결 -----
const initNav = () => {
  hamburgerBtn.addEventListener('click', handleHamburgerClick);
  scrollTopBtn.addEventListener('click', handleScrollTopClick);
  navLinks.forEach((link) => link.addEventListener('click', handleNavLinkClick));
  window.addEventListener('scroll', handleScroll);
  document.addEventListener('keydown', handleKeydown);
  
  handleScroll(); // 새로고침했을 때 이미 스크롤된 위치일 수 있으므로 한 번 실행
};