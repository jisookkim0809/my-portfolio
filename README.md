# Kim Jisook Portfolio

> 순수 **HTML / CSS / JavaScript**만으로 처음부터 만든 반응형 포트폴리오 웹사이트입니다.
> 라이브러리 없이, "사용자 이벤트 → 상태(state) 변경 → 화면(DOM) 업데이트" 흐름을 직접 구현하는 데 집중했습니다.

## 🔗 바로가기
| 항목 | 주소 |
|---|---|
| 배포 사이트 | https://jisookkim0809.github.io/my-portfolio/ |
| GitHub 저장소 | https://github.com/jisookkim0809/my-portfolio |

## 📸 스크린샷
| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](images/screenshots/desktop.png) | ![모바일 화면](images/screenshots/mobile.png) | ![다크 모드 화면](images/screenshots/dark-mode.png) |

---

## ✅ 평가자 빠른 확인 가이드
배포 사이트를 열고 아래 순서대로 눌러 보시면 주요 기능을 3분 안에 확인할 수 있습니다.

| 순서 | 해보기 | 기대하는 결과 |
|---|---|---|
| 1 | 페이지를 새로고침 | Hero의 소개 문장이 타자기처럼 한 글자씩 나타남 |
| 2 | 아래로 천천히 스크롤 | 각 섹션이 부드럽게 나타남, 60px 이상에서 헤더 배경이 바뀜, 300px 이상에서 오른쪽 아래에 ↑ 버튼 표시 |
| 3 | 상단 메뉴(About, Skills 등) 클릭 | 해당 섹션으로 부드럽게 이동 |
| 4 | 🌙 버튼 클릭 후 새로고침 | 다크 모드로 바뀌고, 새로고침해도 유지됨 |
| 5 | Projects 영역의 필터 버튼(전체/HTML/Python/CSS) 클릭 | 선택한 언어의 저장소만 표시됨 |
| 6 | 브라우저 창을 좁히거나 `F12` → 📱(기기 모드) | 768px 아래에서 햄버거(☰) 메뉴가 나타나고, 클릭하면 열림/닫힘 |
| 7 | Contact에서 아무것도 입력하지 않고 "보내기" | 입력칸 아래에 빨간 에러 메시지가 표시됨 |
| 8 | 올바른 값을 입력하고 "보내기" | 성공 메시지가 표시되고 입력칸이 초기화됨 |
| 9 | 인터넷을 끄고 새로고침(또는 DevTools에서 Offline) | Projects에 에러 메시지와 "다시 시도" 버튼 표시 |

---

## 📋 미션 요구사항 체크리스트
### 필수 항목
| 요구사항 | 구현 여부 | 구현 위치 |
|---|---|---|
| 섹션 구성: Hero, About, Skills, Projects, Contact, Footer | ✅ | `index.html` |
| 시맨틱 태그(`header`, `nav`, `main`, `section`, `article`, `footer`) | ✅ | `index.html` |
| CSS 변수 + `[data-theme="dark"]` 다크 모드 | ✅ | `css/style.css` |
| Flexbox 네비게이션 | ✅ | `css/style.css` |
| Grid 카드 레이아웃 (`auto-fit` / `minmax`) | ✅ | `css/style.css` |
| 모바일 우선 + 768px / 1024px 브레이크포인트 | ✅ | `css/style.css` |
| 햄버거 메뉴 (`classList.toggle('active')`) | ✅ | `js/nav.js` |
| 부드러운 스크롤 | ✅ | `css/style.css`, `js/nav.js` |
| 스크롤 탑 버튼 (300px 이상) | ✅ | `js/nav.js` |
| 스크롤 시 네비게이션 스타일 변경 (60px 이상) | ✅ | `js/nav.js` |
| 다크 모드 + `localStorage` 유지 | ✅ | `js/theme.js` |
| Intersection Observer 스크롤 애니메이션 (threshold 0.2) | ✅ | `js/animation.js` |
| GitHub API 프로젝트 목록 (로딩/성공/에러+재시도/빈 상태) | ✅ | `js/projects.js` |
| 문의 폼 유효성 검사 | ✅ | `js/form.js` |
| "상태 → 렌더링" 흐름 3개 이상 | ✅ (5개) | 아래 표 참고 |
| GitHub Pages 배포 | ✅ | 위 배포 주소 |

