window.MOBILESCOPE_PHONES = window.MOBILESCOPE_PHONES || [];

(function () {
  const items = [
    { id: "xiaomi-redmi-a7", name: "Xiaomi Redmi A7", brand: "Xiaomi", priceNum: 36999, priceLabel: "Rs. 36,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "xiaomi-redmi-17-5g", name: "Xiaomi Redmi 17 5G", brand: "Xiaomi", priceNum: 72999, priceLabel: "Rs. 72,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-redmi-17-256gb", name: "Xiaomi Redmi 17 256GB", brand: "Xiaomi", priceNum: 82999, priceLabel: "Rs. 82,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "xiaomi-redmi-17", name: "Xiaomi Redmi 17", brand: "Xiaomi", priceNum: 62999, priceLabel: "Rs. 62,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "xiaomi-redmi-a7-pro-128gb", name: "Xiaomi Redmi A7 Pro 128GB", brand: "Xiaomi", priceNum: 48999, priceLabel: "Rs. 48,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "128GB Storage", network: "4G", os: "Android" },
    { id: "xiaomi-redmi-a7-pro", name: "Xiaomi Redmi A7 Pro", brand: "Xiaomi", priceNum: 39999, priceLabel: "Rs. 39,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "xiaomi-17t-pro", name: "Xiaomi 17T Pro", brand: "Xiaomi", priceNum: 289999, priceLabel: "Rs. 289,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-17t", name: "Xiaomi 17T", brand: "Xiaomi", priceNum: 239999, priceLabel: "Rs. 239,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-17-ultra", name: "Xiaomi 17 Ultra", brand: "Xiaomi", priceNum: 479999, priceLabel: "Rs. 479,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-17", name: "Xiaomi 17", brand: "Xiaomi", priceNum: 329999, priceLabel: "Rs. 329,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-redmi-note-15-pro-512gb", name: "Xiaomi Redmi Note 15 Pro 512GB", brand: "Xiaomi", priceNum: 114999, priceLabel: "Rs. 114,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "512GB Storage", network: "5G", os: "Android" },
    { id: "xiaomi-redmi-note-15-256gb", name: "Xiaomi Redmi Note 15 256GB", brand: "Xiaomi", priceNum: 80999, priceLabel: "Rs. 80,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
