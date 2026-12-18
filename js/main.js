(function () {
  const RAW_PHONES = Array.isArray(window.MOBILESCOPE_PHONES) ? window.MOBILESCOPE_PHONES : [];
  const PHONE_DATA =
    typeof window.getPublicPhones === "function"
      ? window.getPublicPhones().filter((p) => p && p.isPublicReady !== false)
      : RAW_PHONES.filter((p) => p && p.isPublicReady !== false);

  const PAGE_SIZE = 48;

  const KNOWN_BRANDS = new Set([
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
    "google pixel",
    "realme",
    "sparx",
    "zte",
    "xiaomi",
    "infinix",
    "oneplus",
    "honor",
    "dcode",
    "huawei",
    "lenovo",
    "nothing",
    "telenor",
    "alcatel",
    "htc",
    "gright",
    "g'five",
    "gfive",
    "motorola"
  ]);

  const FAVORITES_KEY = "mobilescope_favorites_v1";
  const COMPARE_KEY = "mobilescope_compare_v1";
  const ACCOUNT_KEY = "mobilescope_account_v1";
  const LEADS_KEY = "mobilescope_leads_v1";
  const EMAIL_COLLECTOR_URL = "https://mobilescope-email-collector.miansameer11000.workers.dev";

  function escapeAttr(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function slugifyModel(val) {
    return String(val || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function getPhoneSlug(phone) {
    if (!phone) return "";
    return slugifyModel(phone.slug || phone.id || phone.name || "");
  }

  function getPhoneDetailUrl(phone) {
    const slug = getPhoneSlug(phone) || String(phone.id || "");
    return `phone.html?model=${encodeURIComponent(slug)}`;
  }

function getPhoneImageSrc(phone) {
    if (!phone) return "";
    const raw = typeof phone.image === "string" ? phone.image.trim() : "";
    if (raw && !/-\d+gb-\d+\.webp$/i.test(raw)) {
      return raw;
    }
    const baseSlug = slugifyModel(phone.slug || phone.name || phone.id || "")
      .replace(/-(?:\d+gb-)?\d{4,}$/i, "");
    return baseSlug ? `images/phones/${baseSlug}.webp` : "";
  }
  function parsePriceNumber(phone) {
    const direct = Number(phone && phone.priceNum);
    if (!Number.isNaN(direct) && direct > 0) return direct;

    const rawLabel = String((phone && (phone.priceLabel || phone.price)) || "");
    const match = rawLabel.match(/(\d[\d,]{2,})/);
    if (match) {
      const parsed = Number(match[1].replace(/,/g, ""));
      if (!Number.isNaN(parsed) && parsed > 0) return parsed;
    }
    return 0;
  }

  function formatPkrAndUsdt(phone, options = {}) {
    const pkrVal = parsePriceNumber(phone);
    const rawLabel = String((phone && phone.priceLabel) || "").trim();

    if (pkrVal > 0) {
      return `PKR ${pkrVal.toLocaleString("en-PK")}`;
    }

    if (options.comingSoonFallback) {
      return rawLabel && !/not confirmed/i.test(rawLabel) ? rawLabel : "Expected / Price TBA";
    }

    return rawLabel && !/not confirmed/i.test(rawLabel) ? rawLabel : "Price TBA";
  }

  function buildPhoneAltText(phone) {
    const parts = [phone.name];
    if (phone.ptaStatus && !/not confirmed/i.test(phone.ptaStatus)) {
      parts.push(phone.ptaStatus);
    }
    const priceText = formatPkrAndUsdt(phone);
    if (priceText && !/TBA|Not confirmed/i.test(priceText)) {
      parts.push(priceText);
    }
    parts.push("Price & Specs in Pakistan");
    return parts.join(" - ");
  }

  function isComingSoonPhone(phone) {
    return (
      Boolean(phone && phone.isComingSoon) ||
      String((phone && phone.status) || "").toLowerCase().includes("coming")
    );
  }

  function getPhoneBadge(phone) {
    if (isComingSoonPhone(phone)) {
      return { label: "Coming Soon", cssClass: "is-coming" };
    }
    if (phone && phone.isLatest) {
      return { label: "Latest", cssClass: "is-latest" };
    }
    return { label: "Listed", cssClass: "is-listed" };
  }

  const searchIndexMap = new WeakMap();
  function getSearchHaystack(phone) {
    if (!phone || typeof phone !== "object") return "";
    if (searchIndexMap.has(phone)) return searchIndexMap.get(phone);
    const text = [
      phone.name,
      phone.brand,
      phone.category,
      phone.deviceType,
      phone.ramStorage,
      phone.chipsetText,
      phone.processor,
      phone.camera,
      phone.battery,
      phone.display,
      phone.network,
      phone.os,
      phone.ptaStatus,
      phone.status,
      phone.priceLabel
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    searchIndexMap.set(phone, text);
    return text;
  }

  function loadIdList(storageKey) {
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = JSON.parse(raw || "[]");
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch (_) {
      return [];
    }
  }

  function saveIdList(storageKey, list) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(list.slice(0, 20)));
    } catch (_) {}
  }

  function loadAccountProfile() {
    try {
      const raw = localStorage.getItem(ACCOUNT_KEY);
      const parsed = JSON.parse(raw || "{}");
      return {
        name: typeof parsed.name === "string" && parsed.name.trim() ? parsed.name.trim() : "Guest User",
        email: typeof parsed.email === "string" ? parsed.email.trim() : "",
        city: typeof parsed.city === "string" && parsed.city.trim() ? parsed.city.trim() : "Pakistan",
        note: typeof parsed.note === "string" ? parsed.note : "",
        emailOptIn: Boolean(parsed.emailOptIn)
      };
    } catch (_) {
      return { name: "Guest User", email: "", city: "Pakistan", note: "", emailOptIn: false };
    }
  }

  function saveAccountProfile(profile) {
    const cleanProfile = {
      name: String(profile.name || "Guest User").trim() || "Guest User",
      email: String(profile.email || "").trim(),
      city: String(profile.city || "Pakistan").trim() || "Pakistan",
      note: String(profile.note || ""),
      emailOptIn: Boolean(profile.emailOptIn)
    };

    try {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(cleanProfile));

      if (cleanProfile.email) {
        const existingLeads = JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
        const list = Array.isArray(existingLeads) ? existingLeads : [];
        const filtered = list.filter((item) => item && item.email !== cleanProfile.email);
        filtered.unshift({
          name: cleanProfile.name,
          email: cleanProfile.email,
          city: cleanProfile.city,
          note: cleanProfile.note,
          emailOptIn: cleanProfile.emailOptIn,
          updatedAt: new Date().toISOString()
        });
        localStorage.setItem(LEADS_KEY, JSON.stringify(filtered.slice(0, 50)));
      }
    } catch (_) {}

    if (cleanProfile.email && cleanProfile.emailOptIn && EMAIL_COLLECTOR_URL) {
      fetch(EMAIL_COLLECTOR_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanProfile)
      }).catch(() => {});
    }
  }

  let favoriteIds = loadIdList(FAVORITES_KEY);
  let compareIds = loadIdList(COMPARE_KEY).slice(0, 3);
  let accountProfile = loadAccountProfile();

  const state = {
    viewTab: "prices",
    search: "",
    quickMaxPrice: null,
    quickTag: null,
    keypadOnly: false,
    favoritesOnly: false,
    visibleLimit: PAGE_SIZE,
    brands: new Set(),
    brackets: new Set(),
    processors: new Set(),
    cameras: new Set(),
    wmNetwork: null,
    wmPriceFilter: null,
    wmRamFilter: null,
    wmScreenFilter: null,
    wmTypeFilter: null,
    wmOsFilter: null
  };

  function resetVisibleLimit() {
    state.visibleLimit = PAGE_SIZE;
  }

  function getFilterContainers() {
    return ["#filterDrawer", "#rightInlineFilters"]
      .map((sel) => document.querySelector(sel))
      .filter(Boolean);
  }

  function isInsideFilterArea(el) {
    if (!el) return false;
    return Boolean(el.closest("#filterDrawer, #rightInlineFilters"));
  }

  function injectMobileTouchStyles() {
    if (document.getElementById("mobilescope-touch-fix")) return;
    const style = document.createElement("style");
    style.id = "mobilescope-touch-fix";
    style.textContent =
      ".pill, .ms-shortcut-chip, #applyFiltersBtn, #resetFiltersBtn {" +
      "  touch-action: manipulation;" +
      "  -webkit-tap-highlight-color: transparent;" +
      "  user-select: none;" +
      "}" +
      ".ms-load-more-wrap {" +
      "  grid-column: 1 / -1;" +
      "  display: flex;" +
      "  flex-direction: column;" +
      "  align-items: center;" +
      "  gap: 8px;" +
      "  padding: 14px 8px 4px;" +
      "}" +
      ".ms-load-more-btn {" +
      "  padding: 9px 18px;" +
      "  border-radius: 10px;" +
      "  border: 1px solid #2563eb;" +
      "  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);" +
      "  color: #ffffff;" +
      "  font-size: 13px;" +
      "  font-weight: 700;" +
      "  cursor: pointer;" +
      "  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.22);" +
      "}" +
      ".ms-load-more-meta {" +
      "  font-size: 12px;" +
      "  color: #64748b;" +
      "}" +
      "@media (max-width: 900px) {" +
      "  #msSavedDashboardBtn, #msAccountDashboardBtn {" +
      "    top: auto !important;" +
      "    bottom: 12px !important;" +
      "    z-index: 980 !important;" +
      "    padding: 6px 10px !important;" +
      "    font-size: 11px !important;" +
      "  }" +
      "  #msAccountDashboardBtn { right: 10px !important; }" +
      "  #msSavedDashboardBtn { right: 86px !important; }" +
      "  body.ms-has-compare-bar #msSavedDashboardBtn," +
      "  body.ms-has-compare-bar #msAccountDashboardBtn {" +
      "    bottom: 66px !important;" +
      "  }" +
      "}";
    document.head.appendChild(style);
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

  function extractRamGb(ramText) {
    const text = String(ramText || "");
    const slashMatch = text.match(/(\d+)\s*GB\s*\//i);
    if (slashMatch) return parseInt(slashMatch[1], 10) || 0;
    const match = text.match(/(\d+)\s*GB/i);
    if (!match) return 0;
    return parseInt(match[1], 10) || 0;
  }

  function extractScreenInches(screenText) {
    const text = String(screenText || "");
    const match =
      text.match(/(\d+(?:\.\d+)?)\s*(?:inch(?:es)?|in|"|″)/i) ||
      text.match(/\b([2-9](?:\.\d+)?)\b/);
    if (!match) return 0;
    return parseFloat(match[1]) || 0;
  }

  function matchesCameraFilter(cameraText, reqFilter) {
    const camLower = String(cameraText || "").toLowerCase().trim();
    const reqLower = String(reqFilter || "").toLowerCase().trim();
    const phoneMp = extractMaxMp(cameraText);

    if (reqLower === "without camera" || reqLower === "no camera" || reqLower === "none") {
      return (
        phoneMp === 0 &&
        (camLower.includes("without camera") ||
          camLower.includes("no camera") ||
          camLower.includes("none") ||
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
      if (reqLower.includes("+")) return phoneMp >= minMp;
      return phoneMp === minMp;
    }

    return camLower.includes(reqLower);
  }

  function matchesSmartSearch(phone, query) {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return true;
    const terms = q.split(/\s+/).filter(Boolean);
    const hay = getSearchHaystack(phone);
    return terms.every((t) => hay.includes(t));
  }

  function matchesViewTab(phone) {
    const hasSearch = Boolean(String(state.search || "").trim());
    const hasBrandFilter = state.brands.size > 0;
    const coming = isComingSoonPhone(phone);
    const price = parsePriceNumber(phone);

    if (state.viewTab === "coming-soon") {
      return coming || price === 0;
    }
    if (state.viewTab === "latest") {
      return Boolean(phone.isLatest) && !coming;
    }
    if (hasSearch || hasBrandFilter) {
      return price > 0 || coming;
    }
    return !coming && price > 0;
  }

  function matchesQuickPrice(phone) {
    if (!state.quickMaxPrice) return true;
    const p = parsePriceNumber(phone);
    return p > 0 && p <= state.quickMaxPrice;
  }

  function matchesQuickTag(phone) {
    if (state.favoritesOnly) {
      const isFav = favoriteIds.includes(String(phone.id)) || favoriteIds.includes(getPhoneSlug(phone));
      if (!isFav) return false;
    }
    if (state.keypadOnly) {
      const isKeypad =
        String(phone.deviceType || "").toLowerCase().includes("keypad") ||
        String(phone.category || "").toLowerCase().includes("keypad");
      if (!isKeypad) return false;
    }
    if (!state.quickTag) return true;

    const hay = getSearchHaystack(phone);
    if (state.quickTag === "flagship") return parsePriceNumber(phone) >= 120000 || hay.includes("pro") || hay.includes("ultra");
    if (state.quickTag === "pta") return String(phone.ptaStatus || "").toLowerCase().includes("approved");
    if (state.quickTag === "kit") return hay.includes("kit") || hay.includes("used");
    if (state.quickTag === "5g-esim") return hay.includes("5g") || hay.includes("esim");
    return true;
  }

  function matchesDrawerFilters(phone) {
    if (state.brands.size > 0) {
      const b = String(phone.brand || "").trim().toLowerCase();
      if (!state.brands.has(b)) return false;
    }
    if (state.wmNetwork) {
      const net = String(phone.network || (phone.specs && phone.specs.technology) || "").toLowerCase();
      if (!net.includes(String(state.wmNetwork).toLowerCase())) return false;
    }
    if (state.wmPriceFilter) {
      const price = parsePriceNumber(phone);
      const pf = state.wmPriceFilter;
      if (pf.type === "min" && !(price >= pf.min)) return false;
      if (pf.type === "max" && !(price > 0 && price <= pf.max)) return false;
      if (pf.type === "range" && !(price >= pf.min && price <= pf.max)) return false;
    }
    if (state.wmRamFilter) {
      const ram = extractRamGb(phone.ramStorage);
      const reqRam = parseInt(state.wmRamFilter, 10) || 0;
      if (reqRam > 0 && ram < reqRam) return false;
    }
    if (state.wmScreenFilter) {
      const inches = extractScreenInches(phone.display);
      const reqIn = parseFloat(state.wmScreenFilter) || 0;
      if (reqIn > 0 && inches < reqIn) return false;
    }
    if (state.wmTypeFilter) {
      const t = String(phone.deviceType || "").toLowerCase();
      if (!t.includes(String(state.wmTypeFilter).toLowerCase())) return false;
    }
    if (state.wmOsFilter) {
      const osText = String(phone.os || (phone.specs && phone.specs.os) || "").toLowerCase();
      if (!osText.includes(String(state.wmOsFilter).toLowerCase())) return false;
    }
    if (state.cameras.size > 0) {
      const camMatch = Array.from(state.cameras).some((c) => matchesCameraFilter(phone.camera, c));
      if (!camMatch) return false;
    }
    if (state.processors.size > 0) {
      const chip = String(phone.chipsetText || phone.processor || "").toLowerCase();
      const chipMatch = Array.from(state.processors).some((p) => chip.includes(p));
      if (!chipMatch) return false;
    }
    return true;
  }

  function updateSeoMeta(count, filteredPhones = []) {
    const brandList = Array.from(state.brands);
    const queryText = String(state.search || "").trim();

    const titleParts = ["MobileScopePk"];
    if (brandList.length > 0) {
      titleParts.unshift(brandList.map((b) => b.toUpperCase()).join(", "));
    }
    if (queryText) {
      titleParts.unshift(queryText);
    }
    titleParts.push("Mobile Prices in Pakistan, Specs & PTA Status");

    document.title = titleParts.join(" — ");

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }

    const focusLabel =
      brandList.length > 0
        ? `${brandList.map((b) => b.toUpperCase()).join(", ")} mobile phones`
        : queryText
          ? `${queryText} mobile phones`
          : "latest mobile phones";

    metaDesc.setAttribute(
      "content",
      `Compare ${focusLabel} in Pakistan (${count} models) on MobileScopePk with PKR prices, PTA approved status, RAM/storage, chipset, camera, battery specs, and buying guides.`
    );

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    const baseHref = window.location.origin ? `${window.location.origin}${window.location.pathname}` : "phone.html";
    canonical.setAttribute("href", baseHref);

    let schemaEl = document.getElementById("msDynamicItemListSchema");
    if (!schemaEl) {
      schemaEl = document.createElement("script");
      schemaEl.id = "msDynamicItemListSchema";
      schemaEl.type = "application/ld+json";
      document.head.appendChild(schemaEl);
    }

    const topItems = filteredPhones.slice(0, 12).map((p, idx) => {
      const itemObj = {
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
        url: getPhoneDetailUrl(p)
      };
      const priceVal = parsePriceNumber(p);
      if (priceVal > 0) {
        itemObj.item = {
          "@type": "Product",
          name: p.name,
          brand: p.brand ? { "@type": "Brand", name: p.brand } : undefined,
          image: getPhoneImageSrc(p),
          offers: {
            "@type": "Offer",
            priceCurrency: "PKR",
            price: priceVal,
            availability: "https://schema.org/InStock"
          }
        };
      }
      return itemObj;
    });

    schemaEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${focusLabel} Price List in Pakistan`,
      numberOfItems: count,
      itemListElement: topItems
    });
  }

  function syncUtilityButtons() {
    renderSavedTrigger();
    renderAccountDashboardTrigger();
  }

  function renderSavedTrigger() {
    let btn = document.getElementById("msSavedDashboardBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "msSavedDashboardBtn";
      btn.type = "button";
      btn.style.cssText =
        "position:fixed;top:76px;right:118px;z-index:980;padding:8px 13px;border-radius:999px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:12px;font-weight:600;cursor:pointer;box-shadow:0 6px 18px rgba(15,23,42,0.12);";
      btn.addEventListener("click", openSavedDashboardModal);
      document.body.appendChild(btn);
    }
    btn.textContent = `Saved (${favoriteIds.length})`;
  }

  function renderAccountDashboardTrigger() {
    let btn = document.getElementById("msAccountDashboardBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "msAccountDashboardBtn";
      btn.type = "button";
      btn.style.cssText =
        "position:fixed;top:76px;right:14px;z-index:980;padding:8px 12px;border-radius:999px;border:1px solid #1d4ed8;background:#1d4ed8;color:#ffffff;font-size:12px;font-weight:600;cursor:pointer;box-shadow:0 6px 18px rgba(29,78,216,0.22);";
      btn.addEventListener("click", openAccountDashboardModal);
      document.body.appendChild(btn);
    }
    const shortName =
      accountProfile.name && accountProfile.name !== "Guest User"
        ? accountProfile.name.split(/\s+/)[0]
        : "Account";
    btn.textContent = shortName;
  }

  function clearAllSavedPhones() {
    favoriteIds = [];
    state.favoritesOnly = false;
    saveIdList(FAVORITES_KEY, favoriteIds);
    if (document.getElementById("msSavedModal")) openSavedDashboardModal();
    if (document.getElementById("msAccountModal")) openAccountDashboardModal();
    renderPhones();
    syncUtilityButtons();
  }

  function toggleSavedGridFilter() {
    state.favoritesOnly = !state.favoritesOnly;
    resetVisibleLimit();
    const modal = document.getElementById("msSavedModal");
    if (modal) modal.remove();
    const accModal = document.getElementById("msAccountModal");
    if (accModal) accModal.remove();
    renderPhones();
    scrollToCatalog();
  }

  function openSavedDashboardModal() {
    const existing = document.getElementById("msSavedModal");
    if (existing) existing.remove();

    const savedPhones = favoriteIds
      .map((id) => PHONE_DATA.find((p) => String(p.id) === String(id) || getPhoneSlug(p) === String(id)))
      .filter(Boolean);

    const modal = document.createElement("div");
    modal.id = "msSavedModal";
    modal.style.cssText =
      "position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;";

    const cardsHtml =
      savedPhones.length === 0
        ? `<div style="padding:18px;border:1px dashed #cbd5e1;border-radius:10px;text-align:center;color:#475569;font-size:13px;">No saved phones yet. Click <strong>Save</strong> on any phone card to keep it here.</div>`
        : savedPhones
            .map((p) => {
              const url = getPhoneDetailUrl(p);
              return (
                `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 12px;border:1px solid #e2e8f0;border-radius:10px;background:#f8fafc;">` +
                `<div>` +
                `<div style="font-weight:600;font-size:14px;color:#0f172a;"><a href="${url}" style="color:#0f172a;text-decoration:none;">${escapeAttr(p.name)}</a></div>` +
                `<div style="font-size:12px;color:#475569;">${escapeAttr(formatPkrAndUsdt(p))} • ${escapeAttr(p.ptaStatus || "PTA status check")}</div>` +
                `</div>` +
                `<div style="display:flex;gap:8px;">` +
                `<button type="button" onclick="window.__msToggleCmp && window.__msToggleCmp('${escapeAttr(p.id)}')" style="padding:5px 9px;border-radius:7px;border:1px solid #2563eb;background:#ffffff;color:#2563eb;font-size:12px;cursor:pointer;">Compare</button>` +
                `<button type="button" onclick="window.__msRemoveSaved && window.__msRemoveSaved('${escapeAttr(p.id)}')" style="padding:5px 9px;border-radius:7px;border:1px solid #ef4444;background:#ffffff;color:#dc2626;font-size:12px;cursor:pointer;">Remove</button>` +
                `</div>` +
                `</div>`
              );
            })
            .join("");

    modal.innerHTML =
      `<div style="background:#ffffff;border-radius:14px;max-width:680px;width:100%;max-height:85vh;overflow:auto;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,0.25);">` +
      `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">` +
      `<strong style="font-size:16px;color:#0f172a;">My Saved Phones (${savedPhones.length})</strong>` +
      `<div style="display:flex;gap:8px;flex-wrap:wrap;">` +
      `<button type="button" id="msToggleSavedGridBtn" style="padding:6px 11px;border-radius:8px;border:1px solid #0f172a;background:${state.favoritesOnly ? "#0f172a" : "#ffffff"};color:${state.favoritesOnly ? "#ffffff" : "#0f172a"};font-size:12px;cursor:pointer;">${state.favoritesOnly ? "Showing Saved in Grid" : "Show Saved in Grid"}</button>` +
      `<button type="button" id="msClearAllSavedBtn" style="padding:6px 11px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:12px;cursor:pointer;">Clear All</button>` +
      `<button type="button" id="msCloseSavedModalBtn" style="padding:6px 11px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:12px;cursor:pointer;">Close</button>` +
      `</div>` +
      `</div>` +
      `<div style="display:flex;flex-direction:column;gap:8px;">${cardsHtml}</div>` +
      `</div>`;

    modal.addEventListener("click", function (ev) {
      if (ev.target === modal || ev.target.closest("#msCloseSavedModalBtn")) {
        modal.remove();
      }
    });

    const toggleGridBtn = modal.querySelector("#msToggleSavedGridBtn");
    if (toggleGridBtn) toggleGridBtn.addEventListener("click", toggleSavedGridFilter);

    const clearAllBtn = modal.querySelector("#msClearAllSavedBtn");
    if (clearAllBtn) clearAllBtn.addEventListener("click", clearAllSavedPhones);

    document.body.appendChild(modal);
  }

  function openAccountDashboardModal() {
    const existing = document.getElementById("msAccountModal");
    if (existing) existing.remove();

    const comparedPhones = compareIds
      .map((id) => PHONE_DATA.find((p) => String(p.id) === String(id) || getPhoneSlug(p) === String(id)))
      .filter(Boolean);

    const modal = document.createElement("div");
    modal.id = "msAccountModal";
    modal.style.cssText =
      "position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;";

    modal.innerHTML =
      `<div style="background:#ffffff;border-radius:14px;max-width:640px;width:100%;max-height:86vh;overflow:auto;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,0.25);">` +
      `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid #e2e8f0;">` +
      `<div>` +
      `<strong style="font-size:16px;color:#0f172a;display:block;">MobileScopePk Account Dashboard</strong>` +
      `<span style="font-size:12px;color:#64748b;">${favoriteIds.length} Saved • ${comparedPhones.length}/3 Compare${accountProfile.email ? " • " + escapeAttr(accountProfile.email) : ""}</span>` +
      `</div>` +
      `<button type="button" id="msCloseAccountModalBtn" style="padding:6px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer;font-size:12px;">Close</button>` +
      `</div>` +
      `<form id="msAccountProfileForm" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">` +
      `<div>` +
      `<label style="display:block;font-size:12px;font-weight:600;color:#334155;margin-bottom:4px;">Display Name</label>` +
      `<input type="text" id="msAccNameInput" value="${escapeAttr(accountProfile.name)}" style="width:100%;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;" />` +
      `</div>` +
      `<div>` +
      `<label style="display:block;font-size:12px;font-weight:600;color:#334155;margin-bottom:4px;">Email Address</label>` +
      `<input type="email" id="msAccEmailInput" value="${escapeAttr(accountProfile.email)}" placeholder="name@example.com" style="width:100%;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;" />` +
      `</div>` +
      `<div>` +
      `<label style="display:block;font-size:12px;font-weight:600;color:#334155;margin-bottom:4px;">City (Pakistan)</label>` +
      `<input type="text" id="msAccCityInput" value="${escapeAttr(accountProfile.city)}" style="width:100%;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;" />` +
      `</div>` +
      `<div>` +
      `<label style="display:block;font-size:12px;font-weight:600;color:#334155;margin-bottom:4px;">Buying Note / Budget Target</label>` +
      `<input type="text" id="msAccNoteInput" value="${escapeAttr(accountProfile.note)}" placeholder="e.g., 8GB RAM PTA phone under 50k" style="width:100%;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;" />` +
      `</div>` +
      `<div style="grid-column:1/-1;">` +
      `<label style="display:flex;align-items:center;gap:8px;font-size:12px;color:#334155;cursor:pointer;">` +
      `<input type="checkbox" id="msAccEmailOptIn" ${accountProfile.emailOptIn ? "checked" : ""} />` +
      `<span>Send me price drops, new phone alerts &amp; updates via email</span>` +
      `</label>` +
      `</div>` +
      `<div style="grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">` +
      `<button type="submit" style="padding:7px 14px;border-radius:8px;border:none;background:#1d4ed8;color:#ffffff;font-size:12px;font-weight:600;cursor:pointer;">Save Profile</button>` +
      `<button type="button" id="msAccOpenSavedBtn" style="padding:7px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:12px;font-weight:600;cursor:pointer;">Manage Saved (${favoriteIds.length})</button>` +
      `<button type="button" id="msAccOpenCmpBtn" ${comparedPhones.length < 2 ? "disabled" : ""} style="padding:7px 12px;border-radius:8px;border:1px solid #2563eb;background:#eff6ff;color:#1d4ed8;font-size:12px;font-weight:600;cursor:${comparedPhones.length >= 2 ? "pointer" : "not-allowed"};">Compare Selected (${comparedPhones.length})</button>` +
      `<button type="button" id="msAccResetAllBtn" style="padding:7px 12px;border-radius:8px;border:1px solid #fecaca;background:#fef2f2;color:#b91c1c;font-size:12px;font-weight:600;cursor:pointer;">Reset Saved &amp; Compare</button>` +
      `</div>` +
      `</form>` +
      `<div id="msAccountStatusMsg" style="font-size:12px;color:#047857;min-height:16px;"></div>` +
      `</div>`;

    modal.addEventListener("click", function (ev) {
      if (ev.target === modal || ev.target.closest("#msCloseAccountModalBtn")) {
        modal.remove();
      }
    });

    const form = modal.querySelector("#msAccountProfileForm");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        const emailVal = (document.getElementById("msAccEmailInput")?.value || "").trim();
        const statusEl = document.getElementById("msAccountStatusMsg");

        if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
          if (statusEl) {
            statusEl.style.color = "#dc2626";
            statusEl.textContent = "Please enter a valid email address.";
          }
          return;
        }

        accountProfile = {
          name: (document.getElementById("msAccNameInput")?.value || "Guest User").trim() || "Guest User",
          email: emailVal,
          city: (document.getElementById("msAccCityInput")?.value || "Pakistan").trim() || "Pakistan",
          note: document.getElementById("msAccNoteInput")?.value || "",
          emailOptIn: Boolean(document.getElementById("msAccEmailOptIn")?.checked)
        };
        saveAccountProfile(accountProfile);
        syncUtilityButtons();
        if (statusEl) {
          statusEl.style.color = "#047857";
          statusEl.textContent = "Profile & email preferences saved.";
        }
      });
    }

    const openSavedBtn = modal.querySelector("#msAccOpenSavedBtn");
    if (openSavedBtn) {
      openSavedBtn.addEventListener("click", function () {
        modal.remove();
        openSavedDashboardModal();
      });
    }

    const openCmpBtn = modal.querySelector("#msAccOpenCmpBtn");
    if (openCmpBtn && comparedPhones.length >= 2) {
      openCmpBtn.addEventListener("click", function () {
        modal.remove();
        openCompareModal();
      });
    }

    const resetAllBtn = modal.querySelector("#msAccResetAllBtn");
    if (resetAllBtn) {
      resetAllBtn.addEventListener("click", function () {
        favoriteIds = [];
        compareIds = [];
        state.favoritesOnly = false;
        resetVisibleLimit();
        saveIdList(FAVORITES_KEY, favoriteIds);
        saveIdList(COMPARE_KEY, compareIds);
        modal.remove();
        renderPhones();
        renderCompareBar();
        syncUtilityButtons();
      });
    }

    document.body.appendChild(modal);
  }

  function removeSavedAndRefreshModal(phoneId) {
    const id = String(phoneId);
    favoriteIds = favoriteIds.filter((item) => item !== id);
    saveIdList(FAVORITES_KEY, favoriteIds);
    renderPhones();
    syncUtilityButtons();
    if (document.getElementById("msSavedModal")) {
      openSavedDashboardModal();
    }
  }

  function toggleFavoritePhone(phoneId) {
    const id = String(phoneId);
    if (favoriteIds.includes(id)) {
      favoriteIds = favoriteIds.filter((item) => item !== id);
    } else {
      favoriteIds.unshift(id);
    }
    saveIdList(FAVORITES_KEY, favoriteIds);
    renderPhones();
    renderCompareBar();
    syncUtilityButtons();
  }

  function toggleComparePhone(phoneId) {
    const id = String(phoneId);
    if (compareIds.includes(id)) {
      compareIds = compareIds.filter((item) => item !== id);
    } else {
      if (compareIds.length >= 3) {
        compareIds.shift();
      }
      compareIds.push(id);
    }
    saveIdList(COMPARE_KEY, compareIds);
    renderPhones();
    renderCompareBar();
    syncUtilityButtons();
  }

  function clearComparePhones() {
    compareIds = [];
    saveIdList(COMPARE_KEY, compareIds);
    const modal = document.getElementById("msCompareModal");
    if (modal) modal.remove();
    renderPhones();
    renderCompareBar();
    syncUtilityButtons();
  }

  function openCompareModal() {
    const selectedPhones = compareIds
      .map((id) => PHONE_DATA.find((p) => String(p.id) === String(id) || getPhoneSlug(p) === String(id)))
      .filter(Boolean);

    if (selectedPhones.length < 2) return;

    const existing = document.getElementById("msCompareModal");
    if (existing) existing.remove();

    const rows = [
      { label: "Price (PKR)", getVal: (p) => formatPkrAndUsdt(p) },
      { label: "PTA Status", getVal: (p) => p.ptaStatus || "PTA status check" },
      { label: "RAM / Storage", getVal: (p) => p.ramStorage || "Specs in detail" },
      { label: "Processor / Chipset", getVal: (p) => p.chipsetText || p.processor || "Specs in detail" },
      { label: "Camera", getVal: (p) => p.camera || "Specs in detail" },
      { label: "Display", getVal: (p) => p.display || "Specs in detail" },
      { label: "Battery", getVal: (p) => p.battery || "Specs in detail" }
    ];

    const modal = document.createElement("div");
    modal.id = "msCompareModal";
    modal.style.cssText =
      "position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;";

    const thModels = selectedPhones
      .map(
        (p) =>
          `<th style="padding:10px;border:1px solid #cbd5e1;background:#f8fafc;text-align:left;min-width:160px;">${escapeAttr(p.name)}</th>`
      )
      .join("");

    const bodyRows = rows
      .map((r) => {
        const tds = selectedPhones
          .map(
            (p) =>
              `<td style="padding:10px;border:1px solid #e2e8f0;background:#ffffff;font-size:13px;">${escapeAttr(r.getVal(p))}</td>`
          )
          .join("");
        return `<tr><th style="padding:10px;border:1px solid #e2e8f0;background:#f1f5f9;text-align:left;font-size:13px;">${escapeAttr(r.label)}</th>${tds}</tr>`;
      })
      .join("");

    modal.innerHTML =
      `<div style="background:#ffffff;border-radius:14px;max-width:920px;width:100%;max-height:85vh;overflow:auto;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,0.25);">` +
      `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">` +
      `<strong style="font-size:16px;color:#0f172a;">Phone Comparison (${selectedPhones.length})</strong>` +
      `<button type="button" id="msCloseCompareModalBtn" style="padding:6px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer;">Close</button>` +
      `</div>` +
      `<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;"><thead><tr><th style="padding:10px;border:1px solid #cbd5e1;background:#f8fafc;text-align:left;">Spec</th>${thModels}</tr></thead><tbody>${bodyRows}</tbody></table></div>` +
      `</div>`;

    modal.addEventListener("click", function (ev) {
      if (ev.target === modal || ev.target.closest("#msCloseCompareModalBtn")) {
        modal.remove();
      }
    });

    document.body.appendChild(modal);
  }

  function renderCompareBar() {
    let bar = document.getElementById("msCompareBar");
    const selectedPhones = compareIds
      .map((id) => PHONE_DATA.find((p) => String(p.id) === String(id) || getPhoneSlug(p) === String(id)))
      .filter(Boolean);

    if (selectedPhones.length === 0) {
      document.body.classList.remove("ms-has-compare-bar");
      if (bar) bar.remove();
      return;
    }

    document.body.classList.add("ms-has-compare-bar");

    if (!bar) {
      bar = document.createElement("div");
      bar.id = "msCompareBar";
      bar.style.cssText =
        "position:fixed;bottom:14px;left:50%;transform:translateX(-50%);background:#0f172a;color:#ffffff;padding:10px 14px;border-radius:12px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;z-index:990;box-shadow:0 10px 25px rgba(0,0,0,0.3);max-width:95vw;";
      document.body.appendChild(bar);
    }

    const chips = selectedPhones
      .map(
        (p) =>
          `<span style="background:#1e293b;padding:5px 9px;border-radius:8px;font-size:12px;display:inline-flex;align-items:center;gap:6px;">` +
          `${escapeAttr(p.name)} ` +
          `<button type="button" onclick="window.__msToggleCmp && window.__msToggleCmp('${escapeAttr(p.id)}')" style="background:none;border:none;color:#f87171;cursor:pointer;font-weight:bold;">×</button>` +
          `</span>`
      )
      .join("");

    bar.innerHTML =
      `<span style="font-size:12px;font-weight:600;">Compare (${selectedPhones.length}/3):</span>` +
      chips +
      `<button type="button" id="msOpenCompareBtn" ${selectedPhones.length < 2 ? "disabled" : ""} style="padding:6px 12px;border-radius:8px;border:none;background:${selectedPhones.length >= 2 ? "#2563eb" : "#475569"};color:#ffffff;font-size:12px;cursor:${selectedPhones.length >= 2 ? "pointer" : "not-allowed"};">Compare Now</button>` +
      `<button type="button" id="msClearCompareBtn" style="padding:6px 10px;border-radius:8px;border:1px solid #475569;background:transparent;color:#e2e8f0;font-size:12px;cursor:pointer;">Clear</button>`;

    const openBtn = document.getElementById("msOpenCompareBtn");
    if (openBtn && selectedPhones.length >= 2) {
      openBtn.addEventListener("click", openCompareModal);
    }
    const clearBtn = document.getElementById("msClearCompareBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", clearComparePhones);
    }
  }

  function renderPhones() {
    const container = document.getElementById("verifiedPhoneCards");
    if (!container) return;

    const filtered = PHONE_DATA.filter((phone) => {
      return (
        matchesSmartSearch(phone, state.search) &&
        matchesViewTab(phone) &&
        matchesQuickPrice(phone) &&
        matchesQuickTag(phone) &&
        matchesDrawerFilters(phone)
      );
    });

    updateSeoMeta(filtered.length, filtered);

    if (filtered.length === 0) {
      const hasComingSoonMatches =
        state.viewTab === "prices" &&
        PHONE_DATA.some(
          (phone) =>
            matchesSmartSearch(phone, state.search) &&
            matchesQuickPrice(phone) &&
            matchesQuickTag(phone) &&
            matchesDrawerFilters(phone) &&
            isComingSoonPhone(phone)
        );

      const switchHint = hasComingSoonMatches
        ? ' <button type="button" id="msSwitchToComingSoonBtn" style="margin-left:8px;padding:6px 12px;border-radius:8px;border:1px solid #2563eb;background:#eff6ff;color:#1d4ed8;font-size:12px;font-weight:600;cursor:pointer;">View Coming Soon Models</button>'
        : "";

      container.innerHTML =
        '<div style="grid-column:1/-1;padding:18px;border:1px solid #d5dde8;border-radius:12px;background:#ffffff;">' +
        "<strong>No matching phones found.</strong> Try switching tabs, resetting filters, or searching another model." +
        switchHint +
        "</div>";

      const switchBtn = document.getElementById("msSwitchToComingSoonBtn");
      if (switchBtn) {
        switchBtn.addEventListener("click", function () {
          state.viewTab = "coming-soon";
          document.body.setAttribute("data-ms-tab", "coming-soon");
          document.querySelectorAll("[data-view-tab]").forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-view-tab") === "coming-soon");
          });
          resetVisibleLimit();
          renderPhones();
        });
      }
      return;
    }

    const visibleItems = filtered.slice(0, state.visibleLimit);
    const remainingCount = filtered.length - visibleItems.length;

    const cardsHtml = visibleItems
      .map((p) => {
        const badge = getPhoneBadge(p);
        const displayPrice = formatPkrAndUsdt(p, {
          comingSoonFallback: state.viewTab === "coming-soon"
        });
        const imgSrc = getPhoneImageSrc(p);
        const imgAlt = buildPhoneAltText(p);

        const fallbackText = `${escapeAttr(p.brand || "Mobile")}<span>${escapeAttr(p.name)}</span>`;
        const imgHtml = imgSrc
          ? `<img src="${escapeAttr(imgSrc)}" alt="${escapeAttr(imgAlt)}" loading="lazy" decoding="async" data-brand="${escapeAttr(p.brand || "")}" onerror="if(this.dataset.fallbackApplied==='1')return;this.dataset.fallbackApplied='1';const d=document.createElement('div');d.className='ms-card-img-fallback';d.innerHTML='${fallbackText}';this.replaceWith(d);" />`
          : `<div class="ms-card-img-fallback">${fallbackText}</div>`;

        const shortSpecs = [
          p.ramStorage || "",
          p.chipsetText || p.processor || "",
          p.camera || "",
          p.battery || ""
        ]
          .filter((val) => val && !/not confirmed|tba/i.test(val))
          .slice(0, 3)
          .join(" • ") || "Full specs available on detail page";

        const detailUrl = getPhoneDetailUrl(p);
        const isFav = favoriteIds.includes(String(p.id)) || favoriteIds.includes(getPhoneSlug(p));
        const isCmp = compareIds.includes(String(p.id)) || compareIds.includes(getPhoneSlug(p));

        return (
          `<article class="ms-showcase-card" data-brand="${escapeAttr(p.brand || "")}" data-phone-id="${escapeAttr(p.id)}" onclick="if(!event.target.closest('a')){window.location.href='${escapeAttr(detailUrl)}';}" style="cursor:pointer;">` +
          `<span class="ms-status-badge ${badge.cssClass}">${badge.label}</span>` +
          `<div class="ms-card-img-box"><a href="${detailUrl}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${imgHtml}</a></div>` +
          `<h3 class="ms-card-title"><a href="${detailUrl}">${escapeAttr(p.name)}</a></h3>` +
          `<div class="ms-price-row">` +
          `<span class="ms-card-price">${escapeAttr(displayPrice)}</span>` +
          `<span class="ms-pta-tag">${escapeAttr(p.ptaStatus || "PTA status check")}</span>` +
          `</div>` +
          `<div class="ms-short-specs">${escapeAttr(shortSpecs)}</div>` +
          `<div class="ms-card-actions" style="display:flex;gap:8px;margin-top:10px;" onclick="event.stopPropagation();">` +
          `<button type="button" onclick="window.__msToggleFav && window.__msToggleFav('${escapeAttr(p.id)}')" style="flex:1;padding:6px 8px;border-radius:8px;border:1px solid #cbd5e1;background:${isFav ? "#0f172a" : "#ffffff"};color:${isFav ? "#ffffff" : "#0f172a"};cursor:pointer;font-size:12px;">${isFav ? "Saved" : "Save"}</button>` +
          `<button type="button" class="ms-btn-compare" onclick="window.__msToggleCmp && window.__msToggleCmp('${escapeAttr(p.id)}')" style="flex:1;padding:6px 8px;border-radius:8px;border:1px solid #2563eb;background:${isCmp ? "#2563eb" : "#ffffff"};color:${isCmp ? "#ffffff" : "#2563eb"};cursor:pointer;font-size:12px;">${isCmp ? "Comparing" : "Compare"}</button>` +
          `</div>` +
          `</article>`
        );
      })
      .join("");

    const loadMoreHtml =
      remainingCount > 0
        ? `<div class="ms-load-more-wrap">` +
          `<button type="button" class="ms-load-more-btn" id="msLoadMoreBtn">Load More Phones (${remainingCount} remaining)</button>` +
          `<span class="ms-load-more-meta">Showing ${visibleItems.length} of ${filtered.length} models</span>` +
          `</div>`
        : `<div class="ms-load-more-wrap"><span class="ms-load-more-meta">Showing all ${filtered.length} matching models</span></div>`;

    container.innerHTML = cardsHtml + loadMoreHtml;

    const loadMoreBtn = document.getElementById("msLoadMoreBtn");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", function () {
        state.visibleLimit += PAGE_SIZE;
        renderPhones();
      });
    }
  }

  function renderPriceLists() {
    const latestBody = document.getElementById("latestModelsPriceBody");
    const comingSoonBody = document.getElementById("comingSoonPriceBody");

    if (latestBody) {
      const latestModels = PHONE_DATA.filter((p) => Boolean(p.isLatest) && !isComingSoonPhone(p)).slice(0, 20);
      const sourceList =
        latestModels.length > 0
          ? latestModels
          : PHONE_DATA.filter((p) => !isComingSoonPhone(p)).slice(0, 20);

      if (sourceList.length === 0) {
        latestBody.innerHTML = '<tr><td colspan="2">Verified models will appear here.</td></tr>';
      } else {
        latestBody.innerHTML = sourceList
          .map((p) => {
            const url = getPhoneDetailUrl(p);
            return (
              `<tr>` +
              `<td><a href="${url}">${escapeAttr(p.name)}</a></td>` +
              `<td class="ms-list-price-val">${escapeAttr(formatPkrAndUsdt(p))}</td>` +
              `</tr>`
            );
          })
          .join("");
      }
    }

    if (comingSoonBody) {
      const comingList = PHONE_DATA.filter((p) => isComingSoonPhone(p)).slice(0, 20);

      if (comingList.length === 0) {
        comingSoonBody.innerHTML = '<tr><td colspan="2">Upcoming models will appear here as verified.</td></tr>';
      } else {
        comingSoonBody.innerHTML = comingList
          .map((p) => {
            const url = getPhoneDetailUrl(p);
            const priceText = formatPkrAndUsdt(p, { comingSoonFallback: true });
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
    const parentGroup = pill.closest(".ms-inline-group, .filter-group, .ms-filter-group, [data-filter-group]");
    const isSingleSelect =
      pill.hasAttribute("data-wm-network") ||
      pill.hasAttribute("data-wm-price-all") ||
      pill.hasAttribute("data-wm-price-min") ||
      pill.hasAttribute("data-wm-price-max") ||
      pill.hasAttribute("data-wm-price-range") ||
      pill.hasAttribute("data-wm-ram") ||
      pill.hasAttribute("data-wm-screen") ||
      pill.hasAttribute("data-wm-type") ||
      pill.hasAttribute("data-wm-os");

    if (isSingleSelect && parentGroup) {
      const willActivate = !pill.classList.contains("active");
      parentGroup.querySelectorAll(".pill.active").forEach((el) => {
        if (el !== pill) el.classList.remove("active");
      });
      pill.classList.toggle("active", willActivate);
      return;
    }

    pill.classList.toggle("active");
  }

  function syncBrandPillActiveStates() {
    document.querySelectorAll("#filterDrawer .pill, #rightInlineFilters .pill").forEach((pill) => {
      const rawKey = (
        pill.getAttribute("data-brand-key") ||
        pill.getAttribute("data-brand") ||
        ""
      )
        .trim()
        .toLowerCase();
      const rawText = (pill.textContent || "").trim().toLowerCase();
      const key = KNOWN_BRANDS.has(rawKey) ? rawKey : KNOWN_BRANDS.has(rawText) ? rawText : "";
      if (key) {
        pill.classList.toggle("active", state.brands.has(key));
      }
    });
  }

  function bindDrawerPills() {
    getFilterContainers().forEach((container) => {
      container.querySelectorAll(".pill").forEach((pill) => {
        if (pill.dataset.boundToggle === "1") return;
        pill.dataset.boundToggle = "1";
        pill.addEventListener("click", function (e) {
          e.preventDefault();
          toggleDrawerPill(pill);
          syncStateFromActiveDrawerPills();
          resetVisibleLimit();
          renderPhones();
        });
      });
    });
  }

  function scrollToCatalog() {
    const catEl = document.getElementById("catalogSection");
    if (catEl) catEl.scrollIntoView({ behavior: "smooth" });
  }

  function syncStateFromActiveDrawerPills() {
    state.brands.clear();
    state.brackets.clear();
    state.processors.clear();
    state.cameras.clear();
    state.wmNetwork = null;
    state.wmPriceFilter = null;
    state.wmRamFilter = null;
    state.wmScreenFilter = null;
    state.wmTypeFilter = null;
    state.wmOsFilter = null;

    document.querySelectorAll("#filterDrawer .pill.active, #rightInlineFilters .pill.active").forEach((activePill) => {
      if (activePill.hasAttribute("data-wm-network")) {
        state.wmNetwork = activePill.getAttribute("data-wm-network");
        return;
      }
      if (activePill.hasAttribute("data-wm-price-all")) {
        state.wmPriceFilter = null;
        state.quickMaxPrice = null;
        return;
      }
      if (activePill.hasAttribute("data-wm-price-min")) {
        state.wmPriceFilter = { type: "min", min: Number(activePill.getAttribute("data-wm-price-min")) };
        return;
      }
      if (activePill.hasAttribute("data-wm-price-max")) {
        state.wmPriceFilter = { type: "max", max: Number(activePill.getAttribute("data-wm-price-max")) };
        return;
      }
      if (activePill.hasAttribute("data-wm-price-range")) {
        const parts = String(activePill.getAttribute("data-wm-price-range")).split(/[-–]/);
        state.wmPriceFilter = { type: "range", min: Number(parts[0]), max: Number(parts[1]) };
        return;
      }
      if (activePill.hasAttribute("data-wm-ram")) {
        state.wmRamFilter = activePill.getAttribute("data-wm-ram");
        return;
      }
      if (activePill.hasAttribute("data-wm-screen")) {
        state.wmScreenFilter = activePill.getAttribute("data-wm-screen");
        return;
      }
      if (activePill.hasAttribute("data-wm-cam")) {
        const cVal = activePill.getAttribute("data-wm-cam");
        if (cVal === "vga") state.cameras.add("vga");
        else if (cVal === "none") state.cameras.add("without camera");
        else if (cVal) state.cameras.add(cVal);
        return;
      }
      if (activePill.hasAttribute("data-wm-type")) {
        state.wmTypeFilter = activePill.getAttribute("data-wm-type");
        return;
      }
      if (activePill.hasAttribute("data-wm-os")) {
        const osVal = activePill.getAttribute("data-wm-os");
        state.wmOsFilter = osVal === "all" ? null : osVal;
        return;
      }

      const brandKeyAttr = activePill.getAttribute("data-brand-key") || activePill.getAttribute("data-brand");
      const val = (brandKeyAttr || activePill.textContent || "").trim().toLowerCase();
      if (KNOWN_BRANDS.has(val)) {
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
  }

  function handleActionClick(e) {
    const fakeCloneBtn = e.target.closest("#fakeCloneGuideBtn");
    if (fakeCloneBtn) {
      e.preventDefault();
      const box = document.getElementById("fakeCloneGuideBox");
      if (box) box.classList.toggle("open");
      return;
    }

    const closeFakeCloneBtn = e.target.closest("#closeFakeCloneGuideBtn");
    if (closeFakeCloneBtn) {
      e.preventDefault();
      const box = document.getElementById("fakeCloneGuideBox");
      if (box) box.classList.remove("open");
      return;
    }

    const brandNavLink = e.target.closest("#navSearchByBrand");
    if (brandNavLink) {
      const box = document.getElementById("rightInlineFilters");
      if (box) box.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const openBtn = e.target.closest("#openFilterBtn, #advancedFiltersBtn");
    if (openBtn) {
      e.preventDefault();
      const box = document.getElementById("rightInlineFilters");
      if (box) box.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const keypadNavLink = e.target.closest("#navKeypadPhones");
    if (keypadNavLink) {
      e.preventDefault();
      state.keypadOnly = !state.keypadOnly;
      resetVisibleLimit();
      renderPhones();
      scrollToCatalog();
      return;
    }

    const viewTabBtn = e.target.closest("[data-view-tab]");
    if (viewTabBtn) {
      e.preventDefault();
      const selectedTab = viewTabBtn.getAttribute("data-view-tab") || "prices";
      state.viewTab = selectedTab;
      document.body.setAttribute("data-ms-tab", selectedTab);
      resetVisibleLimit();

      document.querySelectorAll("[data-view-tab]").forEach((btn) => {
        btn.classList.toggle("active", btn === viewTabBtn);
      });

      renderPhones();
      return;
    }

    const externalBrandBtn = e.target.closest("[data-brand], [data-brand-key], .filter-pill, .ms-brand-pill");
    if (externalBrandBtn && !externalBrandBtn.matches(".pill") && !isInsideFilterArea(externalBrandBtn)) {
      const selectedBrand = (
        externalBrandBtn.getAttribute("data-brand-key") ||
        externalBrandBtn.getAttribute("data-brand") ||
        externalBrandBtn.textContent ||
        ""
      )
        .trim()
        .toLowerCase();

      if (selectedBrand && selectedBrand !== "all") {
        e.preventDefault();
        if (state.brands.has(selectedBrand)) {
          state.brands.delete(selectedBrand);
          if (Array.isArray(externalBrandBtn._prevBrands)) {
            externalBrandBtn._prevBrands.forEach((b) => state.brands.add(b));
          }
        } else {
          externalBrandBtn._prevBrands = Array.from(state.brands);
          state.brands.clear();
          state.brands.add(selectedBrand);
        }
        syncBrandPillActiveStates();
        resetVisibleLimit();
        renderPhones();
        return;
      }
    }

    const pill = e.target.closest(".pill");
    if (pill && !isInsideFilterArea(pill)) {
      e.preventDefault();
      const txt = (pill.textContent || "").toLowerCase();
      const attrBrand = (
        pill.getAttribute("data-brand-key") ||
        pill.getAttribute("data-brand") ||
        ""
      )
        .trim()
        .toLowerCase();

      document.querySelectorAll("button.pill, a.pill").forEach((el) => {
        if (!isInsideFilterArea(el) && !el.hasAttribute("data-view-tab")) {
          el.classList.remove("active");
        }
      });

      state.quickMaxPrice = null;
      state.quickTag = null;
      state.keypadOnly = false;
      state.favoritesOnly = false;

      if (attrBrand && attrBrand !== "all" && KNOWN_BRANDS.has(attrBrand)) {
        if (state.brands.size === 1 && state.brands.has(attrBrand)) {
          state.brands.clear();
        } else {
          state.brands.clear();
          state.brands.add(attrBrand);
          pill.classList.add("active");
        }
        syncBrandPillActiveStates();
      } else if (txt.includes("saved") || txt.includes("favorite")) {
        state.favoritesOnly = true;
        pill.classList.add("active");
      } else if (txt.includes("all")) {
        state.brands.clear();
        syncBrandPillActiveStates();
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

      resetVisibleLimit();
      renderPhones();
      return;
    }

    const applyBtn = e.target.closest("#applyFiltersBtn");
    if (applyBtn) {
      e.preventDefault();
      syncStateFromActiveDrawerPills();
      resetVisibleLimit();
      renderPhones();
      scrollToCatalog();
      return;
    }

    const resetBtn = e.target.closest("#resetFiltersBtn");
    if (resetBtn) {
      e.preventDefault();
      document.querySelectorAll("#filterDrawer .pill.active, #rightInlineFilters .pill.active").forEach((el) => {
        el.classList.remove("active");
      });
      state.brands.clear();
      state.brackets.clear();
      state.processors.clear();
      state.cameras.clear();
      state.quickMaxPrice = null;
      state.quickTag = null;
      state.keypadOnly = false;
      state.favoritesOnly = false;
      state.wmNetwork = null;
      state.wmPriceFilter = null;
      state.wmRamFilter = null;
      state.wmScreenFilter = null;
      state.wmTypeFilter = null;
      state.wmOsFilter = null;
      state.viewTab = "prices";
      document.body.setAttribute("data-ms-tab", "prices");
      resetVisibleLimit();
      document.querySelectorAll("[data-view-tab]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-view-tab") === "prices");
      });
      state.search = "";
      const searchInput = document.querySelector('input[type="search"], input[placeholder*="Search"]');
      if (searchInput) searchInput.value = "";
      renderPhones();
    }
  }

  let searchDebounceTimer = null;

  document.addEventListener("DOMContentLoaded", function () {
    injectMobileTouchStyles();
    bindDrawerPills();

    const searchInput = document.querySelector('input[type="search"], input[placeholder*="Search"]');
    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        const nextVal = e.target.value || "";
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(function () {
          state.search = nextVal;
          resetVisibleLimit();
          renderPhones();
        }, 120);
      });
    }

    document.addEventListener("click", handleActionClick);

    renderPhones();
    renderPriceLists();
    renderFallbackNewsWithPics();
    renderCompareBar();
    syncUtilityButtons();
  });

  window.__msToggleFav = toggleFavoritePhone;
  window.__msToggleCmp = toggleComparePhone;
  window.__msRemoveSaved = removeSavedAndRefreshModal;
  window.__msOpenAccount = openAccountDashboardModal;
})();
