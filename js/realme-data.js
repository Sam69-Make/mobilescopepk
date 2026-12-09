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
    { id: "realme-c85", name: "Realme C85", brand: "Realme", priceNum: 64999, priceLabel: "Rs. 64,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "realme-note-60x-128gb", name: "Realme Note 60x 128GB", brand: "Realme", priceNum: 39999, priceLabel: "Rs. 39,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "128GB Storage", network: "4G", os: "Android" },
    { id: "realme-note-60-128gb", name: "Realme Note 60 128GB", brand: "Realme", priceNum: 28999, priceLabel: "Rs. 28,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "128GB Storage", network: "4G", os: "Android" },
    { id: "realme-c85-pro-256gb", name: "Realme C85 Pro 256GB", brand: "Realme", priceNum: 64999, priceLabel: "Rs. 64,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "realme-c85-pro", name: "Realme C85 Pro", brand: "Realme", priceNum: 61999, priceLabel: "Rs. 61,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "realme-15-pro", name: "Realme 15 Pro", brand: "Realme", priceNum: 159999, priceLabel: "Rs. 159,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-15t", name: "Realme 15T", brand: "Realme", priceNum: 89999, priceLabel: "Rs. 89,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-15", name: "Realme 15", brand: "Realme", priceNum: 119999, priceLabel: "Rs. 119,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-note-70", name: "Realme Note 70", brand: "Realme", priceNum: 44999, priceLabel: "Rs. 44,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "realme-note-70-6gb", name: "Realme Note 70 6GB", brand: "Realme", priceNum: 46999, priceLabel: "Rs. 46,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "6GB RAM", network: "4G", os: "Android" },
    { id: "realme-gt-7-dream", name: "Realme GT 7 Dream", brand: "Realme", priceNum: null, priceLabel: "Price TBA", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-gt-7t", name: "Realme GT 7T", brand: "Realme", priceNum: 169999, priceLabel: "Rs. 169,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-gt-7", name: "Realme GT 7", brand: "Realme", priceNum: 199999, priceLabel: "Rs. 199,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-14t", name: "Realme 14T", brand: "Realme", priceNum: 79999, priceLabel: "Rs. 79,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-14", name: "Realme 14", brand: "Realme", priceNum: 99999, priceLabel: "Rs. 99,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-note-60x-4gb", name: "Realme Note 60x 4GB", brand: "Realme", priceNum: 38999, priceLabel: "Rs. 38,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "4GB RAM", network: "4G", os: "Android" },
    { id: "realme-c71-8gb", name: "Realme C71 8GB", brand: "Realme", priceNum: 45000, priceLabel: "Rs. 45,000", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "8GB RAM", network: "4G", os: "Android" },
    { id: "realme-c71", name: "Realme C71", brand: "Realme", priceNum: 49999, priceLabel: "Rs. 49,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "realme-c75x", name: "Realme C75x", brand: "Realme", priceNum: 41999, priceLabel: "Rs. 41,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "realme-c75x-8gb", name: "Realme C75x 8GB", brand: "Realme", priceNum: 54999, priceLabel: "Rs. 54,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "8GB RAM", network: "4G", os: "Android" },
    { id: "realme-note-60x", name: "Realme Note 60x", brand: "Realme", priceNum: 33999, priceLabel: "Rs. 33,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "realme-c75", name: "Realme C75", brand: "Realme", priceNum: 46999, priceLabel: "Rs. 46,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "realme-c75-256gb", name: "Realme C75 256GB", brand: "Realme", priceNum: 51999, priceLabel: "Rs. 51,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "realme-13-plus", name: "Realme 13 Plus", brand: "Realme", priceNum: 89999, priceLabel: "Rs. 89,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "realme-gt-6", name: "Realme GT 6", brand: "Realme", priceNum: 149999, priceLabel: "Rs. 149,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2024", isLatest: false, isComingSoon: false, network: "5G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
