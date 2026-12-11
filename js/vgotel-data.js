(function () {
  window.MOBILESCOPE_PHONES = Array.isArray(window.MOBILESCOPE_PHONES)
    ? window.MOBILESCOPE_PHONES
    : [];

  const seen = new Set(
    window.MOBILESCOPE_PHONES.map((p) =>
      String(p.id || p.name || "").trim().toLowerCase()
    )
  );

  const vgotelModels = [
    // Batch 1
    {
      id: "vgotel-new-17-64gb-gloomy-night-black",
      name: "Vgotel New 17 64GB Gloomy Night Black",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 27695,
      priceLabel: "Rs. 27,695",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "64GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },
    {
      id: "vgotel-smart-9-pro-64gb-blue",
      name: "VGOTEL Smart 9 Pro 64GB Blue",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 28190,
      priceLabel: "Rs. 28,190",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "64GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },
    {
      id: "vgotel-smart-9-pro-64gb-gold",
      name: "VGOTEL Smart 9 Pro 64GB Gold",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 28190,
      priceLabel: "Rs. 28,190",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "64GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },
    {
      id: "vgotel-flex-3-32gb-steel-blue",
      name: "VGOTEL Flex 3 32GB Steel Blue",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 18995,
      priceLabel: "Rs. 18,995",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "32GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },

    // Batch 2
    {
      id: "vgotel-flex-3-32gb-white",
      name: "VGOTEL Flex 3 32GB White",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 18995,
      priceLabel: "Rs. 18,995",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "32GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },
    {
      id: "vgo-tel-new-16-pro-64gb-glacier-blue",
      name: "VGO Tel New 16 Pro 64GB Glacier Blue",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 27195,
      priceLabel: "Rs. 27,195",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "64GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },
    {
      id: "vgotel-flex-3-32gb-royal-orange",
      name: "VGOTEL Flex 3 32GB Royal Orange",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 18995,
      priceLabel: "Rs. 18,995",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "32GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },
    {
      id: "vgotel-onyx-2-32gb-black",
      name: "Vgotel Onyx 2 32GB Black",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 15079,
      priceLabel: "Rs. 15,079",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "32GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },

    // Batch 3
    {
      id: "vgotel-new-17-64gb-pearl-white",
      name: "Vgotel New 17 64GB Pearl White",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 28190,
      priceLabel: "Rs. 28,190",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "64GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },
    {
      id: "vgotel-onyx-2-32gb-glacier-mint",
      name: "Vgotel Onyx 2 32GB Glacier Mint",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 15000,
      priceLabel: "Rs. 15,000",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "32GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },
    {
      id: "vgotel-flex-3-32gb-black",
      name: "VGOTEL Flex 3 32GB Black",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 19599,
      priceLabel: "Rs. 19,599",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "32GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    },
    {
      id: "vgo-tel-new-16-pro-64gb-sand-gray",
      name: "VGO Tel New 16 Pro 64GB Sand Gray",
      brand: "VGOTEL",
      category: "Mobile Phones",
      deviceType: "Smartphone",
      priceNum: 28250,
      priceLabel: "Rs. 28,250",
      ptaStatus: "PTA Approved",
      isLatest: true,
      isComingSoon: false,
      status: "Latest",
      updated: "Dec 2026",
      ramStorage: "64GB",
      chipsetText: "Chipset TBA",
      camera: "Camera TBA",
      battery: "",
      image: ""
    }
  ];

  for (const phone of vgotelModels) {
    const keyId = String(phone.id || "").trim().toLowerCase();
    const keyName = String(phone.name || "").trim().toLowerCase();
    if (!keyId || seen.has(keyId) || seen.has(keyName)) continue;
    seen.add(keyId);
    seen.add(keyName);
    window.MOBILESCOPE_PHONES.push(phone);
  }
})();
