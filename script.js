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

const galleryTabs = [...document.querySelectorAll(".gallery-tab")];
const galleryGrid = document.querySelector(".gallery-grid");
const designDialog = document.querySelector(".design-dialog");
const dialogPreview = document.querySelector(".dialog-preview");
const dialogTitle = document.querySelector("#dialog-title");
const dialogType = document.querySelector(".dialog-type");
const dialogMaterial = document.querySelector(".dialog-material");
const dialogAsk = document.querySelector(".dialog-ask");

const doorDesigns = [
  { name: "Linea / Fildişi", surface: "Mat lake · Sıcak fildişi", tone: "#d8d1bc", pattern: "minimal" },
  { name: "Meşe / Natural", surface: "Ahşap doku · Açık meşe", tone: "#ad8257", pattern: "groove" },
  { name: "Rib / Keten", surface: "Dikey kanal · Keten", tone: "#b6ae9e", pattern: "groove" },
  { name: "Arco / Kum", surface: "Kemer panel · Kum beji", tone: "#c7b89b", pattern: "arch" },
  { name: "Loft / Füme cam", surface: "Cam detay · Grafit", tone: "#343832", pattern: "glass" },
  { name: "Mira / Sis", surface: "Çift panel · Sis grisi", tone: "#a9aaa0", pattern: "panel" },
  { name: "Terra / Kestane", surface: "Dikey kanal · Kestane", tone: "#78513d", pattern: "groove" },
  { name: "Nord / Adaçayı", surface: "Mat lake · Adaçayı", tone: "#79816a", pattern: "split" },
  { name: "Frame / Krem", surface: "Klasik panel · Krem", tone: "#e0d6c0", pattern: "panel" },
  { name: "Mono / Antrasit", surface: "Düz yüzey · Antrasit", tone: "#41423e", pattern: "minimal" },
  { name: "Sole / Bal meşe", surface: "Ahşap doku · Bal meşe", tone: "#bd955e", pattern: "groove" },
  { name: "Luna / Kil", surface: "Kemer panel · Kil", tone: "#a87761", pattern: "arch" },
  { name: "Grid / Taş", surface: "Dört panel · Taş grisi", tone: "#8b8a7e", pattern: "panel" },
  { name: "Mare / Gece", surface: "Cam detay · Gece mavisi", tone: "#343b42", pattern: "glass" },
  { name: "Ege / Kırık beyaz", surface: "İnce çıta · Kırık beyaz", tone: "#e4e1d5", pattern: "split" },
  { name: "Vera / Ceviz", surface: "Ahşap doku · Ceviz", tone: "#694a36", pattern: "groove" },
  { name: "Calm / Taş", surface: "Düz yüzey · Taş", tone: "#b8b3a6", pattern: "minimal" },
  { name: "Nova / Zeytin", surface: "Klasik panel · Zeytin", tone: "#626a54", pattern: "panel" },
  { name: "Air / Bronz cam", surface: "Cam detay · Bronz", tone: "#96785e", pattern: "glass" },
  { name: "Arc / Pudra", surface: "Kemer panel · Pudra", tone: "#c7a99a", pattern: "arch" }
].map((design, index) => ({ ...design, number: String(index + 1).padStart(2, "0"), handle: index % 3 === 0 ? "#c5a86a" : "#353631" }));

const kitchenImages = [
  ["Yalın / Açık meşe", "Meşe · Kırık beyaz", "1600607687939-ce8a6c25118c"],
  ["Ada / Doğal taş", "Taş · Sıcak ahşap", "1600210492486-724fe5c67fb0"],
  ["Sade / Kum", "Kum beji · Meşe", "1600607687920-4e2a09cf159d"],
  ["Atelier / Ceviz", "Ceviz · Mat krem", "1600210491369-e753d80a41f3"],
  ["Lento / Açık ton", "Açık meşe · Beyaz", "1600566753190-17f0baa2a6c3"],
  ["Terra / Sıcak", "Toprak · Doğal taş", "1600607687644-c7171b42498f"],
  ["Mono / Grafit", "Grafit · Açık meşe", "1600566753086-00f18fb6b3ea"],
  ["Nord / Ferah", "Adaçayı · Keten", "1600566752355-35792bedcfea"],
  ["Mira / Şehir", "Taş grisi · Ceviz", "1600573472591-ee6b68d14c68"],
  ["Arco / Işık", "Krem · Bal meşe", "1616486338812-3dadae4b4ace"]
].map(([name, finish, photo], index) => ({
  name,
  surface: finish,
  number: String(index + 1).padStart(2, "0"),
  image: `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=700&q=78`,
  alt: `${name} mutfak tasarım fikri`
}));

