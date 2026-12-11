(function () {
  window.MOBILESCOPE_PHONES = Array.isArray(window.MOBILESCOPE_PHONES)
    ? window.MOBILESCOPE_PHONES
    : [];

  const seen = new Set(
    window.MOBILESCOPE_PHONES.map((p) =>
      String(p.id || p.name || "").trim().toLowerCase()
    )
  );

  const googlePixelModels = [
    // Batch 1
    {
      id: "google-pixel-9a",
      name: "Google Pixel 9a",
      brand: "Google Pixel",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 105999,
      priceLabel: "Rs. 105,999",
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
      id: "google-pixel-4-xl",
      name: "Google Pixel 4 XL",
      brand: "Google Pixel",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 30999,
      priceLabel: "Rs. 30,999",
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
      id: "google-pixel-8a",
      name: "Google Pixel 8a",
      brand: "Google Pixel",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 64999,
      priceLabel: "Rs. 64,999",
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
      id: "google-pixel-4a",
      name: "Google Pixel 4a",
      brand: "Google Pixel",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 23999,
      priceLabel: "Rs. 23,999",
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
      id: "google-pixel-6",
      name: "Google Pixel 6",
      brand: "Google Pixel",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 46999,
      priceLabel: "Rs. 46,999",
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
      id: "google-pixel-4",
      name: "Google Pixel 4",
      brand: "Google Pixel",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 26999,
      priceLabel: "Rs. 26,999",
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
      id: "google-pixel-5",
      name: "Google Pixel 5",
      brand: "Google Pixel",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 45999,
      priceLabel: "Rs. 45,999",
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
      id: "google-pixel-3-xl",
      name: "Google Pixel 3 XL",
      brand: "Google Pixel",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 20999,
      priceLabel: "Rs. 20,999",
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

  for (const phone of googlePixelModels) {
    const keyId = String(phone.id || "").trim().toLowerCase();
    const keyName = String(phone.name || "").trim().toLowerCase();
    if (!keyId || seen.has(keyId) || seen.has(keyName)) continue;
    seen.add(keyId);
    seen.add(keyName);
    window.MOBILESCOPE_PHONES.push(phone);
  }
})();
