# 김지명 Portfolio

외부 프레임워크·라이브러리 없이 **순수 HTML5, CSS3, JavaScript(ES6+)**만으로 구현한 모바일 퍼스트 반응형 포트폴리오 웹사이트입니다.
"사용자 이벤트 → 상태 변경 → DOM 업데이트" 흐름과 GitHub API 비동기 상태(로딩·성공·에러·빈 상태) 처리를 중심으로 구성했습니다.

- **배포 URL:** https://jidding.github.io/portfolio/
- **GitHub 저장소:** https://github.com/jidding/portfolio
- **제약 준수:** `var` 미사용(`const`/`let`), 인라인 `onclick`·`style` 미사용, `defer` 스크립트 로드, 최신 Chrome 기준 동작 검증

## 스크린샷

| 데스크톱 (라이트 모드) | 다크 모드 (`localStorage` 유지) | 모바일 (`375px` 뷰) |
| :---: | :---: | :---: |
| ![데스크톱 라이트 모드](./images/desktop-light.png) | ![다크 모드 유지](./images/dark-mode.png) | ![모바일 375px 뷰](./images/mobile-375.png) |

> 이미지가 GitHub에서 보이지 않는다면 `images/` 폴더에 `desktop-light.png`, `dark-mode.png`, `mobile-375.png` 파일이 실제로 커밋·푸시되었는지(대소문자·확장자 일치 여부 포함) 확인해 주세요.

## 요구사항 대비 구현 및 설계 설명

### 1. 시맨틱 HTML 구조 (`index.html`)
- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`로 역할을 분리해 문서 아웃라인과 접근성을 확보했습니다.
- **6개 섹션:** Hero(인사말·CTA), About(자기소개·프로필 이미지 `alt`), Skills(기술 스택 카드), Projects(GitHub API 동적 카드), Contact(문의 폼), Footer(저작권·소셜 링크).
- 폼 접근성 및 커스텀 검증을 위해 `<label for="...">` 매칭, 상태 안내 `aria-live="polite"`, 브라우저 기본 팝업 제어용 `novalidate`를 적용했습니다.

### 2. CSS 설계, Flexbox vs Grid, 반응형 (`css/style.css`)
- **테마 변수:** `:root`(라이트)와 `[data-theme="dark"]`(다크)로 색상·간격·그림자·전환 속도를 분리했습니다.
- **Flexbox vs Grid 선택 기준:**
  - **Flexbox(1차원):** 네비게이션 정렬(로고 좌측·메뉴/토글 우측), About 프로필·텍스트 배치, 버튼 그룹, Footer.
  - **Grid(2차원):** Skills 카드 그리드 및 Projects 카드 그리드(`repeat(auto-fit, minmax(260px, 1fr))`).
- **모바일 퍼스트 브레이크포인트:** 기본(모바일, 햄버거 메뉴) → `768px`(태블릿) → `1024px`(데스크톱).
- 버튼·카드 `hover` + `transition` 및 카드 `box-shadow`를 적용했습니다.

### 3. DOM 선택·이벤트·인터랙션 기준값 (`js/main.js`)
- `querySelector` / `querySelectorAll`로 요소를 선택하고 `addEventListener`로 `click`, `submit`, `scroll`, `input` 이벤트를 연결했습니다.
- `textContent` / `innerHTML` 및 `classList.add` / `remove` / `toggle`로 UI 상태를 반영합니다.
- **인터랙션 기준값:**
  - **햄버거 메뉴 토글:** `.active` 토글 및 `aria-expanded` 동기화
  - **부드러운 스크롤:** 앵커 클릭 시 `preventDefault()` 후 스무스 스크롤 및 메뉴 닫기
  - **네비게이션 스타일 변경:** 스크롤 `60px` 이상에서 `.scrolled` 적용
  - **스크롤 탑 버튼:** 스크롤 `300px` 이상에서 `.visible` 표시, 클릭 시 최상단 이동
  - **다크 모드 유지:** `localStorage`에 테마 키를 저장해 새로고침 후에도 유지
  - **스크롤 애니메이션:** `IntersectionObserver` (`threshold: 0.2`)로 `.fade-in` → `.visible` 전환

### 4. ES6+ 문법 및 GitHub API 연동 (`js/main.js`)
- 화살표 함수, 템플릿 리터럴, 구조분해 할당, `forEach` 및 `map`/`filter`를 활용했습니다.
- `fetch` + `async/await` + `try/catch`로 `https://api.github.com/users/{본인아이디}/repos`를 호출합니다.
- **4가지 상태 UI:**
  - **로딩:** 스피너 및 로딩 안내
  - **성공:** 저장소 카드 렌더링(XSS 방지를 위한 HTML 이스케이프 적용)
  - **에러:** `"프로젝트를 불러올 수 없습니다"` 메시지 + **다시 시도** 버튼 (`403` 레이트 리밋 포함)
  - **빈 상태:** `"표시할 프로젝트가 없습니다"` 메시지

### 5. Contact 폼 유효성 검사
- `submit` 시 `event.preventDefault()`로 새로고침을 막고, 필수값 및 이메일 정규식 검증 후 필드 하단에 에러를 표시합니다.
- `input` 이벤트로 실시간 에러를 해제하며, 통과 시 성공 메시지를 띄우고 폼을 초기화합니다.

### 6. 상태 → 렌더링 흐름 (3가지 이상)
1. **다크 모드:** 토글 `click` → 테마 상태(`localStorage`·`data-theme`) 변경 → 전체 CSS 변수·아이콘 업데이트
2. **GitHub API:** 요청 시작/완료/실패 → 로딩·성공·에러·빈 상태 변경 → `#projects-status` / `#projects-grid` 렌더링
3. **Contact 폼:** 입력·제출 → 필드 유효성 상태 변경 → 에러/성공 메시지 표시·숨김

## 프로젝트 구조

- `index.html` — 메인 시맨틱 마크업
- `README.md` — 프로젝트 문서 및 요구사항 매핑
- `css/style.css` — 테마 변수, Flexbox/Grid, 반응형 스타일
- `js/main.js` — 인터랙션, 폼 검증, GitHub API 연동
- `images/profile.jpg` — 프로필 이미지
- `images/desktop-light.png` — 데스크톱 라이트 모드 스크린샷
- `images/dark-mode.png` — 다크 모드 유지 스크린샷
- `images/mobile-375.png` — 모바일 `375px` 뷰 스크린샷

## 실행 및 검증 방법

1. 저장소 클론 후 VS Code **Live Server**로 `index.html` 실행
2. `375px` / `768px` / `1024px` 반응형, 햄버거 메뉴, 다크 모드 새로고침 유지 확인
3. Contact 폼 빈 값·이메일 형식 오류·정상 제출 확인
4. GitHub API 정상 카드 및 오류 시 **다시 시도** 동작 확인(비인증 시간당 60회 제한으로 `403` 발생 가능)

## 보너스 과제 현황

- 언어별 프로젝트 필터링(`filter`), 타이핑 효과, Formspree/EmailJS 실전송, `prefers-color-scheme` 감지는 미구현(추후 확장 가능)