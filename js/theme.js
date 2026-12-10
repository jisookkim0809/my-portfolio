const THEME_KEY = 'theme'; // localStorage에 저장할 이름표

// ----- 1) 요소 선택 -----
const themeToggleBtn = document.querySelector('#theme-toggle');
const themeIcon = themeToggleBtn.querySelector('span');

// ----- 2) 처음에 어떤 테마로 시작할지 결정 -----
const getInitialTheme = () => {
  const savedTheme = localStorage.getItem(THEME_KEY); // 저장된 값이 있으면 그걸 사용
  if (savedTheme) {
    return savedTheme;
  }
  // 저장된 값이 없으면 컴퓨터의 시스템 설정을 따른다 (보너스 과제)
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

// ----- 3) 화면 업데이트: 상태를 보고 화면을 맞춘다 -----
const renderTheme = () => {
  const isDark = appState.theme === 'dark';
  document.documentElement.setAttribute('data-theme', appState.theme);
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  themeToggleBtn.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

// ----- 4) 버튼을 클릭했을 때 할 일 -----
const handleThemeToggle = () => {
  appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, appState.theme); // 저장
  renderTheme();
};

// ----- 5) 시작 -----
const initTheme = () => {
  appState.theme = getInitialTheme();
  renderTheme();
  themeToggleBtn.addEventListener('click', handleThemeToggle);
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  if (localStorage.getItem(THEME_KEY)) return; // 직접 고른 값이 있으면 그대로 둠
  appState.theme = event.matches ? 'dark' : 'light';
  renderTheme();
  });
};
