(function () {
  const TRENDING_NEWS = [
    {
      tag: "Price Update",
      date: "Dec 2026",
      title: "Mid-Range 4G Phones See Rs. 1,000–2,000 Retail Adjustments Across Pakistan",
      summary: "Popular box-pack models in the Rs. 25,000–50,000 bracket—including Samsung A15 and Redmi 13C—have seen minor wholesale stabilization.",
      link: "phone.html?model=samsung-a15-4g",
      linkText: "Check Samsung A15 Price History"
    },
    {
      tag: "PTA & Kit Market",
      date: "Dec 2026",
      title: "Imported Kit Phones (Pixel & iPhone) Demand Remains High — Always Verify DIRBS IMEI",
      summary: "Before purchasing any used or kit device in local markets, confirm dual-SIM IMEI status via 8484 SMS or the official PTA DIRBS portal.",
      link: "phone.html?model=google-pixel-6a-kit",
      linkText: "View Pixel 6a Kit Specs"
    },
    {
      tag: "Budget Segment",
      date: "Dec 2026",
      title: "Under Rs. 30,000 Buyers Prioritize 128GB Storage & 90Hz Displays",
      summary: "Entry and budget devices like Infinix Hot 40i and itel A70 continue leading daily retail inquiries for high storage at low cost.",
      link: "compare/index.html",
      linkText: "Compare Budget Models"
    }
  ];

  function renderTrendingSection() {
    const cardsContainer = document.getElementById("verifiedPhoneCards");
    if (!cardsContainer || document.getElementById("trendingNewsSection")) return;

    const parentSection = cardsContainer.closest("section") || cardsContainer.parentElement;
    if (!parentSection) return;

    const section = document.createElement("section");
    section.id = "trendingNewsSection";
    section.setAttribute("aria-label", "Trending Mobile News and Latest Launches");
    section.style.cssText =
      "margin-top:28px;margin-bottom:24px;border:1px solid #d5dde8;border-radius:12px;background:#ffffff;padding:18px;";

    section.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:14px;">' +
      '<h2 style="margin:0;font-size:19px;color:#0b1f3a;">Trending Mobile News &amp; Latest Launches</h2>' +
      '<span style="font-size:12.5px;color:#4a5e75;font-weight:600;">Pakistan Market Updates • Dec 2026</span>' +
      "</div>" +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;">' +
      TRENDING_NEWS.map(
        (item) =>
          '<article style="border:1px solid #dce4ee;border-radius:10px;padding:14px;background:#f9fbfe;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">' +
          "<div>" +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
          '<span style="font-size:11.5px;font-weight:700;background:#e6eef8;color:#0b1f3a;padding:3px 9px;border-radius:999px;">' +
          item.tag +
          "</span>" +
          '<span style="font-size:11.5px;color:#5a6e85;">' +
          item.date +
          "</span>" +
          "</div>" +
          '<h3 style="margin:0 0 6px;font-size:15px;line-height:1.35;color:#0b1f3a;">' +
          item.title +
          "</h3>" +
          '<p style="margin:0;font-size:13px;line-height:1.45;color:#3c5068;">' +
          item.summary +
          "</p>" +
          "</div>" +
          '<a href="' +
          item.link +
          '" style="font-size:12.5px;font-weight:700;color:#0b1f3a;text-decoration:none;">' +
          item.linkText +
          " &rarr;</a>" +
          "</article>"
      ).join("") +
      "</div>";

    parentSection.insertAdjacentElement("afterend", section);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderTrendingSection);
  } else {
    renderTrendingSection();
  }
})();
