(function () {
  const PHONE_DATA = Array.isArray(window.MOBILESCOPE_PHONES) ? window.MOBILESCOPE_PHONES : [];

  const state = {
    viewTab: "prices",
    search: "",
    quickMaxPrice: null,
    quickTag: null,
    brands: new Set(),
    brackets: new Set(),
    processors: new Set(),
    cameras: new Set()
  };

  function injectMobileTouchStyles() {
    if (document.getElementById("mobilescope-touch-fix")) return;
    const style = document.createElement("style");
    style.id = "mobilescope-touch-fix";
    style.textContent =
      ".pill, .filter-drawer button, .close-drawer, #applyFiltersBtn, #resetFiltersBtn {" +
      "  touch-action: manipulation;" +
      "  -webkit-tap-highlight-color: transparent;" +
      "  user-select: none;" +
      "}" +
      ".filter-drawer, .drawer-body {" +
      "  -webkit-overflow-scrolling: touch;" +
      "}";
    document.head.appendChild(style);
  }

  function getDrawer() {
    return (
      document.getElementById("filterDrawer") ||
      document.getElementById("advancedFilterDrawer") ||
      document.querySelector(".filter-drawer, .filters-drawer, [data-filter-drawer]")
    );
  }

  function getBackdrop() {
    return (
      document.getElementById("filterBackdrop") ||
      document.querySelector(".filter-backdrop, .drawer-backdrop")
    );
  }

  function isDrawerOpen() {
    const drawer = getDrawer();
    if (!drawer) return false;
    return (
      drawer.classList.contains("open") ||
      drawer.classList.contains("active") ||
      drawer.classList.contains("is-open") ||
      drawer.getAttribute("aria-hidden") === "false"
    );
  }

  function setDrawerOpen(isOpen) {
    const drawer = getDrawer();
    const backdrop = getBackdrop();
    if (!drawer) return;

    drawer.classList.toggle("open", isOpen);
    drawer.classList.toggle("active", isOpen);
    drawer.classList.toggle("is-open", isOpen);
    drawer.setAttribute("aria-hidden", String(!isOpen));

    if (backdrop) {
      backdrop.classList.toggle("open", isOpen);
      backdrop.classList.toggle("active", isOpen);
    }
  }

  function extractMaxMp(cameraText) {
    const matches = String(cameraText || "").match(/(\d+)\s*MP/gi);
    if (!matches) return 0;
    let maxMp = 0;
    for (const m of matches) {
      const num = parseInt(m, 10);
      if (!Number.isNaN(num) && num > maxMp) maxMp = num;
    }
    return maxMp;
  }

  function matchesCameraFilter(cameraText, reqFilter) {
    const camLower = String(cameraText || "").toLowerCase().trim();
    const reqLower = String(reqFilter || "").toLowerCase().trim();
    const phoneMp = extractMaxMp(cameraText);

    if (reqLower === "without camera" || reqLower === "no camera") {
      return (
        phoneMp === 0 &&
        (camLower.includes("without camera") ||
          camLower.includes("no camera") ||
          camLower === "none" ||
          camLower === "n/a")
      );
    }

    if (reqLower.includes("vga")) {
      const isVga = camLower.includes("vga") || camLower.includes("qcif") || camLower.includes("cif");
      const isLowMp = phoneMp > 0 && phoneMp <= 2;
      return isVga || isLowMp;
    }

    const minMp = parseInt(reqLower, 10);
    if (!Number.isNaN(minMp)) {
      if (reqLower.includes("+")) {
        return phoneMp >= minMp;
      }
      return phoneMp === minMp;
    }

    return camLower.includes(reqLower);
  }

  function matchesViewTab(phone) {
    if (state.viewTab === "latest") {
      return Boolean(phone.isLatest);
    }
    if (state.viewTab === "coming-soon") {
      return (
        Boolean(phone.isComingSoon) ||
        String(phone.status || "").toLowerCase().includes("coming")
      );
    }
    return !Boolean(phone.isComingSoon);
  }

  function matchesQuickPrice(phone) {
    if (!state.quickMaxPrice) return true;
    return phone.priceNum <= state.quickMaxPrice;
  }

  function matchesQuickTag(phone) {
    if (!state.quickTag) return true;

    const pta = String(phone.ptaStatus || "").toLowerCase();
    const priceLbl = String(phone.priceLabel || "").toLowerCase();
    const name = String(phone.name || "").toLowerCase();
    const chip = String(phone.chipsetText || "").toLowerCase();
    const proc = String(phone.processor || "").toLowerCase();
    const net = String(phone.network || "").toLowerCase();
    const esimFlag = Boolean(phone.esim);

    if (state.quickTag === "pta") {
      return pta.includes("pta") || pta.includes("approved");
    }

    if (state.quickTag === "kit") {
      return (
        pta.includes("kit") ||
        pta.includes("used") ||
        pta.includes("refurb") ||
        priceLbl.includes("kit") ||
        priceLbl.includes("used") ||
        name.includes("kit") ||
        name.includes("used")
      );
    }

    if (state.quickTag === "5g-esim") {
      return (
        esimFlag ||
        net.includes("5g") ||
        name.includes("5g") ||
        chip.includes("5g") ||
        chip.includes("dimensity") ||
        proc.includes("dimensity")
      );
    }

    return true;
  }

  function matchesDrawerFilters(phone) {
    if (state.brands.size > 0 && !state.brands.has(phone.brand.toLowerCase())) {
      return false;
    }
    if (state.brackets.size > 0) {
      const bMatch = Array.from(state.brackets).some((b) => {
        if (b.includes("under 10k") || b.includes("under 10,000")) return phone.priceNum <= 10000;
        if (b.includes("under 15k") || b.includes("under 15,000")) return phone.priceNum <= 15000;
        if (b.includes("15k - 30k") || b.includes("under 30")) return phone.priceNum <= 30000;
        if (b.includes("30k - 50k") || b.includes("under 50")) return phone.priceNum > 30000 && phone.priceNum <= 50000;
        if (b.includes("50k - 100k") || b.includes("under 100")) return phone.priceNum > 50000 && phone.priceNum <= 100000;
        if (b.includes("above 100k")) return phone.priceNum > 100000;
        return true;
      });
      if (!bMatch) return false;
    }
    if (state.processors.size > 0) {
      const pMatch = Array.from(state.processors).some(
        (proc) =>
          String(phone.processor || "").toLowerCase().includes(proc) ||
          String(phone.chipsetText || "").toLowerCase().includes(proc)
      );
      if (!pMatch) return false;
    }
    if (state.cameras.size > 0) {
      const cMatch = Array.from(state.cameras).some((req) => matchesCameraFilter(phone.camera, req));
      if (!cMatch) return false;
    }
    return true;
  }

  function renderPhones() {
    const container = document.getElementById("verifiedPhoneCards");
    if (!container) return;

    const q = state.search.trim().toLowerCase();
    const filtered = PHONE_DATA.filter((phone) => {
      const textMatch =
        !q ||
        phone.name.toLowerCase().includes(q) ||
        phone.brand.toLowerCase().includes(q) ||
        phone.chipsetText.toLowerCase().includes(q) ||
        phone.camera.toLowerCase().includes(q) ||
        phone.ptaStatus.toLowerCase().includes(q);
      return (
        textMatch &&
        matchesViewTab(phone) &&
        matchesQuickPrice(phone) &&
        matchesQuickTag(phone) &&
        matchesDrawerFilters(phone)
      );
    });

    if (filtered.length === 0) {
      container.innerHTML =
        '<div style="padding:18px;border:1px solid #d5dde8;border-radius:10px;background:#ffffff;">' +
        "<strong>No matching phones found.</strong> Try switching tabs, resetting filters, or searching another model." +
        "</div>";
      return;
    }

    container.innerHTML = filtered
      .map((p) => {
        const displayPrice =
          state.viewTab === "coming-soon" && !p.priceNum
            ? "Expected / Price TBA"
            : p.priceLabel || "Price on Verification";

        return (
          '<article class="phone-result-card" style="border:1px solid #d5dde8;border-radius:10px;padding:14px;background:#ffffff;display:flex;flex-direction:column;gap:8px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
          '<h3 style="margin:0;font-size:16px;color:#0b1f3a;">' +
          '<a href="phone.html?model=' +
          encodeURIComponent(p.id) +
          '" style="text-decoration:none;color:#0b1f3a;">' +
          p.name +
          "</a></h3>" +
          '<span style="font-size:12px;font-weight:700;background:#e6eef8;color:#0b1f3a;padding:3px 8px;border-radius:999px;">' +
          p.ptaStatus +
          "</span></div>" +
          '<div style="font-size:15px;font-weight:700;color:#0b1f3a;">' +
          displayPrice +
          "</div>" +
          '<div style="font-size:13px;color:#3c5068;">' +
          p.chipsetText +
          " • " +
          p.ramStorage +
          " • " +
          p.camera +
          "</div>" +
          '<div style="font-size:12px;color:#5a6e85;">Last verified: ' +
          p.updated +
          "</div>" +
          '<div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;">' +
          '<a href="phone.html?model=' +
          encodeURIComponent(p.id) +
          '" style="padding:6px 12px;border-radius:7px;background:#0b1f3a;color:#ffffff;text-decoration:none;font-size:12.5px;font-weight:600;">Specs &amp; Gallery</a>' +
          '<a href="compare/index.html" style="padding:6px 12px;border-radius:7px;border:1px solid #0b1f3a;color:#0b1f3a;text-decoration:none;font-size:12.5px;font-weight:600;">Compare</a>' +
          "</div></article>"
        );
      })
      .join("");
  }

  function toggleDrawerPill(pill) {
    if (!pill) return;
    const now = Date.now();
    const lastToggle = Number(pill.dataset.lastToggle || 0);
    if (now - lastToggle < 250) return;
    pill.dataset.lastToggle = String(now);
    pill.classList.toggle("active");
  }

  function bindDrawerPills() {
    const drawer = getDrawer();
    if (!drawer) return;

    drawer.querySelectorAll(".pill").forEach((pill) => {
      if (pill.dataset.boundToggle === "1") return;
      pill.dataset.boundToggle = "1";

      let startX = 0;
      let startY = 0;
      let moved = false;

      pill.addEventListener(
        "touchstart",
        function (e) {
          if (!e.touches || !e.touches[0]) return;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
          moved = false;
        },
        { passive: true }
      );

      pill.addEventListener(
        "touchmove",
        function (e) {
          if (!e.touches || !e.touches[0]) return;
          const dx = Math.abs(e.touches[0].clientX - startX);
          const dy = Math.abs(e.touches[0].clientY - startY);
          if (dx > 10 || dy > 10) moved = true;
        },
        { passive: true }
      );

      pill.addEventListener("touchend", function (e) {
        if (moved) return;
        e.preventDefault();
        toggleDrawerPill(pill);
      });

      pill.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggleDrawerPill(pill);
      });
    });
  }

  function handleActionClick(e) {
    const viewTabBtn = e.target.closest("[data-view-tab]");
    if (viewTabBtn) {
      e.preventDefault();
      const selectedTab = viewTabBtn.getAttribute("data-view-tab") || "prices";
      state.viewTab = selectedTab;

      document.querySelectorAll("[data-view-tab]").forEach((btn) => {
        btn.classList.toggle("active", btn === viewTabBtn);
      });

      renderPhones();
      return;
    }

    const backdrop = getBackdrop();
    if (backdrop && e.target === backdrop) {
      setDrawerOpen(false);
      return;
    }

    const closeTrigger = e.target.closest(
      "#closeFilterBtn, [data-close-filters], .close-drawer, button, a"
    );
    if (closeTrigger) {
      const txt = (closeTrigger.textContent || "").trim().toLowerCase();
      const isCloseBtn =
        closeTrigger.id === "closeFilterBtn" ||
        closeTrigger.hasAttribute("data-close-filters") ||
        closeTrigger.classList.contains("close-drawer") ||
        txt === "close" ||
        txt === "×" ||
        txt === "&times;";

      if (isCloseBtn) {
        e.preventDefault();
        e.stopPropagation();
        setDrawerOpen(false);
        return;
      }
    }

    const openTrigger = e.target.closest(
      "#openFilterBtn, #advancedFiltersBtn, [data-open-filters], button, a"
    );
    if (openTrigger) {
      const txt = (openTrigger.textContent || "").trim().toLowerCase();
      const isFilterToggle =
        openTrigger.id === "openFilterBtn" ||
        openTrigger.id === "advancedFiltersBtn" ||
        openTrigger.hasAttribute("data-open-filters") ||
        txt.includes("advanced filter") ||
        txt === "filters";

      if (isFilterToggle) {
        e.preventDefault();
        bindDrawerPills();
        setDrawerOpen(!isDrawerOpen());
        return;
      }
    }

    const pill = e.target.closest(".pill");
    if (pill && !pill.closest("#filterDrawer, .filter-drawer, .filters-drawer")) {
      e.preventDefault();
      const txt = (pill.textContent || "").toLowerCase();
      document.querySelectorAll("button.pill, a.pill").forEach((el) => {
        if (!el.closest("#filterDrawer, .filter-drawer, .filters-drawer") && !el.hasAttribute("data-view-tab")) {
          el.classList.remove("active");
        }
      });

      state.quickMaxPrice = null;
      state.quickTag = null;

      if (txt.includes("all")) {
        pill.classList.add("active");
      } else if (txt.includes("10,000")) {
        state.quickMaxPrice = 10000;
        pill.classList.add("active");
      } else if (txt.includes("15,000")) {
        state.quickMaxPrice = 15000;
        pill.classList.add("active");
      } else if (txt.includes("30,000")) {
        state.quickMaxPrice = 30000;
        pill.classList.add("active");
      } else if (txt.includes("50,000")) {
        state.quickMaxPrice = 50000;
        pill.classList.add("active");
      } else if (txt.includes("100,000")) {
        state.quickMaxPrice = 100000;
        pill.classList.add("active");
      } else if (txt.includes("pta approved")) {
        state.quickTag = "pta";
        pill.classList.add("active");
      } else if (txt.includes("used") || txt.includes("kit")) {
        state.quickTag = "kit";
        pill.classList.add("active");
      } else if (txt.includes("5g") || txt.includes("esim")) {
        state.quickTag = "5g-esim";
        pill.classList.add("active");
      }

      renderPhones();
      return;
    }

    const applyBtn = e.target.closest("#applyFiltersBtn, button");
    if (applyBtn && (applyBtn.textContent || "").trim().toLowerCase() === "apply filters") {
      e.preventDefault();
      state.brands.clear();
      state.brackets.clear();
      state.processors.clear();
      state.cameras.clear();

      document
        .querySelectorAll("#filterDrawer .pill.active, .filter-drawer .pill.active, .filters-drawer .pill.active")
        .forEach((activePill) => {
          const val = (activePill.textContent || "").trim().toLowerCase();
          if (
            [
              "samsung",
              "vivo",
              "tecno",
              "nokia",
              "vgotel",
              "apple",
              "oppo",
              "itel",
              "sony",
              "qmobile",
              "google",
              "realme",
              "sparx",
              "zte",
              "xiaomi",
              "infinix",
              "oneplus",
              "honor",
              "dcode",
              "huawei",
              "motorola",
              "nothing"
            ].includes(val)
          ) {
            state.brands.add(val);
          } else if (
            val.includes("10k") ||
            val.includes("15k") ||
            val.includes("30k") ||
            val.includes("50k") ||
            val.includes("100k")
          ) {
            state.brackets.add(val);
          } else if (
            val.includes("mp") ||
            val.includes("vga") ||
            val.includes("without camera") ||
            val.includes("no camera")
          ) {
            state.cameras.add(val);
          } else if (val) {
            state.processors.add(val);
          }
        });

      renderPhones();
      setDrawerOpen(false);
      return;
    }

    const resetBtn = e.target.closest("#resetFiltersBtn, button");
    if (resetBtn && (resetBtn.textContent || "").trim().toLowerCase() === "reset") {
      e.preventDefault();
      document
        .querySelectorAll("#filterDrawer .pill.active, .filter-drawer .pill.active, .filters-drawer .pill.active")
        .forEach((el) => el.classList.remove("active"));
      state.brands.clear();
      state.brackets.clear();
      state.processors.clear();
      state.cameras.clear();
      state.quickMaxPrice = null;
      state.quickTag = null;
      state.viewTab = "prices";
      document.querySelectorAll("[data-view-tab]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-view-tab") === "prices");
      });
      state.search = "";
      const searchInput = document.querySelector('input[type="search"], input[placeholder*="Search"]');
      if (searchInput) searchInput.value = "";
      renderPhones();
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    injectMobileTouchStyles();
    bindDrawerPills();

    const searchInput = document.querySelector('input[type="search"], input[placeholder*="Search"]');
    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        state.search = e.target.value || "";
        renderPhones();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("click", handleActionClick);

    renderPhones();
  });
})();
(function () {
  const phones = window.MOBILESCOPE_PHONES || [];
  const grid = document.getElementById("phonesDisplayGrid");
  const titleEl = document.getElementById("activeSectionTitle");
  const countEl = document.getElementById("modelCountLabel");
  const searchInput = document.getElementById("phoneSearch");
  const tabButtons = document.querySelectorAll(".tab-btn");

  let currentTab = "prices";
  let searchText = "";

  const tabTitles = {
    "prices": "Samsung Mobile Prices in Pakistan",
    "latest": "Latest Samsung Phones Price in Pakistan",
    "coming-soon": "Coming Soon Samsung Phones Price in Pakistan"
  };

  function getFilteredPhones() {
    const q = searchText.trim().toLowerCase();

    return phones.filter((phone) => {
      let matchesTab = true;
      if (currentTab === "latest") {
        matchesTab = Boolean(phone.isLatest);
      } else if (currentTab === "coming-soon") {
        matchesTab = Boolean(phone.isComingSoon);
      }

      const matchesSearch =
        !q ||
        phone.name.toLowerCase().includes(q) ||
        phone.priceLabel.toLowerCase().includes(q);

      return matchesTab && matchesSearch;
    });
  }

  function renderDisplay() {
    if (!grid) return;
    const list = getFilteredPhones();

    if (titleEl) {
      titleEl.textContent = tabTitles[currentTab] || "Samsung Mobile Prices in Pakistan";
    }
    if (countEl) {
      countEl.textContent = `${list.length} Models`;
    }

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">Koi model nahi mila.</div>`;
      return;
    }

    grid.innerHTML = list
      .map((phone) => {
        const imgMarkup = phone.image
          ? `<img src="${phone.image}" alt="${phone.name}" loading="lazy" onerror="this.outerHTML='<div class=\\'wm-phone-placeholder\\'>${phone.brand}</div>';" />`
          : `<div class="wm-phone-placeholder">${phone.brand}</div>`;

        return `
          <article class="wm-phone-card" data-model="${phone.name.replace(/"/g, "&quot;")}">
            <div class="wm-phone-img-wrap">
              ${imgMarkup}
            </div>
            <div class="wm-phone-name">${phone.name}</div>
            <div class="wm-phone-price">${phone.priceLabel}</div>
          </article>
        `;
      })
      .join("");
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentTab = btn.dataset.tab;
      tabButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderDisplay();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchText = e.target.value;
      renderDisplay();
    });
  }

  if (grid) {
    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".wm-phone-card");
      if (!card) return;
      const modelName = card.dataset.model;
      console.log("Selected model:", modelName);
    });
  }

  renderDisplay();
})();
