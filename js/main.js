(function () {
  function initMobileScopeUI() {
    const drawer = document.getElementById("filterDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    const openBtn = document.getElementById("openFiltersBtn");
    const heroTrigger = document.getElementById("heroFilterTrigger");
    const closeBtn = document.getElementById("closeFiltersBtn");
    const resetBtn = document.getElementById("resetFiltersBtn");
    const applyBtn = document.getElementById("applyFiltersBtn");
    const brandSearch = document.getElementById("brandFilterSearch");
    const brandChips = Array.from(document.querySelectorAll("#brandChipGrid .pill"));

    function setDrawerState(isOpen) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle("open", isOpen);
      backdrop.classList.toggle("open", isOpen);
      drawer.setAttribute("aria-hidden", String(!isOpen));
      backdrop.setAttribute("aria-hidden", String(!isOpen));
      drawer.style.transform = isOpen ? "translateX(0)" : "";
      backdrop.style.opacity = isOpen ? "1" : "";
      backdrop.style.pointerEvents = isOpen ? "auto" : "";
    }

    function openDrawer(e) {
      if (e) e.preventDefault();
      setDrawerState(true);
    }

    function closeDrawer(e) {
      if (e) e.preventDefault();
      setDrawerState(false);
    }

    if (openBtn) openBtn.addEventListener("click", openDrawer);
    if (heroTrigger) heroTrigger.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);
    if (applyBtn) applyBtn.addEventListener("click", closeDrawer);

    document.addEventListener("click", (event) => {
      const target = event.target.closest("button");
      if (!target) return;
      const label = (target.textContent || "").trim().toLowerCase();
      if (
        target.id === "openFiltersBtn" ||
        target.id === "heroFilterTrigger" ||
        label === "advanced filters" ||
        label === "filters"
      ) {
        openDrawer(event);
      }
    });

    document.querySelectorAll(".chip-grid .pill").forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.toggle("active");
      });
    });

    if (brandSearch) {
      brandSearch.addEventListener("input", () => {
        const term = brandSearch.value.trim().toLowerCase();
        brandChips.forEach((chip) => {
          const match = chip.textContent.toLowerCase().includes(term);
          chip.style.display = match ? "" : "none";
        });
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        document.querySelectorAll(".chip-grid .pill.active").forEach((chip) => {
          chip.classList.remove("active");
        });
        if (brandSearch) {
          brandSearch.value = "";
          brandChips.forEach((chip) => {
            chip.style.display = "";
          });
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setDrawerState(false);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMobileScopeUI);
  } else {
    initMobileScopeUI();
  }
})();
