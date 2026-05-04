const APP_CONFIG = {
  applyUrl: "https://forms.gle/XT9k76G4nESxZmsr9",
  visitUrl: "https://forms.gle/3zxgP2nKsyxcaVUQ8",
  instagramUrl: "",
  googleMapUrl: "https://naver.me/xYvs7hCC",
  naverMapUrl: "https://naver.me/xYvs7hCC",
};

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-navigation]");
const revealItems = document.querySelectorAll(".reveal");
const tiltItems = document.querySelectorAll("[data-tilt]");

const bindExternalLink = (selector, url, fallbackMessage) => {
  document.querySelectorAll(selector).forEach((element) => {
    if (url) {
      element.setAttribute("href", url);
      if (!url.startsWith("#") && !url.startsWith("mailto:")) {
        element.setAttribute("target", "_blank");
        element.setAttribute("rel", "noreferrer");
      }
      return;
    }

    element.setAttribute("href", "#");
    element.addEventListener("click", (event) => {
      event.preventDefault();
      window.alert(fallbackMessage);
    });
  });
};

bindExternalLink(
  "[data-apply-link]",
  APP_CONFIG.applyUrl,
  "작가 참가 신청용 구글폼 링크를 연결해주세요."
);
bindExternalLink(
  "[data-visit-link]",
  APP_CONFIG.visitUrl,
  "관람 신청용 구글폼 링크를 연결해주세요."
);
bindExternalLink(
  "[data-contact-link]",
  APP_CONFIG.instagramUrl,
  "공식 인스타그램 또는 연락 링크를 연결해주세요."
);
bindExternalLink("[data-google-map-link]", APP_CONFIG.googleMapUrl, "구글 지도 링크를 연결해주세요.");
bindExternalLink("[data-naver-map-link]", APP_CONFIG.naverMapUrl, "네이버 지도 링크를 연결해주세요.");

const closeMenu = () => {
  document.body.classList.remove("menu-open");
  menuToggle?.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
};

menuToggle?.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  menuToggle.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();
    const headerOffset = header?.offsetHeight ?? 0;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset + 1;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
  }
);

revealItems.forEach((item) => observer.observe(item));

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && window.innerWidth > 768) {
  tiltItems.forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      const rect = item.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 12;
      const rotateX = (0.5 - py) * 10;
      const glowX = px * 100;
      const glowY = py * 100;

      item.classList.add("is-tilting");
      item.style.transform =
        `perspective(1400px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      item.style.backgroundImage =
        `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.11), transparent 34%)`;
    });

    item.addEventListener("pointerleave", () => {
      item.classList.remove("is-tilting");
      item.style.transform = "";
      item.style.backgroundImage = "";
    });
  });
}

const syncHeader = () => {
  if (!header) {
    return;
  }

  header.classList.toggle("is-scrolled", window.scrollY > 16);
};

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 980) {
    closeMenu();
  }
});
