(function () {
  window.MOBILESCOPE_PHONES = Array.isArray(window.MOBILESCOPE_PHONES)
    ? window.MOBILESCOPE_PHONES
    : [];

  const seen = new Set(
    window.MOBILESCOPE_PHONES.map((p) =>
      String(p.id || p.name || "").trim().toLowerCase()
    )
  );

  const grightModels = [
    // Batch 1 (Latest)
    {
      id: "gright-g555",
      name: "GRight G555",
      brand: "GRight",
      category: "Mobile Phones",
      deviceType: "Feature Phone",
      priceNum: 1744,
      priceLabel: "Rs. 1,744",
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
      id: "gright-inspire-a380",
      name: "GRight Inspire A380",
      brand: "GRight",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 14500,
      priceLabel: "Rs. 14,500",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "1GB, 4GB",
      chipsetText: "ARMv7",
      camera: "8MP",
      battery: "2200mAh",
      image: ""
    },
    {
      id: "gright-v666",
      name: "GRight V666",
      brand: "GRight",
      category: "Mobile Phones",
      deviceType: "Feature Phone",
      priceNum: 2050,
      priceLabel: "Rs. 2,050",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "Variant TBA",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "1600mAh",
      image: ""
    },
    {
      id: "gright-v888",
      name: "GRight V888",
      brand: "GRight",
      category: "Mobile Phones",
      deviceType: "Feature Phone",
      priceNum: 2200,
      priceLabel: "Rs. 2,200",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "Variant TBA",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "1500mAh",
      image: ""
    },
    {
      id: "gright-inspire-a380-mini",
      name: "GRight Inspire A380 Mini",
      brand: "GRight",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 12500,
      priceLabel: "Rs. 12,500",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "1GB, 4GB",
      chipsetText: "Quad-core 1.3 GHz",
      camera: "8MP",
      battery: "1950mAh",
      image: ""
    },
    {
      id: "gright-s20",
      name: "GRight S20",
      brand: "GRight",
      category: "Mobile Phones",
      deviceType: "Feature Phone",
      priceNum: 2100,
      priceLabel: "Rs. 2,100",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "Variant TBA",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "1400mAh",
      image: ""
    },

    // Batch 2 (Coming Soon)
    {
      id: "gright-view-x1",
      name: "GRight VIEW X1",
      brand: "GRight",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 20500,
      priceLabel: "Rs. 20,500",
      ptaStatus: "PTA Approved",
      isLatest: false,
      isComingSoon: true,
      status: "Coming Soon",
      updated: "Dec 2026",
      ramStorage: "1GB, 32GB",
      chipsetText: "Quad-core 1.3 GHz",
      camera: "13MP",
      battery: "2200mAh",
      image: ""
    },
    {
      id: "gright-inspire-a480",
      name: "GRight Inspire A480",
      brand: "GRight",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 14800,
      priceLabel: "Rs. 14,800",
      ptaStatus: "PTA Approved",
      isLatest: false,
      isComingSoon: true,
      status: "Coming Soon",
      updated: "Dec 2026",
      ramStorage: "1GB, 4GB",
      chipsetText: "Quad-core 1.3 GHz",
      camera: "13MP",
      battery: "2200mAh",
      image: ""
    }
  ];

  for (const phone of grightModels) {
    const keyId = String(phone.id || "").trim().toLowerCase();
    const keyName = String(phone.name || "").trim().toLowerCase();
    if (!keyId || seen.has(keyId) || seen.has(keyName)) continue;
    seen.add(keyId);
    seen.add(keyName);
    window.MOBILESCOPE_PHONES.push(phone);
  }
})();
