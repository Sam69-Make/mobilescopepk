(function () {
  window.MOBILESCOPE_PHONES = Array.isArray(window.MOBILESCOPE_PHONES)
    ? window.MOBILESCOPE_PHONES
    : [];

  const seen = new Set(
    window.MOBILESCOPE_PHONES.map((p) =>
      String(p.id || p.name || "").trim().toLowerCase()
    )
  );

  const alcatelModels = [
    // Batch 1 (Latest)
    {
      id: "alcatel-idol-4s",
      name: "Alcatel Idol 4s",
      brand: "Alcatel",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 49500,
      priceLabel: "Rs. 49,500",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "Variant TBA",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },
    {
      id: "alcatel-x1",
      name: "Alcatel X1",
      brand: "Alcatel",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 19999,
      priceLabel: "Rs. 19,999",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "Variant TBA",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    }
  ];

  for (const phone of alcatelModels) {
    const keyId = String(phone.id || "").trim().toLowerCase();
    const keyName = String(phone.name || "").trim().toLowerCase();
    if (!keyId || seen.has(keyId) || seen.has(keyName)) continue;
    seen.add(keyId);
    seen.add(keyName);
    window.MOBILESCOPE_PHONES.push(phone);
  }
})();
