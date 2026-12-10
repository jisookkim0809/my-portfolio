const appState = {
  menuOpen: false,
  isScrolled: false,
  showScrollTop: false,
  theme: 'light',
  projects: { status: 'loading', items: [], filter: '전체', errorMessage: '' },  form: { errors: { name: '', email: '', message: '' }, status: 'idle' }, // idle | sending | success | error
};