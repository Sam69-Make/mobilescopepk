window.MOBILESCOPE_PHONES = window.MOBILESCOPE_PHONES || [];

(function () {
  const items = [
    { id: "infinix-gt-50-pro", name: "Infinix GT 50 Pro", brand: "Infinix", priceNum: 189999, priceLabel: "Rs. 189,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-note-60-pro", name: "Infinix Note 60 Pro", brand: "Infinix", priceNum: 140999, priceLabel: "Rs. 140,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-gt-30-pro", name: "Infinix GT 30 Pro", brand: "Infinix", priceNum: 129999, priceLabel: "Rs. 129,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-note-60", name: "Infinix Note 60", brand: "Infinix", priceNum: 114999, priceLabel: "Rs. 114,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-note-edge", name: "Infinix Note Edge", brand: "Infinix", priceNum: 104999, priceLabel: "Rs. 104,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-hot-70-pro", name: "Infinix Hot 70 Pro", brand: "Infinix", priceNum: 86999, priceLabel: "Rs. 86,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-hot-70", name: "Infinix Hot 70", brand: "Infinix", priceNum: 64999, priceLabel: "Rs. 64,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-hot-60i-8gb", name: "Infinix Hot 60i 8GB", brand: "Infinix", priceNum: 57999, priceLabel: "Rs. 57,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, ramStorage: "8GB RAM", network: "4G", os: "Android" },
    { id: "infinix-smart-20-128gb", name: "Infinix Smart 20 128GB", brand: "Infinix", priceNum: 44999, priceLabel: "Rs. 44,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, ramStorage: "128GB Storage", network: "4G", os: "Android" },
    { id: "infinix-smart-20", name: "Infinix Smart 20", brand: "Infinix", priceNum: 37999, priceLabel: "Rs. 37,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-smart-8-4gb", name: "Infinix Smart 8 4GB", brand: "Infinix", priceNum: 24999, priceLabel: "Rs. 24,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2024", isLatest: false, isComingSoon: false, ramStorage: "4GB RAM", network: "4G", os: "Android" },
    { id: "infinix-smart-10-hd", name: "Infinix Smart 10 HD", brand: "Infinix", priceNum: 23499, priceLabel: "Rs. 23,499", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-hot-60-pro-plus", name: "Infinix Hot 60 Pro Plus", brand: "Infinix", priceNum: 74999, priceLabel: "Rs. 74,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-hot-60-pro", name: "Infinix Hot 60 Pro", brand: "Infinix", priceNum: 77999, priceLabel: "Rs. 77,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-hot-60i", name: "Infinix Hot 60i", brand: "Infinix", priceNum: 58999, priceLabel: "Rs. 58,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-smart-10-plus", name: "Infinix Smart 10 Plus", brand: "Infinix", priceNum: 34999, priceLabel: "Rs. 34,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-smart-10", name: "Infinix Smart 10", brand: "Infinix", priceNum: 33999, priceLabel: "Rs. 33,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-note-50-pro-plus", name: "Infinix Note 50 Pro Plus", brand: "Infinix", priceNum: 119999, priceLabel: "Rs. 119,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-note-50-pro", name: "Infinix Note 50 Pro", brand: "Infinix", priceNum: 89999, priceLabel: "Rs. 89,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-note-50", name: "Infinix Note 50", brand: "Infinix", priceNum: 74999, priceLabel: "Rs. 74,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-zero-40-5g", name: "Infinix Zero 40 5G", brand: "Infinix", priceNum: 89999, priceLabel: "Rs. 89,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "5G", os: "Android" },
    { id: "infinix-smart-9-hd", name: "Infinix Smart 9 HD", brand: "Infinix", priceNum: 22999, priceLabel: "Rs. 22,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-smart-9", name: "Infinix Smart 9", brand: "Infinix", priceNum: 26999, priceLabel: "Rs. 26,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-hot-50-pro-plus", name: "Infinix Hot 50 Pro Plus", brand: "Infinix", priceNum: 58999, priceLabel: "Rs. 58,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-hot-50-pro", name: "Infinix Hot 50 Pro", brand: "Infinix", priceNum: 41999, priceLabel: "Rs. 41,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-hot-50", name: "Infinix Hot 50", brand: "Infinix", priceNum: 39999, priceLabel: "Rs. 39,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-zero-flip", name: "Infinix Zero Flip", brand: "Infinix", priceNum: 234999, priceLabel: "Rs. 234,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "5G", os: "Android" },
    { id: "infinix-hot-50i", name: "Infinix Hot 50i", brand: "Infinix", priceNum: 30999, priceLabel: "Rs. 30,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-zero-40", name: "Infinix Zero 40", brand: "Infinix", priceNum: 62999, priceLabel: "Rs. 62,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-gt-20-pro", name: "Infinix GT 20 Pro", brand: "Infinix", priceNum: 99999, priceLabel: "Rs. 99,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "5G", os: "Android" },
    { id: "infinix-note-40-pro", name: "Infinix Note 40 Pro", brand: "Infinix", priceNum: 74999, priceLabel: "Rs. 74,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2024", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-note-40", name: "Infinix Note 40", brand: "Infinix", priceNum: 57999, priceLabel: "Rs. 57,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2024", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-smart-8-plus", name: "Infinix Smart 8 Plus", brand: "Infinix", priceNum: 26999, priceLabel: "Rs. 26,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2024", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-smart-7-hd", name: "Infinix Smart 7 HD", brand: "Infinix", priceNum: 18999, priceLabel: "Rs. 18,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2024", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-smart-8-pro", name: "Infinix Smart 8 Pro", brand: "Infinix", priceNum: 27999, priceLabel: "Rs. 27,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2024", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "infinix-hot-40i", name: "Infinix Hot 40i", brand: "Infinix", priceNum: 30999, priceLabel: "Rs. 30,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2024", isLatest: false, isComingSoon: false, network: "4G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
