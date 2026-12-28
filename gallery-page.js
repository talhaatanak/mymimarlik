(() => {
  const categoryLinks = {
    kitchens: "mutfak.html",
    mdf: "mdf-ozel.html",
    doors: "kapi.html",
    bathroom: "banyo.html",
    flooring: "parke.html",
    wardrobes: "dolap.html"
  };
  const categoryKey = document.body.dataset.galleryCategory;
  const collection = window.galleryCatalog[categoryKey];
  if (!collection) throw new Error(`Galeri kategorisi bulunamadı: ${categoryKey}`);

  const requiredElements = {
    title: document.querySelector("[data-page-title]"),
    kicker: document.querySelector("[data-page-kicker]"),
    description: document.querySelector("[data-page-description]"),
    number: document.querySelector("[data-page-number]"),
    count: document.querySelector("[data-page-count]"),
    contact: document.querySelector("[data-page-contact]"),
    navigation: document.querySelector("[data-category-nav]"),
    grid: document.querySelector("#product-photo-grid"),
    dialog: document.querySelector(".photo-dialog"),
    dialogImage: document.querySelector("[data-dialog-image]"),
    dialogKicker: document.querySelector("[data-dialog-kicker]"),
    dialogTitle: document.querySelector("#photo-dialog-title"),
    dialogDetail: document.querySelector("[data-dialog-detail]"),
    dialogCredit: document.querySelector("[data-dialog-credit]"),
    dialogContact: document.querySelector("[data-dialog-contact]"),
    dialogClose: document.querySelector(".photo-dialog-close")
  };
  const missingElement = Object.entries(requiredElements).find(([, element]) => !element);
  if (missingElement) throw new Error(`Galeri sayfası eksik bileşen içeriyor: ${missingElement[0]}`);

  requiredElements.title.textContent = collection.title;
  requiredElements.kicker.textContent = `${collection.number} / 06 · ${collection.kicker}`;
  requiredElements.description.textContent = collection.description;
  requiredElements.number.textContent = `${collection.number} / 06`;
  requiredElements.count.textContent = `${String(collection.items.length).padStart(2, "0")} FOTOĞRAF`;
  requiredElements.contact.href = `https://wa.me/905364817398?text=${encodeURIComponent(`${collection.title} projem hakkında bilgi almak istiyorum.`)}`;
  requiredElements.grid.setAttribute("aria-label", `${collection.title} fotoğraf galerisi`);

  Object.entries(categoryLinks).forEach(([key, href]) => {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = window.galleryCatalog[key].title;
    if (key === categoryKey) link.setAttribute("aria-current", "page");
    requiredElements.navigation.append(link);
  });

  function createPhotoCard(item, index) {
    const card = document.createElement("article");
    card.className = "product-photo-card";

    const openButton = document.createElement("button");
    openButton.className = "photo-open";
    openButton.type = "button";
    openButton.setAttribute("aria-label", `${item.name} fotoğrafını büyüt`);

    const visual = document.createElement("span");
    visual.className = "photo-card-visual";
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.alt;
    image.loading = index < 3 ? "eager" : "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      visual.classList.add("is-image-error");
      console.error(`Galeri fotoğrafı yüklenemedi: ${item.image}`);
    }, { once: true });

    const indexLabel = document.createElement("span");
    indexLabel.className = "photo-index";
    indexLabel.textContent = `${String(index + 1).padStart(2, "0")} / ${String(collection.items.length).padStart(2, "0")}`;
    visual.append(image, indexLabel);
    openButton.append(visual);

    const meta = document.createElement("span");
    meta.className = "photo-card-meta";
    const title = document.createElement("strong");
    title.textContent = item.name;
    const detail = document.createElement("small");
    detail.textContent = item.detail;
    meta.append(title, detail);
    openButton.append(meta);
    openButton.addEventListener("click", () => openPhoto(item, index));

    const credit = document.createElement("a");
    credit.className = "photo-card-credit";
    credit.href = item.creditUrl;
    credit.target = "_blank";
    credit.rel = "noopener noreferrer";
    credit.textContent = `Fotoğraf: ${item.credit}`;

    card.append(openButton, credit);
    return card;
  }

  function openPhoto(item, index) {
    requiredElements.dialogImage.src = item.image;
    requiredElements.dialogImage.alt = item.alt;
    requiredElements.dialogKicker.textContent = `${collection.title.toLocaleUpperCase("tr-TR")} / ${String(index + 1).padStart(2, "0")}`;
    requiredElements.dialogTitle.textContent = item.name;
    requiredElements.dialogDetail.textContent = item.detail;
    requiredElements.dialogCredit.href = item.creditUrl;
    requiredElements.dialogCredit.textContent = `Fotoğraf kaynağı: ${item.credit} ↗`;
    requiredElements.dialogContact.href = `https://wa.me/905364817398?text=${encodeURIComponent(`${collection.title} galerisi / ${item.name} fotoğrafı hakkında bilgi almak istiyorum.`)}`;
    requiredElements.dialog.showModal();
  }

  requiredElements.grid.replaceChildren(...collection.items.map(createPhotoCard));
  requiredElements.dialogClose.addEventListener("click", () => requiredElements.dialog.close());
  requiredElements.dialog.addEventListener("click", (event) => {
    if (event.target === requiredElements.dialog) requiredElements.dialog.close();
  });
})();
