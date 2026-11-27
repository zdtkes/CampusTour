// 依賴 data.js 與 i18n.js

function getSavedLang() {
  try {
    const saved = localStorage.getItem("campus_tour_lang");
    if (saved && I18N[saved]) return saved;
  } catch (e) {}
  return "zh";
}

function saveLang(lang) {
  try {
    localStorage.setItem("campus_tour_lang", lang);
  } catch (e) {}
}

const state = {
  lang: getSavedLang(),
  activeZone: "all",
  activeType: "all",
  search: "",
  selectedMapZone: ZONES[0].id
};

const els = {
  mapSchematic: document.getElementById("mapSchematic"),
  zonePreview: document.getElementById("zonePreview"),
  zoneTabs: document.getElementById("zoneTabs"),
  typeSelect: document.getElementById("typeSelect"),
  searchInput: document.getElementById("searchInput"),
  resultsMeta: document.getElementById("resultsMeta"),
  mediaGrid: document.getElementById("mediaGrid"),
  modal: document.getElementById("mediaModal"),
  modalTitle: document.getElementById("modalTitle"),
  modalMedia: document.getElementById("modalMedia"),
  modalMeta: document.getElementById("modalMeta"),
  modalDriveLink: document.getElementById("modalDriveLink"),
  modalClose: document.getElementById("modalClose")
};

function t() {
  return I18N[state.lang] || I18N.zh;
}

function getZoneById(id) {
  return ZONES.find((z) => z.id === id);
}

function zText(field) {
  if (!field) return "";
  return field[state.lang] || field.zh || "";
}

function applyTranslations() {
  const dict = t();
  document.documentElement.lang = dict.htmlLang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (typeof dict[key] === "string") {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (typeof dict[key] === "string") {
      el.innerHTML = dict[key];
    }
  });

  els.searchInput.placeholder = dict.searchPlaceholder;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });

  renderMapHotspots();
  renderZoneSidebar(state.selectedMapZone);
  renderZoneTabs();
  renderMediaGrid();
}

function renderMapHotspots() {
  const existing = els.mapSchematic.querySelectorAll(".hotspot");
  existing.forEach((node) => node.remove());

  ZONES.forEach((zone) => {
    const btn = document.createElement("button");
    btn.className = `hotspot ${state.selectedMapZone === zone.id ? "active" : ""}`;
    btn.style.left = `${zone.mapPos.x}%`;
    btn.style.top = `${zone.mapPos.y}%`;
    btn.style.setProperty("--zone-color", zone.color);
    btn.type = "button";
    btn.innerHTML = `<span class="hotspot-pulse"></span><span>${zone.icon} ${zText(zone.shortName)}</span>`;
    btn.addEventListener("click", () => {
      state.selectedMapZone = zone.id;
      renderMapHotspots();
      renderZoneSidebar(zone.id);
    });
    els.mapSchematic.appendChild(btn);
  });
}

function renderZoneSidebar(zoneId) {
  const dict = t();
  const zone = getZoneById(zoneId) || ZONES[0];
  const zoneItems = MEDIA_ITEMS.filter((item) => item.zone === zone.id);
  const images = zoneItems.filter((item) => item.type === "image");
  const videos = zoneItems.filter((item) => item.type === "video");
  const thumbs = images.slice(0, 3);

  els.zonePreview.innerHTML = `
    <div class="zone-preview-card">
      <h3><span>${zone.icon}</span><span>${zText(zone.name)}</span></h3>
      <p>${zText(zone.description)}</p>
      <p style="font-weight:600; color: var(--primary); font-size:0.88rem;">
        ${dict.zoneStats(images.length, videos.length)}
      </p>
      <div class="zone-mini-grid">
        ${thumbs
          .map(
            (item) => `
          <img src="${getThumbUrl(item.id, 400)}" alt="${item.name}" loading="lazy" data-open-id="${item.id}" />
        `
          )
          .join("")}
      </div>
      <button class="btn-primary" type="button" id="jumpToZoneBtn">
        ${dict.jumpToZone(zoneItems.length)}
      </button>
    </div>
  `;

  els.zonePreview.querySelectorAll("[data-open-id]").forEach((img) => {
    img.addEventListener("click", () => {
      const item = MEDIA_ITEMS.find((m) => m.id === img.dataset.openId);
      if (item) openModal(item);
    });
  });

  document.getElementById("jumpToZoneBtn")?.addEventListener("click", () => {
    state.activeZone = zone.id;
    renderZoneTabs();
    renderMediaGrid();
    document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
  });
}

