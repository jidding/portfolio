# 김지명 Portfolio

순수 HTML, CSS, JavaScript(ES6+)만으로 구현한 모바일 퍼스트 반응형 포트폴리오 웹사이트입니다. 외부 프레임워크나 라이브러리 없이 시맨틱 마크업, CSS 변수 기반 테마 전환, 비동기 GitHub API 연동을 구성했습니다.

- **배포 URL:** https://jidding.github.io/portfolio/
- **저장소:** https://github.com/jidding/portfolio

## 스크린샷

| 데스크톱 (라이트 모드) | 다크 모드 (`localStorage` 유지) | 모바일 (`375px` 뷰) |
| :---: | :---: | :---: |
| ![데스크톱 라이트 모드](./images/desktop-light.png) | ![다크 모드 유지](./images/dark-mode.png) | ![모바일 375px 뷰](./images/mobile-375.png) |

## 주요 기능 및 구현 상세

- **6개 섹션 시맨틱 구조 (`index.html`):** Hero, About, Skills, Projects, Contact, Footer로 구성하고 `label`/`for`, `alt`, `aria-live`, `novalidate`를 적용했습니다.
- **반응형 레이아웃 (`css/style.css`):** 모바일 기본 스타일에서 `768px`(태블릿), `1024px`(데스크톱) 브레이크포인트로 확장하며 Flexbox(네비게이션·프로필·푸터)와 Grid(Skills, `auto-fit` Projects 카드)를 분리했습니다.
- **테마 전환 및 유지 (`js/main.js`):** `:root`와 `[data-theme="dark"]` CSS 변수를 전환하고 `localStorage`에 저장해 새로고침 후에도 테마를 유지합니다.
- **스크롤 & 내비게이션 인터랙션:** 모바일 햄버거 메뉴 토글, 부드러운 앵커 스크롤, `60px` 헤더 배경 전환, `300px` 스크롤 탑 버튼, `IntersectionObserver` 기반 등장 애니메이션을 구현했습니다.
- **Contact 폼 유효성 검사:** 필수값 및 이메일 정규식 검증, 입력 시 실시간 에러 해제, 제출 후 초기화 및 피드백 메시지를 처리합니다.
- **GitHub API 연동:** `https://api.github.com/users/jidding/repos?sort=updated&per_page=9`를 `fetch`로 호출해 **로딩·성공·에러(403 포함)·빈 상태** UI를 렌더링하고, HTML 이스케이프 및 **다시 시도** 버튼을 제공합니다.

## 프로젝트 구조

```text
portfolio/
├── css/
│   └── style.css
├── images/
│   ├── profile.jpg
│   ├── desktop-light.png
│   ├── dark-mode.png
│   └── mobile-375.png
├── js/
│   └── main.js
├── index.html
└── README.md
```

## 로컬 실행 및 검증 방법

1. 저장소를 클론합니다.
   ```bash
   git clone https://github.com/jidding/portfolio.git
   ```
2. VS Code에서 **Live Server**로 `index.html`을 실행합니다.
3. 개발자 도구에서 `375px` / `768px` / `1024px` 반응형 전환, 다크 모드 새로고침 유지, Contact 폼 검증, GitHub API 오류 시 재시도 동작을 확인합니다.

## 참고·검증 메모

- GitHub REST API 비인증 요청은 시간당 호출 제한(Rate Limit)이 있으므로 연속 새로고침 시 `403` 에러 UI가 노출될 수 있습니다.