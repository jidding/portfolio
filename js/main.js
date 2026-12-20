document.body.classList.add("js-loaded");

const THEME_STORAGE_KEY = "portfolio-theme";
const SCROLL_HEADER_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;
const OBSERVER_THRESHOLD = 0.2;

const header = document.querySelector("#header");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const hamburger = document.querySelector("#hamburger");
const themeToggle = document.querySelector("#theme-toggle");
const scrollTopBtn = document.querySelector("#scroll-top-btn");
const fadeElements = document.querySelectorAll(".fade-in");

// 1. 다크 모드 상태 적용 및 저장
const applyTheme = (theme) => {
  const isDark = theme === "dark";
  if (isDark) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }

  if (themeToggle) {
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "라이트 모드로 전환" : "다크 모드로 전환"
    );
  }
};

const initTheme = () => {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const initialTheme = savedTheme === "dark" ? "dark" : "light";
  applyTheme(initialTheme);
};

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  });
}

// 2. 모바일 햄버거 메뉴 토글
const closeMobileMenu = () => {
  if (!navMenu || !hamburger) return;
  navMenu.classList.remove("active");
  hamburger.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");
};

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });
}

// 3. 부드러운 스크롤 및 메뉴 선택 후 닫기
navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || !targetId.startsWith("#")) return;

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    event.preventDefault();
    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    closeMobileMenu();
  });
});

// 4. 스크롤 기반 헤더 스타일 변경 & 스크롤 탑 버튼 표시
const handleScroll = () => {
  const currentY = window.scrollY;

  if (header) {
    header.classList.toggle("scrolled", currentY >= SCROLL_HEADER_THRESHOLD);
  }

  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle("visible", currentY >= SCROLL_TOP_THRESHOLD);
  }
};

window.addEventListener("scroll", handleScroll, { passive: true });

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 5. Intersection Observer 스크롤 등장 애니메이션
if ("IntersectionObserver" in window && fadeElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: OBSERVER_THRESHOLD }
  );

  fadeElements.forEach((el) => observer.observe(el));
} else {
  fadeElements.forEach((el) => el.classList.add("visible"));
}

initTheme();
handleScroll();

// 6. Contact 폼 유효성 검사
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const messageInput = document.querySelector("#contact-message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const formSuccess = document.querySelector("#form-success");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const setFieldError = (inputEl, errorEl, message) => {
  if (!inputEl || !errorEl) return;
  const hasError = Boolean(message);
  inputEl.classList.toggle("input-error", hasError);
  errorEl.textContent = message;
};

const validateContactForm = () => {
  let isValid = true;

  const nameValue = nameInput ? nameInput.value.trim() : "";
  const emailValue = emailInput ? emailInput.value.trim() : "";
  const messageValue = messageInput ? messageInput.value.trim() : "";

  if (!nameValue) {
    setFieldError(nameInput, nameError, "이름을 입력해주세요.");
    isValid = false;
  } else {
    setFieldError(nameInput, nameError, "");
  }

  if (!emailValue) {
    setFieldError(emailInput, emailError, "이메일을 입력해주세요.");
    isValid = false;
  } else if (!EMAIL_REGEX.test(emailValue)) {
    setFieldError(emailInput, emailError, "올바른 이메일 형식을 입력해주세요.");
    isValid = false;
  } else {
    setFieldError(emailInput, emailError, "");
  }

  if (!messageValue) {
    setFieldError(messageInput, messageError, "메시지를 입력해주세요.");
    isValid = false;
  } else {
    setFieldError(messageInput, messageError, "");
  }

  return isValid;
};

if (contactForm) {
  [
    [nameInput, nameError],
    [emailInput, emailError],
    [messageInput, messageError],
  ].forEach(([inputEl, errorEl]) => {
    if (!inputEl || !errorEl) return;
    inputEl.addEventListener("input", () => {
      if (formSuccess) formSuccess.textContent = "";
      setFieldError(inputEl, errorEl, "");
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (formSuccess) formSuccess.textContent = "";

    if (!validateContactForm()) return;

    if (formSuccess) {
      formSuccess.textContent = "문의가 정상적으로 접수되었습니다. 감사합니다!";
    }
    contactForm.reset();
  });
}

// 7. GitHub API 연동 및 상태별 렌더링
const GITHUB_USERNAME = "jidding";
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=9`;

const projectsStatus = document.querySelector("#projects-status");
const projectsGrid = document.querySelector("#projects-grid");

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const renderProjectsStatus = (state, message = "") => {
  if (!projectsStatus) return;

  if (state === "loading") {
    projectsStatus.innerHTML = `
      <div class="status-box">
        <div class="spinner" aria-hidden="true"></div>
        <p>${escapeHtml(message || "프로젝트를 불러오는 중...")}</p>
      </div>
    `;
    return;
  }

  if (state === "error") {
    projectsStatus.innerHTML = `
      <div class="status-box">
        <p class="status-error">${escapeHtml(message || "프로젝트를 불러올 수 없습니다.")}</p>
        <button type="button" class="btn btn-secondary" id="retry-projects-btn">
          다시 시도
        </button>
      </div>
    `;

    const retryBtn = document.querySelector("#retry-projects-btn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        fetchAndRenderProjects();
      });
    }
    return;
  }

  if (state === "empty") {
    projectsStatus.innerHTML = `
      <div class="status-box">
        <p>${escapeHtml(message || "표시할 프로젝트가 없습니다.")}</p>
      </div>
    `;
    return;
  }

  projectsStatus.innerHTML = "";
};

const renderProjectsCards = (repos) => {
  if (!projectsGrid) return;

  const cardsHtml = repos
    .map((repo) => {
      const {
        name,
        description,
        html_url: htmlUrl,
        language,
        stargazers_count: stars,
      } = repo;

      return `
        <article class="project-card">
          <h3 class="project-title">${escapeHtml(name)}</h3>
          <p class="project-desc">${escapeHtml(description || "설명이 등록되지 않은 저장소입니다.")}</p>
          <div class="project-meta">
            <span class="project-lang">${escapeHtml(language || "Other")}</span>
            <span>★ ${stars}</span>
          </div>
          <a
            href="${escapeHtml(htmlUrl)}"
            class="project-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub에서 보기 →
          </a>
        </article>
      `;
    })
    .join("");

  projectsGrid.innerHTML = cardsHtml;
};

const fetchAndRenderProjects = async () => {
  if (!projectsGrid || !projectsStatus) return;

  projectsGrid.innerHTML = "";
  renderProjectsStatus("loading", "프로젝트를 불러오는 중...");

  try {
    const response = await fetch(GITHUB_REPOS_URL, {
      headers: { Accept: "application/vnd.github+json" },
    });

    if (response.status === 403) {
      throw new Error(
        "프로젝트를 불러올 수 없습니다 (GitHub API 요청 한도 403 초과)."
      );
    }

    if (!response.ok) {
      throw new Error(`프로젝트를 불러올 수 없습니다 (HTTP ${response.status}).`);
    }

    const repos = await response.json();
    const publicRepos = Array.isArray(repos)
      ? repos.filter((repo) => !repo.fork)
      : [];

    if (publicRepos.length === 0) {
      renderProjectsStatus("empty", "표시할 프로젝트가 없습니다.");
      return;
    }

    renderProjectsStatus("success");
    renderProjectsCards(publicRepos);
  } catch (error) {
    renderProjectsStatus(
      "error",
      error instanceof Error && error.message
        ? error.message
        : "프로젝트를 불러올 수 없습니다."
    );
  }
};

fetchAndRenderProjects();