(function () {
  window.MOBILESCOPE_PHONES = Array.isArray(window.MOBILESCOPE_PHONES)
    ? window.MOBILESCOPE_PHONES
    : [];

  const seen = new Set(
    window.MOBILESCOPE_PHONES.map((p) =>
      String(p.id || p.name || "").trim().toLowerCase()
    )
  );

  const nothingModels = [
    // Batch 1 (Latest)
    {
      id: "nothing-phone-4a-pro",
      name: "Nothing Phone 4a Pro",
      brand: "Nothing",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 244999,
      priceLabel: "Rs. 244,999",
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
      id: "nothing-phone-4a",
      name: "Nothing Phone 4a",
      brand: "Nothing",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 214999,
      priceLabel: "Rs. 214,999",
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
      id: "nothing-phone-3",
      name: "Nothing Phone 3",
      brand: "Nothing",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 329999,
      priceLabel: "Rs. 329,999",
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
      id: "nothing-phone-3a-pro",
      name: "Nothing Phone 3a Pro",
      brand: "Nothing",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 183499,
      priceLabel: "Rs. 183,499",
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
      id: "nothing-phone-3a-lite",
      name: "Nothing Phone 3a Lite",
      brand: "Nothing",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 112749,
      priceLabel: "Rs. 112,749",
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
      id: "nothing-phone-3a",
      name: "Nothing Phone 3a",
      brand: "Nothing",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 153499,
      priceLabel: "Rs. 153,499",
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
      id: "nothing-cmf-phone-2-pro",
      name: "Nothing CMF Phone 2 Pro",
      brand: "Nothing",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 102249,
      priceLabel: "Rs. 102,249",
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
      id: "nothing-cmf-phone-1",
      name: "Nothing CMF Phone 1",
      brand: "Nothing",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 84899,
      priceLabel: "Rs. 84,899",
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
      id: "nothing-phone-2a",
      name: "Nothing Phone 2a",
      brand: "Nothing",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 116749,
      priceLabel: "Rs. 116,749",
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
      id: "nothing-phone-2",
      name: "Nothing Phone 2",
      brand: "Nothing",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 239899,
      priceLabel: "Rs. 239,899",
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

    // Batch 3 (Coming Soon)
    {
      id: "nothing-phone-4b",
      name: "Nothing Phone 4b",
      brand: "Nothing",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 78999,
      priceLabel: "Rs. 78,999",
      ptaStatus: "PTA Approved",
      isLatest: false,
      isComingSoon: true,
      status: "Coming Soon",
      updated: "Dec 2026",
      ramStorage: "Variant TBA",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    }
  ];

  for (const phone of nothingModels) {
    const keyId = String(phone.id || "").trim().toLowerCase();
    const keyName = String(phone.name || "").trim().toLowerCase();
    if (!keyId || seen.has(keyId) || seen.has(keyName)) continue;
    seen.add(keyId);
    seen.add(keyName);
    window.MOBILESCOPE_PHONES.push(phone);
  }
})();
