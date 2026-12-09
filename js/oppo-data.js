window.MOBILESCOPE_PHONES = window.MOBILESCOPE_PHONES || [];

(function () {
  const items = [
    { id: "oppo-a7-pro-256gb", name: "Oppo A7 Pro 256GB", brand: "Oppo", priceNum: 159999, priceLabel: "Rs. 159,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "oppo-a7-pro", name: "Oppo A7 Pro", brand: "Oppo", priceNum: 139999, priceLabel: "Rs. 139,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-reno-16f", name: "Oppo Reno 16F", brand: "Oppo", priceNum: 179999, priceLabel: "Rs. 179,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-reno-16", name: "Oppo Reno 16", brand: "Oppo", priceNum: 219999, priceLabel: "Rs. 219,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "oppo-a6c-128gb", name: "Oppo A6c 128GB", brand: "Oppo", priceNum: 55999, priceLabel: "Rs. 55,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "128GB Storage", network: "4G", os: "Android" },
    { id: "oppo-a6c", name: "Oppo A6c", brand: "Oppo", priceNum: 46999, priceLabel: "Rs. 46,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-a6s-pro", name: "Oppo A6s Pro", brand: "Oppo", priceNum: 119999, priceLabel: "Rs. 119,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-a6x-6gb", name: "Oppo A6x 6GB", brand: "Oppo", priceNum: 46999, priceLabel: "Rs. 46,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "6GB RAM", network: "4G", os: "Android" },
    { id: "oppo-a6k-8gb", name: "Oppo A6k 8GB", brand: "Oppo", priceNum: 74999, priceLabel: "Rs. 74,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "8GB RAM", network: "4G", os: "Android" },
    { id: "oppo-a6k-6gb", name: "Oppo A6k 6GB", brand: "Oppo", priceNum: 71999, priceLabel: "Rs. 71,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "6GB RAM", network: "4G", os: "Android" },
    { id: "oppo-a6k", name: "Oppo A6k", brand: "Oppo", priceNum: 59999, priceLabel: "Rs. 59,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-a6s", name: "Oppo A6s", brand: "Oppo", priceNum: 99999, priceLabel: "Rs. 99,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
