const GITHUB_USERNAME = 'jisookkim0809';
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`;

// ----- 1) 요소 선택 -----
const projectsContent = document.querySelector('#projects-content');

// ----- 2) 보안: 받아온 글자에 HTML 기호가 있어도 안전하게 바꿔준다 -----
const escapeHtml = (text) =>
  String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// ----- 3) 저장소 1개 → 카드 HTML 문자열 (템플릿 리터럴 + 구조분해 할당) -----
const createProjectCard = (repo) => {
  const { name, description, html_url, language, stargazers_count } = repo;

  return `
    <article class="project-card">
      <h3 class="project-card__title">${escapeHtml(name)}</h3>
      <p class="project-card__desc">${escapeHtml(description || '설명이 없습니다.')}</p>
      <div class="project-card__meta">
        <span>${escapeHtml(language || '언어 정보 없음')}</span>
        <span>⭐ ${stargazers_count}</span>
      </div>
      <a class="project-card__link" href="${escapeHtml(html_url)}" target="_blank" rel="noopener noreferrer">GitHub에서 보기 →</a>
    </article>
  `;
};

// ----- 4) 화면 업데이트: 상태(status)에 따라 다른 화면을 그린다 -----
const renderProjects = () => {
  const { status, items } = appState.projects;

  if (status === 'loading') {
    projectsContent.innerHTML = `
      <div class="state-message">
        <div class="spinner" aria-hidden="true"></div>
        <p>로딩 중...</p>
      </div>
    `;
    return;
  }

  if (status === 'error') {
    projectsContent.innerHTML = `
      <div class="state-message state-message--error">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>
      </div>
    `;
    return;
  }

  if (status === 'empty') {
    projectsContent.innerHTML = `
      <div class="state-message">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>
    `;
    return;
  }

  // status === 'success': 배열을 map으로 카드로 바꾼 뒤 이어 붙인다
  projectsContent.innerHTML = `
    <div class="projects__grid">
      ${items.map(createProjectCard).join('')}
    </div>
  `;
};

// ----- 5) 데이터 불러오기 (fetch + async/await + try/catch) -----
const loadProjects = async () => {
  appState.projects.status = 'loading';
  renderProjects();

  try {
    const response = await fetch(GITHUB_API_URL);

    // fetch는 403/404여도 에러를 던지지 않으므로 직접 검사한다
    if (!response.ok) {
      throw new Error(`요청 실패: ${response.status}`);
    }

    const repos = await response.json();
    const ownRepos = repos.filter((repo) => !repo.fork); // 내가 직접 만든 저장소만

    appState.projects.items = ownRepos;
    appState.projects.status = ownRepos.length === 0 ? 'empty' : 'success';
  } catch (error) {
    console.error(error);
    appState.projects.status = 'error';
  }

  renderProjects();
};

// ----- 6) 이벤트 연결 -----
const handleProjectsClick = (event) => {
  // 카드를 다시 그릴 때마다 버튼이 새로 만들어지므로, 바깥 상자에서 클릭을 받는다
  if (event.target.closest('#retry-btn')) {
    loadProjects();
  }
};

const initProjects = () => {
  projectsContent.addEventListener('click', handleProjectsClick);
  loadProjects();
};