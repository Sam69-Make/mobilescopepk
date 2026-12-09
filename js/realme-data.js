window.MOBILESCOPE_PHONES = window.MOBILESCOPE_PHONES || [];

(function () {
  const items = [
    { id: "realme-note-80", name: "Realme Note 80", brand: "Realme", priceNum: 42999, priceLabel: "Rs. 42,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "realme-c100x-8gb", name: "Realme C100x 8GB", brand: "Realme", priceNum: 84999, priceLabel: "Rs. 84,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "8GB RAM", network: "4G", os: "Android" },
    { id: "realme-c100x", name: "Realme C100x", brand: "Realme", priceNum: 74999, priceLabel: "Rs. 74,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "realme-c100", name: "Realme C100", brand: "Realme", priceNum: 99999, priceLabel: "Rs. 99,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "realme-c100i-6gb", name: "Realme C100i 6GB", brand: "Realme", priceNum: 69999, priceLabel: "Rs. 69,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "6GB RAM", network: "4G", os: "Android" },
    { id: "realme-c100i-128gb", name: "Realme C100i 128GB", brand: "Realme", priceNum: 55999, priceLabel: "Rs. 55,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "128GB Storage", network: "4G", os: "Android" },
    { id: "realme-c100i", name: "Realme C100i", brand: "Realme", priceNum: 44999, priceLabel: "Rs. 44,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "realme-16-pro-plus", name: "Realme 16 Pro Plus", brand: "Realme", priceNum: 199999, priceLabel: "Rs. 199,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-16", name: "Realme 16", brand: "Realme", priceNum: 129999, priceLabel: "Rs. 129,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-16-pro", name: "Realme 16 Pro", brand: "Realme", priceNum: 169999, priceLabel: "Rs. 169,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-c85-256gb", name: "Realme C85 256GB", brand: "Realme", priceNum: 64999, priceLabel: "Rs. 64,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "realme-c85", name: "Realme C85", brand: "Realme", priceNum: 64999, priceLabel: "Rs. 64,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
