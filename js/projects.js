// ===== projects.js : GitHub API 프로젝트 + 언어 필터 =====
const GITHUB_USERNAME = 'jisookkim0809';
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`;
const FILTER_ALL = '전체';
const EXCLUDED_REPOS = ['python-quiz-study']; // 화면에서 숨길 저장소

// 다른 계정의 저장소를 추가로 보여주고 싶을 때 ('계정이름/저장소이름')
const EXTRA_REPOS = [
  'kimjisook-1052/fx-buddy-backend',
  'kimjisook-1052/fx-buddy-frontend',
  'kimjisook-1052/travel-planner',
  'kimjisook-1052/gecko-note',
];
const projectsContent = document.querySelector('#projects-content');
const projectFilter = document.querySelector('#project-filter');

// 1) 글자 안전 처리 (XSS 방지)
const escapeHtml = (text) =>
  String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

// 2) 카드 하나 만들기
const createProjectCard = (repo) => {
  const { name, description, language, stargazers_count, html_url } = repo;
  return `
    <article class="project-card">
      <h3 class="project-card__title">${escapeHtml(name)}</h3>
      <p class="project-card__desc">${escapeHtml(description || '설명이 없습니다.')}</p>
      <div class="project-card__meta">
        <span>${escapeHtml(language || '기타')}</span>
        <span>⭐ ${stargazers_count}</span>
      </div>
      <a class="project-card__link" href="${html_url}" target="_blank" rel="noopener noreferrer">GitHub에서 보기 →</a>
    </article>
  `;
};

// 3) 언어 목록 (중복 제거)
const getLanguages = (items) => [
  FILTER_ALL,
  ...new Set(items.map((repo) => repo.language || '기타')),
];

// 4) 필터 버튼 그리기 (상태 → 화면)
const renderFilter = () => {
  const { status, items, filter } = appState.projects;

  if (status !== 'success') {
    projectFilter.innerHTML = '';
    return;
  }

  projectFilter.innerHTML = getLanguages(items)
    .map(
      (lang) => `
      <button type="button" class="filter__btn ${lang === filter ? 'active' : ''}" data-filter="${escapeHtml(lang)}">
        ${escapeHtml(lang)}
      </button>`
    )
    .join('');
};

// 5) 프로젝트 영역 그리기 (상태 → 화면)
const renderProjects = () => {
   const { status, items, filter, errorMessage } = appState.projects;

  if (status === 'loading') {
    projectsContent.innerHTML = `
      <div class="state-message">
        <div class="spinner" aria-hidden="true"></div>
        <p>프로젝트를 불러오는 중입니다...</p>
      </div>`;

   } else if (status === 'error') {
    projectsContent.innerHTML = `
      <div class="state-message">
        <p>프로젝트를 불러오지 못했습니다.</p>
        <p>${escapeHtml(errorMessage)}</p>
        <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>
      </div>`;

  } else if (status === 'empty') {
    projectsContent.innerHTML = `
      <div class="state-message"><p>표시할 프로젝트가 없습니다.</p></div>`;
  } else {
    const visible =
      filter === FILTER_ALL
        ? items
        : items.filter((repo) => (repo.language || '기타') === filter);

    projectsContent.innerHTML = `<div class="projects__grid">${visible
      .map(createProjectCard)
      .join('')}</div>`;
  }

  renderFilter();
};

// 6) 데이터 가져오기
const loadProjects = async () => {
  appState.projects.status = 'loading';
  renderProjects();

  try {
    const response = await fetch(GITHUB_API_URL);

    if (!response.ok) {
      throw new Error(`요청 실패: ${response.status}`);
    }

    const repos = await response.json();
    const ownRepos = repos.filter(
      (repo) => !repo.fork && !EXCLUDED_REPOS.includes(repo.name)
    );

    appState.projects.items = ownRepos;
    appState.projects.filter = FILTER_ALL;
    appState.projects.status = ownRepos.length === 0 ? 'empty' : 'success';
    } catch (error) {
    console.error(error);
    appState.projects.errorMessage = error.message.startsWith('요청 실패')
      ? `${error.message} (403이면 GitHub 호출 한도 초과입니다)`
      : '네트워크 연결을 확인해 주세요.';
    appState.projects.status = 'error';
  }

  renderProjects();
};

// 7) 이벤트 연결
const handleProjectsClick = (event) => {
  if (event.target.closest('#retry-btn')) {
    loadProjects();
  }
};

const handleFilterClick = (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;

  appState.projects.filter = button.dataset.filter;
  renderProjects();
};

const initProjects = () => {
  projectsContent.addEventListener('click', handleProjectsClick);
  projectFilter.addEventListener('click', handleFilterClick);
  loadProjects();
};