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
    { id: "infinix-smart-10-hd", name: "Infinix Smart 10 HD", brand: "Infinix", priceNum: 23499, priceLabel: "Rs. 23,499", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: false, isComingSoon: false, network: "4G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