function renderZoneTabs() {
  const dict = t();
  const allBtn = `
    <button class="tab-btn ${state.activeZone === "all" ? "active" : ""}" data-zone="all" type="button">
      ${dict.allTab(MEDIA_ITEMS.length)}
    </button>
  `;
  const zoneBtns = ZONES.map((z) => {
    const count = MEDIA_ITEMS.filter((m) => m.zone === z.id).length;
    return `
      <button class="tab-btn ${state.activeZone === z.id ? "active" : ""}" data-zone="${z.id}" type="button">
        ${z.icon} ${zText(z.shortName)} (${count})
      </button>
    `;
  }).join("");

  els.zoneTabs.innerHTML = allBtn + zoneBtns;
  els.zoneTabs.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeZone = btn.dataset.zone;
      renderZoneTabs();
      renderMediaGrid();
    });
  });
}

function getFilteredItems() {
  const q = state.search.trim().toLowerCase();
  return MEDIA_ITEMS.filter((item) => {
    if (state.activeZone !== "all" && item.zone !== state.activeZone) return false;
    if (state.activeType !== "all" && item.type !== state.activeType) return false;
    if (q && !item.name.toLowerCase().includes(q)) return false;
    return true;
  });
}

function renderMediaGrid() {
  const dict = t();
  const items = getFilteredItems();
  const imgCount = items.filter((i) => i.type === "image").length;
  const vidCount = items.filter((i) => i.type === "video").length;
  els.resultsMeta.textContent = dict.resultsMeta(items.length, imgCount, vidCount);

  if (items.length === 0) {
    els.mediaGrid.innerHTML = `<p style="color:var(--text-muted); padding:2rem 0;">${dict.emptyMsg}</p>`;
    return;
  }

  els.mediaGrid.innerHTML = items
    .map((item) => {
      const zone = getZoneById(item.zone);
      const isVideo = item.type === "video";
      return `
        <article class="media-card" data-id="${item.id}">
          <div class="thumb-wrap">
            <img src="${getThumbUrl(item.id, 600)}" alt="${item.name}" loading="lazy" />
            <span class="badge-type ${isVideo ? "video" : ""}">${isVideo ? dict.badgeVideo : dict.badgePhoto}</span>
            ${isVideo ? `<div class="play-overlay"><div class="play-circle">▶</div></div>` : ""}
          </div>
          <div class="card-body">
            <div class="card-title" title="${item.name}">${item.name}</div>
            <div class="card-meta">
              <span>${zone ? zText(zone.shortName) : ""}</span>
              <span>${item.size}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  els.mediaGrid.querySelectorAll(".media-card").forEach((card) => {
    card.addEventListener("click", () => {
      const item = MEDIA_ITEMS.find((m) => m.id === card.dataset.id);
      if (item) openModal(item);
    });
  });
}

function openModal(item) {
  const dict = t();
  const zone = getZoneById(item.zone);
  els.modalTitle.textContent = item.name;
  els.modalMeta.textContent = dict.modalMeta(zone ? zText(zone.name) : "", item.size, item.note);
  els.modalDriveLink.href = getViewUrl(item.id);

  if (item.type === "video") {
    els.modalMedia.innerHTML = `<iframe src="${getPreviewUrl(item.id)}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  } else {
    els.modalMedia.innerHTML = `<img src="${getThumbUrl(item.id, 1600)}" alt="${item.name}" />`;
  }

  els.modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  els.modal.classList.remove("open");
  els.modalMedia.innerHTML = "";
  document.body.style.overflow = "";
}

function init() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && I18N[nextLang]) {
        state.lang = nextLang;
        saveLang(nextLang);
        applyTranslations();
      }
    });
  });

  applyTranslations();

  els.typeSelect.addEventListener("change", (e) => {
    state.activeType = e.target.value;
    renderMediaGrid();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderMediaGrid();
  });

  els.modalClose.addEventListener("click", closeModal);
  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && els.modal.classList.contains("open")) {
      closeModal();
    }
  });
}

init();
