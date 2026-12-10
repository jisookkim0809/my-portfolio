# Kim Jisook Portfolio

순수 HTML, CSS, JavaScript만으로 처음부터 만든 반응형 포트폴리오 웹사이트입니다.
외부 라이브러리 없이 "사용자 이벤트, 상태 변경, 화면 업데이트" 흐름을 직접 구현하는 데 집중했습니다.

## 바로가기

| 항목 | 주소 |
|---|---|
| 배포 사이트 | https://jisookkim0809.github.io/my-portfolio/ |
| GitHub 저장소 | https://github.com/jisookkim0809/my-portfolio |

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](images/screenshots/desktop.png) | ![모바일 화면](images/screenshots/mobile.png) | ![다크 모드 화면](images/screenshots/dark-mode.png) |

## 평가자 빠른 확인 가이드

배포 사이트를 열고 아래 순서대로 확인하면 주요 기능을 약 3분 안에 볼 수 있습니다.

| 순서 | 확인 방법 | 기대 결과 |
|---|---|---|
| 1 | 페이지 새로고침 | Hero의 소개 문장이 한 글자씩 나타남 |
| 2 | 아래로 스크롤 | 섹션이 부드럽게 나타남, 60px 이상에서 헤더 배경 변경, 300px 이상에서 맨 위로 가기 버튼 표시 |
| 3 | 상단 메뉴 클릭 | 해당 섹션으로 부드럽게 이동 |
| 4 | 다크 모드 버튼 클릭 후 새로고침 | 다크 모드로 전환되고 새로고침 후에도 유지 |
| 5 | Projects의 필터 버튼 클릭 | 선택한 언어의 저장소만 표시 |
| 6 | 창 너비를 768px 미만으로 줄임 | 햄버거 메뉴가 나타나고 클릭 시 열림/닫힘 |
| 7 | Contact에서 빈 상태로 제출 | 입력칸 아래에 에러 메시지 표시 |
| 8 | 올바른 값을 입력하고 제출 | "전송 중..." 표시 후 성공 문구가 나타나고 입력칸 초기화 |
| 9 | 개발자 도구에서 `api.github.com` 요청을 차단하고 새로고침 | Projects에 에러 메시지와 "다시 시도" 버튼 표시 |

## 미션 요구사항 체크리스트

### 필수 항목

| 요구사항 | 구현 | 구현 위치 |
|---|---|---|
| Hero, About, Skills, Projects, Contact, Footer 섹션 | 완료 | `index.html` |
| 시맨틱 태그 사용 | 완료 | `index.html` |
| CSS 변수와 `[data-theme="dark"]` | 완료 | `css/style.css` |
| Flexbox 네비게이션 | 완료 | `css/style.css` |
| Grid 카드 레이아웃 (`auto-fit`, `minmax`) | 완료 | `css/style.css` |
| 모바일 우선, 768px / 1024px 브레이크포인트 | 완료 | `css/style.css` |
| 햄버거 메뉴 (`classList.toggle('active')`) | 완료 | `js/nav.js` |
| 부드러운 스크롤 | 완료 | `css/style.css`, `js/nav.js` |
| 스크롤 탑 버튼 (300px 이상) | 완료 | `js/nav.js` |
| 스크롤 시 네비게이션 스타일 변경 (60px 이상) | 완료 | `js/nav.js` |
| 다크 모드와 `localStorage` 유지 | 완료 | `js/theme.js` |
| Intersection Observer 애니메이션 (threshold 0.2) | 완료 | `js/animation.js` |
| GitHub API 프로젝트 목록 (로딩, 성공, 에러와 재시도, 빈 상태) | 완료 | `js/projects.js` |
| 문의 폼 유효성 검사 | 완료 | `js/form.js` |
| 상태 기반 렌더링 흐름 3개 이상 | 완료 (6개) | 아래 표 참고 |
| GitHub Pages 배포 | 완료 | 위 배포 주소 |

### 보너스 항목

| 보너스 | 구현 | 설명 |
|---|---|---|
| 프로젝트 필터링 | 완료 | 언어별 버튼으로 카드 필터링 (`js/projects.js`) |
| 타이핑 효과 | 완료 | Hero 소개 문장 (`js/typing.js`) |
| Formspree 실제 전송 | 완료 | 검증을 통과하면 Formspree로 전송하고, 전송 중/성공/실패 상태를 표시 (`js/form.js`) |
| 시스템 다크 모드 감지 | 완료 | 저장된 설정이 없으면 `prefers-color-scheme`을 따름 (`js/theme.js`) |

