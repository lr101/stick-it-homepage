import "./styles.css";

const menuButton = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-menu]");

const setMenuOpen = (isOpen) => {
  if (!(menuButton instanceof HTMLButtonElement) || !(mobileMenu instanceof HTMLElement)) {
    return;
  }

  mobileMenu.hidden = !isOpen;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
};

if (menuButton instanceof HTMLButtonElement && mobileMenu instanceof HTMLElement) {
  menuButton.addEventListener("click", () => {
    setMenuOpen(mobileMenu.hidden);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });

  document.addEventListener("click", (event) => {
    if (
      mobileMenu.hidden ||
      !(event.target instanceof Node) ||
      mobileMenu.contains(event.target) ||
      menuButton.contains(event.target)
    ) {
      return;
    }

    setMenuOpen(false);
  });
}

const heroSlides = [...document.querySelectorAll("[data-hero-slide]")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (heroSlides.length > 1 && !reducedMotion.matches) {
  let activeSlide = 0;

  window.setInterval(() => {
    heroSlides[activeSlide]?.classList.remove("is-active");
    activeSlide = (activeSlide + 1) % heroSlides.length;
    heroSlides[activeSlide]?.classList.add("is-active");
  }, 9000);
}