### 보너스 항목
| 보너스 | 구현 여부 | 설명 |
|---|---|---|
| 프로젝트 필터링 | ✅ | 언어별 버튼으로 카드 필터링 (`js/projects.js`) |
| 타이핑 효과 | ✅ | Hero 소개 문장 (`js/typing.js`) |
| 시스템 다크 모드 감지 | ✅ | 저장된 설정이 없을 때 `prefers-color-scheme`을 따름 (`js/theme.js`) |
| Formspree / EmailJS 실제 전송 | ⬜ 미구현 | 현재는 화면에서 검증과 성공 메시지만 보여 줌 (실제로 메일이 전송되지는 않음) |

### 코딩 규칙 준수
- `var` 없이 `const` / `let`만 사용했습니다.
- `onclick` 같은 인라인 이벤트 없이 `addEventListener`만 사용했습니다.
- HTML에 `style="..."` 인라인 스타일을 쓰지 않았습니다.
- 모든 스크립트에 `defer`를 사용했습니다.

---

## 🔢 구현 기준값 (숫자로 정한 값)
| 기능 | 기준값 | 코드 위치 |
|---|---|---|
| 스크롤 탑 버튼 표시 | 스크롤 **300px** 이상 | `js/nav.js` (`SCROLL_TOP_THRESHOLD`) |
| 네비게이션 스타일 변경 | 스크롤 **60px** 이상 | `js/nav.js` (`NAV_SCROLL_THRESHOLD`) |
| Intersection Observer | threshold **0.2** (요소가 20% 보이면 실행) | `js/animation.js` (`REVEAL_THRESHOLD`) |
| 반응형 브레이크포인트 | **768px**(태블릿), **1024px**(데스크톱) | `css/style.css` |
| 타이핑 속도 | 글자당 **60ms** | `js/typing.js` (`TYPING_SPEED`) |

---

## 🔄 상태 → 렌더링 흐름
모든 화면 변화는 **"이벤트 → `appState` 변경 → render 함수가 화면 갱신"** 순서로 동작합니다. (`js/state.js`에 상태를 모았습니다.)

| 기능 | 이벤트 | 바뀌는 상태 | 화면 변화 |
|---|---|---|---|
| 다크 모드 | 🌙 버튼 click | `theme` | `<html data-theme>` 변경 → 전체 색상 변경, 아이콘 교체 |
| 햄버거 메뉴 | ☰ 버튼 click | `menuOpen` | 메뉴에 `active` 클래스 토글, 아이콘이 X로 변함 |
| 스크롤 | scroll | `isScrolled`, `showScrollTop` | 헤더 배경 변경, ↑ 버튼 표시/숨김 |
| 프로젝트 목록 | 페이지 로드 / "다시 시도" click | `projects.status` | 로딩 → 카드 / 에러 / 빈 상태 표시 |
| 언어 필터 | 필터 버튼 click | `projects.filter` | 카드 목록 필터링, 선택 버튼 강조 |
| 문의 폼 | input / submit | `form.errors`, `form.isSuccess` | 에러 메시지 표시/숨김, 성공 메시지 |

---

## 🛠 사용 기술
- **HTML5**: 시맨틱 마크업, `label for` ↔ `id` 연결, 이미지 `alt`
- **CSS3**: CSS 변수, Flexbox, Grid, 미디어 쿼리, transition/animation
- **JavaScript (ES6+)**: 화살표 함수, 구조분해 할당, 템플릿 리터럴, `map` / `filter` / `forEach`, `Set`, `async/await` + `fetch` + `try/catch`, 이벤트 위임, `localStorage`, `matchMedia`, `IntersectionObserver`
- **외부 API**: GitHub REST API (`https://api.github.com/users/jisookkim0809/repos`)
- **배포**: GitHub Pages
- 외부 라이브러리는 사용하지 않았습니다.

