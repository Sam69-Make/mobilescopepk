(function () {
  const PHONE_DATA = Array.isArray(window.MOBILESCOPE_PHONES) ? window.MOBILESCOPE_PHONES : [];

  const state = {
    viewTab: "prices",
    search: "",
    quickMaxPrice: null,
    quickTag: null,
    keypadOnly: false,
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

  function isKeypadPhone(phone) {
    const combined = [
      phone.name,
      phone.brand,
      phone.ramStorage,
      phone.chipsetText,
      phone.camera,
      phone.status
    ]
      .join(" ")
      .toLowerCase();

    return (
      combined.includes("keypad") ||
      combined.includes("feature") ||
      combined.includes("vga") ||
      combined.includes("without camera") ||
      (Number(phone.priceNum || 0) > 0 && Number(phone.priceNum) <= 9500)
    );
  }

  function getPhoneBadge(phone) {
    const statusText = String(phone.status || "").toLowerCase();
    const updatedText = String(phone.updated || "").toLowerCase();

    if (
      Boolean(phone.isComingSoon) ||
      statusText.includes("coming") ||
      statusText.includes("expected")
    ) {
      return { label: "EXPECTED", cssClass: "ms-badge-expected" };
    }

    if (Boolean(phone.isLatest)) {
      return { label: "LATEST", cssClass: "ms-badge-latest" };
    }

    if (
      statusText.includes("new") ||
      updatedText.includes("dec 2026") ||
      updatedText.includes("nov 2026")
    ) {
      return { label: "NEW", cssClass: "ms-badge-new" };
    }

    if (
      statusText.includes("old") ||
      updatedText.includes("2023") ||
      updatedText.includes("2024")
    ) {
      return { label: "OLD", cssClass: "ms-badge-old" };
    }

    return { label: "NEW", cssClass: "ms-badge-new" };
  }

  function escapeAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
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
    return Number(phone.priceNum || 0) <= state.quickMaxPrice;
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

    if (state.quickTag === "flagship") {
      return Number(phone.priceNum || 0) >= 120000;
    }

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
    if (state.keypadOnly && !isKeypadPhone(phone)) {
      return false;
    }
    if (state.brands.size > 0 && !state.brands.has(String(phone.brand || "").toLowerCase())) {
      return false;
    }
    if (state.brackets.size > 0) {
      const priceVal = Number(phone.priceNum || 0);
      const bMatch = Array.from(state.brackets).some((b) => {
        if (b.includes("under 10k") || b.includes("under 10,000")) return priceVal <= 10000;
        if (b.includes("under 15k") || b.includes("under 15,000")) return priceVal <= 15000;
        if (b.includes("15k - 30k") || b.includes("under 30")) return priceVal <= 30000;
        if (b.includes("30k - 50k") || b.includes("under 50")) return priceVal > 30000 && priceVal <= 50000;
        if (b.includes("50k - 100k") || b.includes("under 100")) return priceVal > 50000 && priceVal <= 100000;
        if (b.includes("above 100k")) return priceVal > 100000;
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
        String(phone.name || "").toLowerCase().includes(q) ||
        String(phone.brand || "").toLowerCase().includes(q) ||
        String(phone.chipsetText || "").toLowerCase().includes(q) ||
        String(phone.camera || "").toLowerCase().includes(q) ||
        String(phone.ptaStatus || "").toLowerCase().includes(q);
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
        '<div style="grid-column:1/-1;padding:18px;border:1px solid #d5dde8;border-radius:12px;background:#ffffff;">' +
        "<strong>No matching phones found.</strong> Try switching tabs, resetting filters, or searching another model." +
        "</div>";
      return;
    }

    container.innerHTML = filtered
      .map((p) => {
        const badge = getPhoneBadge(p);
        const displayPrice =
          state.viewTab === "coming-soon" && !p.priceNum
            ? "Expected / Price TBA"
            : p.priceLabel || "Price on Verification";

        const imgHtml = p.image
          ? `<img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}" loading="lazy" onerror="this.outerHTML='<div class=\\'ms-card-img-fallback\\'>${escapeAttr(p.brand)}<span>Image Coming Soon</span></div>';" />`
          : `<div class="ms-card-img-fallback">${escapeAttr(p.brand)}<span>${escapeAttr(p.name)}</span></div>`;

        const shortSpecs = [
          p.ramStorage || "Variant TBA",
          p.chipsetText || "Chipset TBA",
          p.camera || "Camera TBA",
          p.battery || ""
        ]
          .filter(Boolean)
          .join(" • ");

        const detailUrl = `phone.html?model=${encodeURIComponent(p.id)}`;

        return (
          `<article class="ms-showcase-card">` +
          `<span class="ms-status-badge ${badge.cssClass}">${badge.label}</span>` +
          `<div class="ms-card-img-box"><a href="${detailUrl}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${imgHtml}</a></div>` +
          `<h3 class="ms-card-title"><a href="${detailUrl}">${escapeAttr(p.name)}</a></h3>` +
          `<div class="ms-price-row">` +
          `<span class="ms-card-price">${escapeAttr(displayPrice)}</span>` +
          `<span class="ms-pta-tag">${escapeAttr(p.ptaStatus || "PTA Info")}</span>` +
          `</div>` +
          `<div class="ms-short-specs">${escapeAttr(shortSpecs)}</div>` +
          `<div class="ms-card-actions">` +
          `<a href="${detailUrl}" class="ms-btn-specs">View Specs &amp; Gallery</a>` +
          `<a href="compare/index.html" class="ms-btn-compare">Compare</a>` +
          `</div>` +
          `</article>`
        );
      })
      .join("");
  }

  function renderPriceLists() {
    const latestBody = document.getElementById("latestModelsPriceBody");
    const comingSoonBody = document.getElementById("comingSoonPriceBody");

    if (latestBody) {
      const latestModels = PHONE_DATA.filter((p) => Boolean(p.isLatest) && !Boolean(p.isComingSoon)).slice(0, 10);
      const sourceList = latestModels.length > 0 ? latestModels : PHONE_DATA.filter((p) => !Boolean(p.isComingSoon)).slice(0, 10);

      if (sourceList.length === 0) {
        latestBody.innerHTML = '<tr><td colspan="2">Verified models will appear here.</td></tr>';
      } else {
        latestBody.innerHTML = sourceList
          .map((p) => {
            const url = `phone.html?model=${encodeURIComponent(p.id)}`;
            return (
              `<tr>` +
              `<td><a href="${url}">${escapeAttr(p.name)}</a></td>` +
              `<td class="ms-list-price-val">${escapeAttr(p.priceLabel || "TBA")}</td>` +
              `</tr>`
            );
          })
          .join("");
      }
    }

    if (comingSoonBody) {
      const comingList = PHONE_DATA.filter(
        (p) => Boolean(p.isComingSoon) || String(p.status || "").toLowerCase().includes("coming")
      ).slice(0, 10);

      if (comingList.length === 0) {
        comingSoonBody.innerHTML = '<tr><td colspan="2">Upcoming models will appear here as verified.</td></tr>';
      } else {
        comingSoonBody.innerHTML = comingList
          .map((p) => {
            const url = `phone.html?model=${encodeURIComponent(p.id)}`;
            const priceText = p.priceLabel || "Expected Price TBA";
            return (
              `<tr>` +
              `<td><a href="${url}">${escapeAttr(p.name)}</a></td>` +
              `<td class="ms-list-price-val">${escapeAttr(priceText)}</td>` +
              `</tr>`
            );
          })
          .join("");
      }
    }
  }

  function renderFallbackNewsWithPics() {
    const newsContainer = document.getElementById("trendingNewsCards");
    if (!newsContainer) return;

    const sampleItems = [
      {
        title: "Latest Smartphone Launches & Pakistan Price Updates",
        meta: "Mobile News • Dec 2026",
        href: "updates.html",
        badge: "MOBILE NEWS"
      },
      {
        title: "PTA Tax, DIRBS Check & Used/Kit Phone Buying Tips",
        meta: "PTA & IMEI Guide",
        href: "pta-imei.html",
        badge: "PTA GUIDE"
      },
      {
        title: "Jazz, Zong, Ufone & Telenor SIM Codes + 4G APN Fix",
        meta: "Network & SIM Hub",
        href: "sim-packages.html",
        badge: "SIM & APN"
      },
      {
        title: "Fix Slow Charging, Phone Hang & Battery Drain Easily",
        meta: "Troubleshooting Hub",
        href: "troubleshooting.html",
        badge: "TECH TIPS"
      }
    ];

    setTimeout(() => {
      if (newsContainer.children.length === 0) {
        newsContainer.innerHTML = sampleItems
          .map(
            (item) =>
              `<article class="ms-news-media-card">` +
              `<div class="ms-news-media-thumb">${escapeAttr(item.badge)}</div>` +
              `<div class="ms-news-media-body">` +
              `<h3 class="ms-news-media-title"><a href="${item.href}">${escapeAttr(item.title)}</a></h3>` +
              `<div class="ms-news-media-meta">${escapeAttr(item.meta)}</div>` +
              `</div>` +
              `</article>`
          )
          .join("");
      }
    }, 120);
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
    const brandNavLink = e.target.closest("#navSearchByBrand");
    if (brandNavLink) {
      e.preventDefault();
      bindDrawerPills();
      setDrawerOpen(true);
      return;
    }

    const keypadNavLink = e.target.closest("#navKeypadPhones");
    if (keypadNavLink) {
      e.preventDefault();
      state.keypadOnly = !state.keypadOnly;
      renderPhones();
      const catEl = document.getElementById("catalogSection");
      if (catEl) catEl.scrollIntoView({ behavior: "smooth" });
      return;
    }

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
      state.keypadOnly = false;

      if (txt.includes("all")) {
        pill.classList.add("active");
      } else if (txt.includes("20k") || txt.includes("20,000")) {
        state.quickMaxPrice = 20000;
        pill.classList.add("active");
      } else if (txt.includes("35k") || txt.includes("35,000")) {
        state.quickMaxPrice = 35000;
        pill.classList.add("active");
      } else if (txt.includes("10,000")) {
        state.quickMaxPrice = 10000;
        pill.classList.add("active");
      } else if (txt.includes("15,000")) {
        state.quickMaxPrice = 15000;
        pill.classList.add("active");
      } else if (txt.includes("30k") || txt.includes("30,000")) {
        state.quickMaxPrice = 30000;
        pill.classList.add("active");
      } else if (txt.includes("50k") || txt.includes("50,000")) {
        state.quickMaxPrice = 50000;
        pill.classList.add("active");
      } else if (txt.includes("70k") || txt.includes("70,000")) {
        state.quickMaxPrice = 70000;
        pill.classList.add("active");
      } else if (txt.includes("100k") || txt.includes("100,000")) {
        state.quickMaxPrice = 100000;
        pill.classList.add("active");
      } else if (txt.includes("flagship")) {
        state.quickTag = "flagship";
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
      state.keypadOnly = false;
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
    renderPriceLists();
    renderFallbackNewsWithPics();
  });
})();
