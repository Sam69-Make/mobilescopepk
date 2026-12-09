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
    { id: "oppo-a6s", name: "Oppo A6s", brand: "Oppo", priceNum: 99999, priceLabel: "Rs. 99,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-reno-15-512gb", name: "Oppo Reno 15 512GB", brand: "Oppo", priceNum: 189999, priceLabel: "Rs. 189,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "512GB Storage", network: "5G", os: "Android" },
    { id: "oppo-reno-15f", name: "Oppo Reno 15F", brand: "Oppo", priceNum: 134999, priceLabel: "Rs. 134,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-reno-15-pro", name: "Oppo Reno 15 Pro", brand: "Oppo", priceNum: 249999, priceLabel: "Rs. 249,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "oppo-reno-15", name: "Oppo Reno 15", brand: "Oppo", priceNum: 179999, priceLabel: "Rs. 179,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "oppo-a6x-8gb", name: "Oppo A6x 8GB", brand: "Oppo", priceNum: 51999, priceLabel: "Rs. 51,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "8GB RAM", network: "4G", os: "Android" },
    { id: "oppo-a6x", name: "Oppo A6x", brand: "Oppo", priceNum: 33999, priceLabel: "Rs. 33,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-a6-256gb", name: "Oppo A6 256GB", brand: "Oppo", priceNum: 89999, priceLabel: "Rs. 89,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "oppo-a6", name: "Oppo A6", brand: "Oppo", priceNum: 74999, priceLabel: "Rs. 74,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-a6-pro-256gb", name: "Oppo A6 Pro 256GB", brand: "Oppo", priceNum: 89999, priceLabel: "Rs. 89,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "oppo-a6-pro", name: "Oppo A6 Pro", brand: "Oppo", priceNum: 74999, priceLabel: "Rs. 74,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-a5i-128gb", name: "Oppo A5i 128GB", brand: "Oppo", priceNum: 35999, priceLabel: "Rs. 35,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, ramStorage: "128GB Storage", network: "4G", os: "Android" },
    { id: "oppo-a5-256gb", name: "Oppo A5 256GB", brand: "Oppo", priceNum: 54999, priceLabel: "Rs. 54,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "oppo-a5-8gb", name: "Oppo A5 8GB", brand: "Oppo", priceNum: 49999, priceLabel: "Rs. 49,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "8GB RAM", network: "4G", os: "Android" },
    { id: "oppo-a5", name: "Oppo A5", brand: "Oppo", priceNum: 42999, priceLabel: "Rs. 42,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-reno-14-512gb", name: "Oppo Reno 14 512GB", brand: "Oppo", priceNum: 159999, priceLabel: "Rs. 159,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, ramStorage: "512GB Storage", network: "5G", os: "Android" },
    { id: "oppo-reno-14f", name: "Oppo Reno 14F", brand: "Oppo", priceNum: 99999, priceLabel: "Rs. 99,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-reno-14-pro", name: "Oppo Reno 14 Pro", brand: "Oppo", priceNum: 219999, priceLabel: "Rs. 219,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "oppo-reno-14", name: "Oppo Reno 14", brand: "Oppo", priceNum: 149999, priceLabel: "Rs. 149,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "oppo-a5x", name: "Oppo A5x", brand: "Oppo", priceNum: 31999, priceLabel: "Rs. 31,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-a5i", name: "Oppo A5i", brand: "Oppo", priceNum: 30999, priceLabel: "Rs. 30,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-a5-pro", name: "Oppo A5 Pro", brand: "Oppo", priceNum: 54999, priceLabel: "Rs. 54,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "oppo-a5-pro-256gb", name: "Oppo A5 Pro 256GB", brand: "Oppo", priceNum: 59999, priceLabel: "Rs. 59,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "oppo-reno-13-pro", name: "Oppo Reno 13 Pro", brand: "Oppo", priceNum: 219999, priceLabel: "Rs. 219,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "5G", os: "Android" },
    { id: "oppo-reno-13f", name: "Oppo Reno 13F", brand: "Oppo", priceNum: 79999, priceLabel: "Rs. 79,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "4G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
