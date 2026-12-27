const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const progressBar = document.querySelector(".scroll-progress span");
const revealTargets = document.querySelectorAll(".reveal");
const processSteps = [...document.querySelectorAll(".process-step")];

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealTargets.forEach((target) => revealObserver.observe(target));

  const stepObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    processSteps.forEach((step) => step.classList.toggle("is-active", step === visible.target));
    const index = processSteps.indexOf(visible.target);
    document.querySelector(".process-count strong").textContent = visible.target.dataset.step;
    document.querySelector(".process-active-label").textContent = visible.target.dataset.label;
    document.querySelector(".process-progress span").style.width = `${((index + 1) / processSteps.length) * 100}%`;
  }, { threshold: [0.25, 0.55, 0.8] });
  processSteps.forEach((step) => stepObserver.observe(step));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

let scrollQueued = false;
function updateScrollEffects() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
  if (!reduceMotion && window.innerWidth > 800) {
    document.querySelectorAll("[data-drift]").forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const drift = Number(element.dataset.drift);
        element.style.transform = `translate3d(0, ${(rect.top - window.innerHeight / 2) * drift}px, 0)`;
      }
    });
  }
  scrollQueued = false;
}
window.addEventListener("scroll", () => {
  if (!scrollQueued) {
    window.requestAnimationFrame(updateScrollEffects);
    scrollQueued = true;
  }
}, { passive: true });
updateScrollEffects();

const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
});
document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => {
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Menüyü aç");
}));

if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".magnetic").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.12;
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    element.addEventListener("pointerleave", () => { element.style.transform = ""; });
  });
}
