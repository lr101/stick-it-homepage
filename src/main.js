const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

// Opening a feature swipes the phone to the matching screen.
const screens = [...document.querySelectorAll("[data-phone] img")];
document.querySelectorAll("#features details").forEach((panel, index) => {
  panel.addEventListener("toggle", () => {
    if (!panel.open) return;
    screens.forEach((screen, position) => {
      screen.classList.toggle("is-shown", position === index);
      screen.classList.toggle("is-past", position < index);
    });
  });
});

// A small sticker keeps travelling along the route.
const hero = document.querySelector("[data-hero]");
const globe = hero?.querySelector(".atlas svg");
const addTraveller = () => {
  const slot = globe?.querySelector("[data-traveller]");
  if (!slot || slot.childElementCount) return;
  slot.innerHTML = `
    <g opacity="0">
      <circle r="21" fill="white" />
      <image href="/media/sticker-nett-hier.webp" x="-17" y="-17" width="34" height="34" />
      <set attributeName="opacity" to="1" begin="2.6s" fill="freeze" />
      <animateMotion dur="15s" begin="2.6s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1">
        <mpath href="#route" />
      </animateMotion>
    </g>`;
};
const syncTraveller = () => {
  if (calm.matches) globe?.querySelector("[data-traveller]")?.replaceChildren();
  else addTraveller();
};
syncTraveller();
calm.addEventListener("change", syncTraveller);

if ("IntersectionObserver" in window) {
  // Loops rest while the hero is out of view.
  if (hero && globe) {
    new IntersectionObserver(([entry]) => {
      hero.classList.toggle("is-paused", !entry.isIntersecting);
      if (entry.isIntersecting) globe.unpauseAnimations();
      else globe.pauseAnimations();
    }).observe(hero);
  }

  // One entrance per piece, only for pieces that are still below the fold.
  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("is-waiting");
        reveal.unobserve(entry.target);
      });
    },
    { threshold: 0.35 },
  );
  document.querySelectorAll("[data-reveal]").forEach((element) => {
    if (
      calm.matches ||
      element.getBoundingClientRect().top < window.innerHeight
    )
      return;
    element.classList.add("is-waiting");
    reveal.observe(element);
  });
}
