document.addEventListener("DOMContentLoaded", () => {
  const drawer = document.getElementById("filterDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const openBtns = [
    document.getElementById("openDrawerBtn"),
    document.getElementById("openDrawerBtnSecondary"),
  ].filter(Boolean);
  const closeBtn = document.getElementById("closeDrawerBtn");
  const applyBtn = document.getElementById("applyFiltersBtn");
  const resetBtn = document.getElementById("resetFiltersBtn");

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    openBtns.forEach((btn) => btn.setAttribute("aria-expanded", "true"));
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    openBtns.forEach((btn) => btn.setAttribute("aria-expanded", "false"));
  }

  openBtns.forEach((btn) => btn.addEventListener("click", openDrawer));
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);
  if (applyBtn) applyBtn.addEventListener("click", closeDrawer);

  document.querySelectorAll(".drawer-body .pill").forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("is-active");
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      document
        .querySelectorAll(".drawer-body .pill.is-active")
        .forEach((chip) => chip.classList.remove("is-active"));
    });
  }
});