### 코딩 규칙 준수

- `var` 없이 `const`와 `let`만 사용했습니다.
- `onclick` 같은 인라인 이벤트 없이 `addEventListener`만 사용했습니다.
- HTML에 `style` 속성(인라인 스타일)을 사용하지 않았습니다.
- 모든 스크립트에 `defer`를 사용했습니다.

## 구현 기준값

| 기능 | 기준값 | 코드 위치 |
|---|---|---|
| 스크롤 탑 버튼 표시 | 스크롤 300px 이상 | `js/nav.js` (`SCROLL_TOP_THRESHOLD`) |
| 네비게이션 스타일 변경 | 스크롤 60px 이상 | `js/nav.js` (`NAV_SCROLL_THRESHOLD`) |
| Intersection Observer | threshold 0.2 (요소가 20% 보이면 실행) | `js/animation.js` (`REVEAL_THRESHOLD`) |
| 반응형 브레이크포인트 | 768px(태블릿), 1024px(데스크톱) | `css/style.css` |
| 타이핑 속도 | 글자당 60ms | `js/typing.js` (`TYPING_SPEED`) |

## 상태 기반 렌더링 흐름

모든 화면 변화는 "이벤트, `appState` 변경, render 함수가 화면 갱신" 순서로 동작합니다. 상태는 `js/state.js`에 모아 두었습니다.

| 기능 | 이벤트 | 바뀌는 상태 | 화면 변화 |
|---|---|---|---|
| 다크 모드 | 토글 버튼 click | `theme` | `<html data-theme>` 변경, 전체 색상과 아이콘 변경 |
| 햄버거 메뉴 | 햄버거 버튼 click | `menuOpen` | 메뉴에 `active` 클래스 토글 |
| 스크롤 | scroll | `isScrolled`, `showScrollTop` | 헤더 배경 변경, 맨 위로 가기 버튼 표시/숨김 |
| 프로젝트 목록 | 페이지 로드, "다시 시도" click | `projects.status` | 로딩, 카드, 에러, 빈 상태 표시 |
| 언어 필터 | 필터 버튼 click | `projects.filter` | 카드 목록 필터링, 선택 버튼 강조 |
| 문의 폼 | input, submit | `form.errors`, `form.status` | 에러 메시지 표시/숨김, 전송 중/성공/실패 문구, 버튼 잠금 |

문의 폼의 `form.status`는 `idle`(대기), `sending`(전송 중), `success`(성공), `error`(실패) 중 하나이며, 값에 따라 안내 문구와 버튼 상태가 결정됩니다.

## 시맨틱 태그 선택 기준

`div`보다 "이 영역이 어떤 역할인가"를 기준으로 태그를 골랐습니다. 스크린 리더와 검색 엔진이 구조를 이해하기 쉽고, 코드도 읽기 편합니다.

| 태그 | 사용 위치 | 선택 이유 |
|---|---|---|
| `header` | 상단 바 | 로고, 메뉴, 버튼이 모인 페이지의 머리 영역 |
| `nav` | 주 메뉴 | 다른 섹션으로 이동하는 링크 모음 |
| `main` | 본문 전체 | 페이지의 핵심 내용이며 한 번만 사용 |
| `section` | Hero, About, Skills, Projects, Contact | 주제별로 나뉘는 구역 |
| `article` | 기술 카드, 프로젝트 카드 | 따로 떼어 놓아도 뜻이 통하는 독립 콘텐츠 |
| `footer` | 하단 | 저작권, 외부 링크 같은 마무리 정보 |

카드 배치용 묶음처럼 의미가 없는 레이아웃 요소에는 `div`를 사용했습니다.

## 레이아웃과 스타일 선택 이유

- Flexbox: 네비게이션처럼 한 방향(가로)으로 정렬하는 영역에 사용했습니다.
- Grid: 기술 카드와 프로젝트 카드처럼 행과 열이 필요한 영역에 사용했습니다. `auto-fit`과 `minmax`로 화면 너비에 따라 열 개수가 자동으로 바뀝니다.
- CSS 변수: 색상, 폰트, 간격을 `:root`에 모았고, 다크 모드는 `[data-theme="dark"]`에서 같은 이름의 변수만 덮어씁니다.
- 이벤트 위임: 나중에 만들어지는 "다시 시도" 버튼과 필터 버튼은 부모 요소(`#projects-content`, `#project-filter`)에서 클릭을 처리합니다.

## 사용 기술

