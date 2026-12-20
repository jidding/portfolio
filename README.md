# 김지명 Portfolio

순수 HTML, CSS, JavaScript(ES6+)로 구현한 반응형 포트폴리오 웹사이트입니다.

- **배포 URL:** https://jidding.github.io/portfolio/
- **저장소:** https://github.com/jidding/portfolio

## 주요 기능
- **6개 섹션 구성:** Hero, About, Skills, Projects, Contact, Footer
- **반응형 레이아웃:** 모바일 퍼스트 설계 (`768px`, `1024px` 브레이크포인트)
- **다크 모드:** CSS 변수(`[data-theme="dark"]`) 및 `localStorage` 상태 유지
- **인터랙션:** 햄버거 메뉴 토글, 부드러운 스크롤, 스크롤 헤더/탑 버튼, `IntersectionObserver` 등장 애니메이션
- **폼 유효성 검사:** 필수값 및 이메일 정규식 검증, 실시간 피드백
- **GitHub API 연동:** `fetch` 기반 공개 저장소 조회 및 로딩·성공·에러(403 포함)·빈 상태 UI 처리

## 프로젝트 구조
```text
portfolio/
├── css/
│   └── style.css
├── images/
│   └── profile.jpg
├── js/
│   └── main.js
├── index.html
└── README.md
```

## 실행 방법
1. 저장소를 클론합니다.
2. VS Code **Live Server**로 `index.html`을 실행합니다.