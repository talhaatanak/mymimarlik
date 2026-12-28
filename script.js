const tabs = [...document.querySelectorAll(".service-tab")];
const sceneImage = document.querySelector(".scene-image");
const sceneTitle = document.querySelector(".scene-title");
const sceneKicker = document.querySelector(".scene-kicker");
const sceneDetail = document.querySelector(".scene-detail");
const sceneMaterial = document.querySelector(".scene-material");
const sceneCounter = document.querySelector(".scene-counter");
const scenePips = [...document.querySelectorAll(".scene-pips i")];
const loadingIndicator = document.querySelector(".scene-loading");
const servicePanel = document.querySelector(".service-panel");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeIndex = 0;

function selectService(index, focusTab = false) {
  activeIndex = (index + tabs.length) % tabs.length;
  const selected = tabs[activeIndex];
  tabs.forEach((tab, tabIndex) => {
    const isSelected = tabIndex === activeIndex;
    tab.classList.toggle("is-active", isSelected);
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
  });
  if (focusTab) selected.focus();

  servicePanel.setAttribute("aria-labelledby", selected.id);
  sceneTitle.textContent = selected.dataset.name;
  sceneKicker.textContent = selected.dataset.kicker;
  sceneDetail.textContent = selected.dataset.detail;
  sceneMaterial.textContent = selected.dataset.material;
  sceneCounter.textContent = `${selected.dataset.number} / 06`;
  sceneImage.alt = selected.dataset.alt;
  scenePips.forEach((pip, pipIndex) => pip.classList.toggle("is-on", pipIndex === activeIndex));
  loadingIndicator.classList.add("is-visible");
  sceneImage.classList.add("is-changing");

  const nextSource = selected.dataset.image.replaceAll("&amp;", "&");
  const preload = new Image();
  preload.onload = () => {
    sceneImage.onload = () => {
      loadingIndicator.classList.remove("is-visible");
      sceneImage.classList.remove("is-changing");
    };
    sceneImage.src = nextSource;
    if (sceneImage.complete && sceneImage.naturalWidth > 0) {
      loadingIndicator.classList.remove("is-visible");
      sceneImage.classList.remove("is-changing");
    }
  };
  preload.onerror = () => {
    loadingIndicator.classList.remove("is-visible");
    sceneImage.classList.remove("is-changing");
  };
  preload.src = nextSource;
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectService(index));
  tab.addEventListener("keydown", (event) => {
    let nextIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex !== undefined) {
      event.preventDefault();
      selectService(nextIndex, true);
    }
  });
  const image = new Image();
  image.src = tab.dataset.image.replaceAll("&amp;", "&");
});

const navToggle = document.querySelector(".nav-toggle");
navToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
});
document.querySelectorAll(".site-nav a, .mobile-nav-feature").forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Menüyü aç");
  });
});

const revealTargets = document.querySelectorAll(".eyebrow, .showroom-heading > *, .material-intro, .process-card, .contact-content > *");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.14 });
  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    observer.observe(target);
  });
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

const scrollMeter = document.querySelector(".scroll-meter span");
let scrollQueued = false;
window.addEventListener("scroll", () => {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    scrollMeter.style.width = `${range > 0 ? (window.scrollY / range) * 100 : 0}%`;
    scrollQueued = false;
  });
}, { passive: true });

const art = document.querySelector(".hero-art");
if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  art.addEventListener("pointermove", (event) => {
    const rect = art.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
    art.style.setProperty("--tilt-x", `${y * -2}deg`);
    art.style.setProperty("--tilt-y", `${x * 2}deg`);
  });
  art.addEventListener("pointerleave", () => {
    art.style.setProperty("--tilt-x", "0deg");
    art.style.setProperty("--tilt-y", "0deg");
  });
}