- HTML5: 시맨틱 마크업, `label for`와 `id` 연결, 이미지 `alt`
- CSS3: CSS 변수, Flexbox, Grid, 미디어 쿼리, transition/animation
- JavaScript (ES6+): 화살표 함수, 구조분해 할당, 템플릿 리터럴, `map`/`filter`, `Set`, `async/await`와 `fetch`, 이벤트 위임, `localStorage`, `matchMedia`, `IntersectionObserver`
- 외부 API: GitHub REST API (프로젝트 목록), Formspree (문의 폼 전송)
- 배포: GitHub Pages
- 외부 라이브러리는 사용하지 않았습니다.

## 폴더 구조

```
my-portfolio/
├── index.html           # 전체 페이지 구조
├── css/
│   └── style.css        # 변수, 레이아웃, 반응형, 다크 모드, 애니메이션
├── js/
│   ├── state.js         # 앱 상태(appState)
│   ├── theme.js         # 다크 모드 (localStorage, 시스템 설정 감지)
│   ├── nav.js           # 햄버거 메뉴, 스크롤 탑, 헤더 스타일
│   ├── animation.js     # Intersection Observer 스크롤 애니메이션
│   ├── projects.js      # GitHub API, 상태별 UI, 언어 필터
│   ├── form.js          # 문의 폼 유효성 검사, Formspree 전송
│   ├── typing.js        # 타이핑 효과
│   └── main.js          # 모든 기능 초기화
└── images/
    ├── profile.png      # 프로필 이미지
    └── screenshots/     # README용 스크린샷
```

`index.html`의 `<head>`에서 스크립트를 `defer`로 불러오며, `main.js`는 다른 파일의 함수를 사용하므로 항상 마지막에 둡니다.

## 구현 시 고려한 점

- 프로젝트 영역은 로딩(스피너), 성공(카드), 에러(메시지와 다시 시도 버튼), 빈 상태를 각각 다른 화면으로 구현했습니다.
- `fetch`는 400이나 500 응답이어도 에러를 던지지 않으므로 `response.ok`를 직접 검사해 실패를 처리합니다. GitHub API와 Formspree 전송 모두 같은 방식입니다.
- 폼은 제출 시 전체를 검사하고, 이미 에러가 표시된 칸은 입력할 때 다시 검사합니다. 검증에 실패하면 첫 번째 잘못된 칸으로 포커스를 이동합니다.
- 전송 중에는 버튼을 잠가 중복 전송을 막고, 전송에 실패하면 입력한 내용을 지우지 않습니다.
- API에서 받은 문자열은 `escapeHtml`로 변환한 뒤 화면에 넣습니다.
- `EXCLUDED_REPOS` 목록에 이름을 넣으면 해당 저장소를 카드에서 제외할 수 있습니다. 포크한 저장소는 자동으로 제외됩니다.
- `prefers-reduced-motion` 설정을 켠 사용자에게는 타이핑 효과를 건너뜁니다. 버튼에는 `aria-label`을 지정했습니다.

## 배운 점

- 스크립트를 `defer`로 불러와도 파일 순서가 중요하며, `main.js`는 마지막에 와야 합니다.
- 같은 `const` 이름을 가진 스크립트를 중복해서 불러오면 "already declared" 에러가 발생합니다.
- HTML 블록이 중복되면 같은 `id`가 2개가 되어 이벤트가 연결되지 않으므로, 배포 후 실제 사이트에서 다시 확인하는 것이 중요합니다.
- GitHub Pages는 파일 이름의 대소문자를 구분하고, Git은 빈 폴더를 저장하지 않습니다.
- 배포 직후에는 브라우저 캐시와 배포 지연 때문에 예전 파일이 보일 수 있어, 강력 새로고침으로 확인해야 합니다.
- 기능마다 브랜치(`feature/...`)를 만들고 `main`에 합치는 Git 흐름을 연습했습니다.

## 로컬에서 실행하기

1. 저장소를 내려받습니다: `git clone https://github.com/jisookkim0809/my-portfolio.git`
2. VS Code에서 폴더를 열고 Live Server 확장으로 `index.html`을 실행합니다.
3. 최신 Chrome 기준으로 확인했습니다.

## 참고 사항

- GitHub API는 인증 없이 시간당 60회까지만 호출할 수 있습니다. 제한에 걸리면(403) 에러 화면과 "다시 시도" 버튼이 표시되며, 잠시 후 다시 시도하면 됩니다.
- 문의 폼은 Formspree를 통해 작성자의 이메일로 전달됩니다. 무료 요금제에는 월 전송 건수 제한이 있습니다.