function createDoorVisual(design) {
  const stage = document.createElement("div");
  stage.className = "door-stage";
  stage.innerHTML = `<span class="door-stage-caption"><span>MYM / CONCEPT</span><span>${design.number}—20</span></span><div class="door-frame"><div class="door-leaf door-pattern-${design.pattern}"><span class="door-handle"></span></div></div>`;
  stage.querySelector(".door-leaf").style.setProperty("--door-tone", design.tone);
  stage.querySelector(".door-leaf").style.setProperty("--handle-tone", design.handle);
  return stage;
}

function createDoorCard(design) {
  const card = document.createElement("button");
  card.className = "gallery-card door-card";
  card.type = "button";
  card.setAttribute("aria-label", `Kapı tasarımı ${design.number}: ${design.name}, ayrıntıları aç`);
  card.append(createDoorVisual(design));
  const meta = document.createElement("span");
  meta.className = "gallery-card-meta";
  meta.innerHTML = `<span><strong>${design.name}</strong><small>${design.surface}</small></span><span class="gallery-card-index">${design.number}</span>`;
  card.append(meta);
  card.addEventListener("click", () => openDesign(design, "KAPI TASARIMI", createDoorVisual(design)));
  return card;
}

function createKitchenCard(design) {
  const card = document.createElement("button");
  card.className = "gallery-card kitchen-card";
  card.type = "button";
  card.setAttribute("aria-label", `Mutfak tasarım fikri ${design.number}: ${design.name}, ayrıntıları aç`);
  const visual = document.createElement("div");
  visual.className = "kitchen-image";
  const image = document.createElement("img");
  image.src = design.image;
  image.alt = design.alt;
  image.loading = "lazy";
  visual.append(image);
  const caption = document.createElement("span");
  caption.textContent = `${design.number} / 10  ·  ${design.surface}`;
  visual.append(caption);
  card.append(visual);
  const meta = document.createElement("span");
  meta.className = "gallery-card-meta";
  meta.innerHTML = `<span><strong>${design.name}</strong><small>ÖLÇÜYE GÖRE MUTFAK</small></span><span class="gallery-card-index">${design.number}</span>`;
  card.append(meta);
  card.addEventListener("click", () => openDesign(design, "MUTFAK TASARIM FİKRİ", visual.cloneNode(true)));
  return card;
}

function openDesign(design, type, visual) {
  dialogPreview.replaceChildren(visual);
  dialogTitle.textContent = design.name;
  dialogType.textContent = type;
  dialogMaterial.textContent = design.surface;
  dialogAsk.href = `mailto:info@mymimarl%C4%B1k.onrender.com?subject=${encodeURIComponent(`${design.name} hakkında bilgi`)}`;
  designDialog.showModal();
}

function renderGallery(collection) {
  const designs = collection === "doors" ? doorDesigns : kitchenImages;
  galleryGrid.replaceChildren(...designs.map(collection === "doors" ? createDoorCard : createKitchenCard));
  galleryGrid.setAttribute("aria-labelledby", collection === "doors" ? "gallery-tab-doors" : "gallery-tab-kitchens");
  galleryTabs.forEach((tab) => {
    const isActive = tab.dataset.gallery === collection;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });
}

galleryTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => renderGallery(tab.dataset.gallery));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? galleryTabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : galleryTabs.length - 1)) % galleryTabs.length;
    galleryTabs[nextIndex].focus();
    renderGallery(galleryTabs[nextIndex].dataset.gallery);
  });
});

renderGallery("doors");
document.querySelector(".dialog-close").addEventListener("click", () => designDialog.close());
designDialog.addEventListener("click", (event) => {
  if (event.target === designDialog) designDialog.close();
});

const navToggle = document.querySelector(".nav-toggle");
navToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
});
document.querySelectorAll(".site-nav a").forEach((link) => {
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
