(function () {
  const PHONE_DATA = [
    {
      id: "samsung-a15-4g",
      name: "Samsung Galaxy A15 (4G)",
      brand: "Samsung",
      priceNum: 44999,
      priceLabel: "Rs. 44,999 (Est. Box)",
      bracket: "30k - 50k",
      processor: "MediaTek Helio",
      chipsetText: "MediaTek Helio G99",
      ramStorage: "6GB / 128GB",
      camera: "50MP Triple",
      ptaStatus: "PTA Approved",
      updated: "Dec 2026"
    },
    {
      id: "infinix-hot-40i",
      name: "Infinix Hot 40i",
      brand: "Infinix",
      priceNum: 27999,
      priceLabel: "Rs. 27,999 (Est. Box)",
      bracket: "Under 30k",
      processor: "Unisoc",
      chipsetText: "Unisoc T606",
      ramStorage: "8GB / 128GB",
      camera: "50MP Dual",
      ptaStatus: "PTA Approved",
      updated: "Dec 2026"
    },
    {
      id: "itel-a70",
      name: "itel A70",
      brand: "itel",
      priceNum: 14999,
      priceLabel: "Rs. 14,999 (Est. Box)",
      bracket: "Under 15k",
      processor: "Unisoc",
      chipsetText: "Unisoc T603",
      ramStorage: "4GB / 128GB",
      camera: "13MP Main",
      ptaStatus: "PTA Approved",
      updated: "Dec 2026"
    },
    {
      id: "google-pixel-6a-kit",
      name: "Google Pixel 6a (Kit / Used)",
      brand: "Google",
      priceNum: 62000,
      priceLabel: "Rs. 54,000 – 68,000 (Kit)",
      bracket: "50k - 100k",
      processor: "Google Tensor",
      chipsetText: "Google Tensor",
      ramStorage: "6GB / 128GB",
      camera: "12.2MP Dual (OIS)",
      ptaStatus: "Used / Kit Market",
      updated: "Dec 2026"
    },
    {
      id: "xiaomi-redmi-13c",
      name: "Xiaomi Redmi 13C",
      brand: "Xiaomi",
      priceNum: 32999,
      priceLabel: "Rs. 32,999 (Est. Box)",
      bracket: "30k - 50k",
      processor: "MediaTek Helio",
      chipsetText: "MediaTek Helio G85",
      ramStorage: "6GB / 128GB",
      camera: "50MP Main",
      ptaStatus: "PTA Approved",
      updated: "Dec 2026"
    }
  ];

  const state = {
    search: "",
    quickMaxPrice: null,
    brands: new Set(),
    brackets: new Set(),
    processors: new Set()
  };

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

  function matchesQuickPrice(phone) {
    if (!state.quickMaxPrice) return true;
    return phone.priceNum <= state.quickMaxPrice;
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
          phone.processor.toLowerCase().includes(proc) || phone.chipsetText.toLowerCase().includes(proc)
      );
      if (!pMatch) return false;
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
        phone.ptaStatus.toLowerCase().includes(q);
      return textMatch && matchesQuickPrice(phone) && matchesDrawerFilters(phone);
    });

    if (filtered.length === 0) {
      container.innerHTML =
        '<div style="padding:18px;border:1px solid #d5dde8;border-radius:10px;background:#ffffff;">' +
        "<strong>No matching phones found.</strong> Try resetting filters or searching another model." +
        "</div>";
      return;
    }

    container.innerHTML = filtered
      .map(
        (p) =>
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
          p.priceLabel +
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
      )
      .join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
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

    document.addEventListener("click", function (e) {
      const backdrop = getBackdrop();
      if (backdrop && e.target === backdrop) {
        setDrawerOpen(false);
        return;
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
          const drawer = getDrawer();
          const isCurrentlyOpen =
            drawer &&
            (drawer.classList.contains("open") ||
              drawer.classList.contains("active") ||
              drawer.classList.contains("is-open"));
          setDrawerOpen(!isCurrentlyOpen);
          return;
        }
      }

      const closeTrigger = e.target.closest(
        "#closeFilterBtn, [data-close-filters], .close-drawer"
      );
      if (closeTrigger) {
        e.preventDefault();
        setDrawerOpen(false);
        return;
      }

      const pill = e.target.closest(".pill");
      if (pill) {
        const drawer = pill.closest("#filterDrawer, .filter-drawer, .filters-drawer");
        if (drawer) {
          pill.classList.toggle("active");
        } else {
          const txt = (pill.textContent || "").toLowerCase();
          document.querySelectorAll("button.pill, a.pill").forEach((el) => {
            if (!el.closest("#filterDrawer, .filter-drawer, .filters-drawer")) {
              el.classList.remove("active");
            }
          });
          if (txt.includes("all")) {
            state.quickMaxPrice = null;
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
          }
          renderPhones();
        }
      }

      const applyBtn = e.target.closest("#applyFiltersBtn, button");
      if (applyBtn && (applyBtn.textContent || "").trim().toLowerCase() === "apply filters") {
        state.brands.clear();
        state.brackets.clear();
        state.processors.clear();

        document
          .querySelectorAll("#filterDrawer .pill.active, .filter-drawer .pill.active, .filters-drawer .pill.active")
          .forEach((activePill) => {
            const val = (activePill.textContent || "").trim().toLowerCase();
            const sectionText = (activePill.closest("div, section")?.textContent || "").toLowerCase();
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
                "huawei"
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
            } else if (val) {
              state.processors.add(val);
            } else if (sectionText.includes("processor")) {
              state.processors.add(val);
            }
          });

        renderPhones();
        setDrawerOpen(false);
      }

      const resetBtn = e.target.closest("#resetFiltersBtn, button");
      if (resetBtn && (resetBtn.textContent || "").trim().toLowerCase() === "reset") {
        document
          .querySelectorAll("#filterDrawer .pill.active, .filter-drawer .pill.active, .filters-drawer .pill.active")
          .forEach((el) => el.classList.remove("active"));
        state.brands.clear();
        state.brackets.clear();
        state.processors.clear();
        state.quickMaxPrice = null;
        state.search = "";
        if (searchInput) searchInput.value = "";
        renderPhones();
      }
    });

    renderPhones();
  });
})();
