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
    { id: "xiaomi-redmi-note-15-256gb", name: "Xiaomi Redmi Note 15 256GB", brand: "Xiaomi", priceNum: 80999, priceLabel: "Rs. 80,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "xiaomi-redmi-note-15", name: "Xiaomi Redmi Note 15", brand: "Xiaomi", priceNum: 75999, priceLabel: "Rs. 75,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "xiaomi-redmi-note-15-pro", name: "Xiaomi Redmi Note 15 Pro", brand: "Xiaomi", priceNum: 100999, priceLabel: "Rs. 100,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-redmi-note-15-pro-plus", name: "Xiaomi Redmi Note 15 Pro Plus", brand: "Xiaomi", priceNum: 184999, priceLabel: "Rs. 184,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-poco-c85", name: "Xiaomi Poco C85", brand: "Xiaomi", priceNum: 47999, priceLabel: "Rs. 47,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "xiaomi-redmi-15", name: "Xiaomi Redmi 15", brand: "Xiaomi", priceNum: 58999, priceLabel: "Rs. 58,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "xiaomi-15t-pro", name: "Xiaomi 15T Pro", brand: "Xiaomi", priceNum: 233999, priceLabel: "Rs. 233,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-15t", name: "Xiaomi 15T", brand: "Xiaomi", priceNum: 169999, priceLabel: "Rs. 169,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-redmi-15c-6gb", name: "Xiaomi Redmi 15C 6GB", brand: "Xiaomi", priceNum: 49999, priceLabel: "Rs. 49,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "6GB RAM", network: "4G", os: "Android" },
    { id: "xiaomi-redmi-15c", name: "Xiaomi Redmi 15C", brand: "Xiaomi", priceNum: 46999, priceLabel: "Rs. 46,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "xiaomi-poco-f7-ultra", name: "Xiaomi Poco F7 Ultra", brand: "Xiaomi", priceNum: 259999, priceLabel: "Rs. 259,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-poco-f7-pro", name: "Xiaomi Poco F7 Pro", brand: "Xiaomi", priceNum: 185999, priceLabel: "Rs. 185,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-redmi-a5-128gb", name: "Xiaomi Redmi A5 128GB", brand: "Xiaomi", priceNum: 33999, priceLabel: "Rs. 33,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "128GB Storage", network: "4G", os: "Android" },
    { id: "xiaomi-redmi-a5", name: "Xiaomi Redmi A5", brand: "Xiaomi", priceNum: 30999, priceLabel: "Rs. 30,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "xiaomi-15-ultra", name: "Xiaomi 15 Ultra", brand: "Xiaomi", priceNum: 399999, priceLabel: "Rs. 399,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-15", name: "Xiaomi 15", brand: "Xiaomi", priceNum: 269999, priceLabel: "Rs. 269,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-redmi-note-14-pro-plus", name: "Xiaomi Redmi Note 14 Pro Plus", brand: "Xiaomi", priceNum: 144999, priceLabel: "Rs. 144,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-redmi-note-14-pro-12gb", name: "Xiaomi Redmi Note 14 Pro 12GB", brand: "Xiaomi", priceNum: 100999, priceLabel: "Rs. 100,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "12GB RAM", network: "4G", os: "Android" },
    { id: "xiaomi-redmi-note-14-pro", name: "Xiaomi Redmi Note 14 Pro", brand: "Xiaomi", priceNum: 85999, priceLabel: "Rs. 85,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "xiaomi-redmi-note-14-256gb", name: "Xiaomi Redmi Note 14 256GB", brand: "Xiaomi", priceNum: 61999, priceLabel: "Rs. 61,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "xiaomi-redmi-note-14", name: "Xiaomi Redmi Note 14", brand: "Xiaomi", priceNum: 57999, priceLabel: "Rs. 57,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "xiaomi-poco-x7-pro", name: "Xiaomi Poco X7 Pro", brand: "Xiaomi", priceNum: 139999, priceLabel: "Rs. 139,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "xiaomi-poco-c75", name: "Xiaomi Poco C75", brand: "Xiaomi", priceNum: 31999, priceLabel: "Rs. 31,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "xiaomi-redmi-14c-6gb", name: "Xiaomi Redmi 14C 6GB", brand: "Xiaomi", priceNum: 29999, priceLabel: "Rs. 29,999", ptaStatus: "PTA Approved", status: "Discontinued", updated: "Dec 2026", isLatest: false, isComingSoon: false, ramStorage: "6GB RAM", network: "4G", os: "Android" },
    { id: "xiaomi-redmi-14c", name: "Xiaomi Redmi 14C", brand: "Xiaomi", priceNum: 26999, priceLabel: "Rs. 26,999", ptaStatus: "PTA Approved", status: "Discontinued", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