## 📁 폴더 구조
```
my-portfolio/
├── index.html           # 전체 페이지 구조
├── css/
│   └── style.css        # 변수, 레이아웃, 반응형, 다크 모드, 애니메이션
├── js/
│   ├── state.js         # 앱 상태(appState) 모음
│   ├── theme.js         # 다크 모드 (localStorage, 시스템 설정 감지)
│   ├── nav.js           # 햄버거 메뉴, 스크롤 탑, 헤더 스타일
│   ├── animation.js     # Intersection Observer 스크롤 애니메이션
│   ├── projects.js      # GitHub API, 상태별 UI, 언어 필터
│   ├── form.js          # 문의 폼 유효성 검사
│   ├── typing.js        # 타이핑 효과
│   └── main.js          # 모든 기능 초기화
└── images/
    ├── profile.png      # 프로필 이미지
    └── screenshots/     # README용 스크린샷
```
`index.html`의 `<head>`에서 스크립트를 `defer`로 불러오며, **`main.js`를 항상 마지막에** 둡니다. (다른 파일의 함수를 `main.js`가 쓰기 때문입니다.)

---

## 🧩 구현하면서 신경 쓴 점
- **프로젝트 영역의 4가지 상태**: 로딩(스피너), 성공(카드), 에러(메시지 + 다시 시도 버튼), 빈 상태를 각각 다른 화면으로 만들었습니다.
- **HTTP 에러 처리**: `fetch`는 403/404여도 에러를 던지지 않기 때문에 `response.ok`를 직접 검사해 에러 화면을 보여 줍니다.
- **보안**: API에서 받은 글자는 `escapeHtml`로 변환해서 화면에 넣습니다.
- **원하지 않는 저장소 숨기기**: `EXCLUDED_REPOS` 목록에 이름을 넣으면 카드에서 제외됩니다. (포크한 저장소는 자동으로 제외)
- **접근성**: 모션 줄이기 설정(`prefers-reduced-motion`)을 켠 사용자에게는 타이핑 효과를 건너뜁니다. 버튼에는 `aria-label`을 달았습니다.
- **폼 검증 방식**: 제출할 때 전체를 검사하고, 이미 에러가 난 칸은 입력할 때 바로 다시 검사합니다. 실패 시 첫 번째 잘못된 칸으로 포커스를 옮깁니다.

## 📚 배우고 느낀 점
- 스크립트를 `defer`로 불러도 **파일 순서**가 중요하다는 것을 알았습니다. (`main.js`는 마지막)
- 같은 `const` 이름을 가진 파일을 중복으로 불러오면 "already declared" 에러가 난다는 것을 겪었습니다.
- GitHub Pages는 **파일 이름의 대소문자를 구분**하고, Git은 빈 폴더를 저장하지 않는다는 것을 배웠습니다.
- 기능마다 브랜치(`feature/...`)를 만들고 `main`에 합치는 Git 흐름을 연습했습니다.
- 코드를 덮어쓰다가 필터 기능이 사라진 적이 있어, 배포 후 **실제 사이트에서 다시 확인**하는 습관의 중요함을 알았습니다.

## ▶ 로컬에서 실행하기
1. 저장소를 내려받습니다. (`git clone https://github.com/jisookkim0809/my-portfolio.git`)
2. VS Code로 폴더를 열고, **Live Server** 확장으로 `index.html`을 실행합니다.
3. 최신 Chrome 기준으로 확인했습니다.

## ⚠️ 알아두기
- GitHub API는 로그인 없이 **시간당 60회**까지만 호출할 수 있습니다. 제한에 걸리면(403) 에러 화면과 "다시 시도" 버튼이 보이며, 잠시 뒤 다시 시도하면 됩니다.
- 문의 폼은 현재 **입력 검증과 성공 메시지까지만** 구현되어 있고, 실제 메일 전송은 하지 않습니다.