(function () {
  window.MOBILESCOPE_PHONES = Array.isArray(window.MOBILESCOPE_PHONES)
    ? window.MOBILESCOPE_PHONES
    : [];

  const seen = new Set(
    window.MOBILESCOPE_PHONES.map((p) =>
      String(p.id || p.name || "").trim().toLowerCase()
    )
  );

  const telenorModels = [
    // Batch 1 (Latest)
    {
      id: "telenor-infinity-i5",
      name: "Telenor Infinity i5",
      brand: "Telenor",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 9000,
      priceLabel: "Rs. 9,000",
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
      id: "telenor-infinity-e3",
      name: "Telenor Infinity E3",
      brand: "Telenor",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 9900,
      priceLabel: "Rs. 9,900",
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
      id: "telenor-infinity-e2",
      name: "Telenor Infinity E2",
      brand: "Telenor",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 10900,
      priceLabel: "Rs. 10,900",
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
      id: "telenor-infinity-a2",
      name: "Telenor Infinity A2",
      brand: "Telenor",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 9499,
      priceLabel: "Rs. 9,499",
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
      id: "telenor-infinity-e",
      name: "Telenor Infinity E",
      brand: "Telenor",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 9500,
      priceLabel: "Rs. 9,500",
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
      id: "telenor-infinity-i",
      name: "Telenor Infinity I",
      brand: "Telenor",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 7500,
      priceLabel: "Rs. 7,500",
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

    // Batch 2
    {
      id: "telenor-infinity-a",
      name: "Telenor Infinity A",
      brand: "Telenor",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 13000,
      priceLabel: "Rs. 13,000",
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

  for (const phone of telenorModels) {
    const keyId = String(phone.id || "").trim().toLowerCase();
    const keyName = String(phone.name || "").trim().toLowerCase();
    if (!keyId || seen.has(keyId) || seen.has(keyName)) continue;
    seen.add(keyId);
    seen.add(keyName);
    window.MOBILESCOPE_PHONES.push(phone);
  }
})();
