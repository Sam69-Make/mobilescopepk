document.addEventListener("DOMContentLoaded", () => {
  const drawer = document.getElementById("filterDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const openBtn = document.getElementById("openFiltersBtn");
  const heroTrigger = document.getElementById("heroFilterTrigger");
  const closeBtn = document.getElementById("closeFiltersBtn");
  const resetBtn = document.getElementById("resetFiltersBtn");
  const applyBtn = document.getElementById("applyFiltersBtn");
  const brandSearch = document.getElementById("brandFilterSearch");
  const brandChips = document.querySelectorAll("#brandChipGrid .pill");

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    backdrop.setAttribute("aria-hidden", "true");
  }

  if (openBtn) openBtn.addEventListener("click", openDrawer);
  if (heroTrigger) heroTrigger.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);
  if (applyBtn) applyBtn.addEventListener("click", closeDrawer);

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
    if (event.key === "Escape") closeDrawer();
  });
});
