window.MOBILESCOPE_PHONES = window.MOBILESCOPE_PHONES || [];

(function () {
  const items = [
    { id: "honor-x9d", name: "Honor X9d", brand: "Honor", priceNum: 154999, priceLabel: "Rs. 154,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x9e-s", name: "Honor X9e s", brand: "Honor", priceNum: 134999, priceLabel: "Rs. 134,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x9e-pro", name: "Honor X9e Pro", brand: "Honor", priceNum: 154999, priceLabel: "Rs. 154,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-play-20c", name: "Honor Play 20C", brand: "Honor", priceNum: 36999, priceLabel: "Rs. 36,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-play-10", name: "Honor Play 10", brand: "Honor", priceNum: 20999, priceLabel: "Rs. 20,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-t10", name: "Honor T10", brand: "Honor", priceNum: 32999, priceLabel: "Rs. 32,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x9c", name: "Honor X9c", brand: "Honor", priceNum: 99999, priceLabel: "Rs. 99,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x8d", name: "Honor X8d", brand: "Honor", priceNum: 84999, priceLabel: "Rs. 84,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x5b-plus", name: "Honor X5b Plus", brand: "Honor", priceNum: 26999, priceLabel: "Rs. 26,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x5c-plus", name: "Honor X5c Plus", brand: "Honor", priceNum: 39999, priceLabel: "Rs. 39,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x5c", name: "Honor X5c", brand: "Honor", priceNum: 36999, priceLabel: "Rs. 36,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x6c-256gb", name: "Honor X6C 256GB", brand: "Honor", priceNum: 54999, priceLabel: "Rs. 54,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" },
    { id: "honor-x6c", name: "Honor X6C", brand: "Honor", priceNum: 49999, priceLabel: "Rs. 49,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x7c", name: "Honor X7C", brand: "Honor", priceNum: 47999, priceLabel: "Rs. 47,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2025", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x7b", name: "Honor X7b", brand: "Honor", priceNum: 59999, priceLabel: "Rs. 59,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2024", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x9b", name: "Honor X9b", brand: "Honor", priceNum: 129999, priceLabel: "Rs. 129,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2024", isLatest: false, isComingSoon: false, network: "5G", os: "Android" },
    { id: "honor-x8b", name: "Honor X8b", brand: "Honor", priceNum: 79999, priceLabel: "Rs. 79,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2024", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x9a", name: "Honor X9a", brand: "Honor", priceNum: 129999, priceLabel: "Rs. 129,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2023", isLatest: false, isComingSoon: false, network: "5G", os: "Android" },
    { id: "honor-x6a", name: "Honor X6a", brand: "Honor", priceNum: 28499, priceLabel: "Rs. 28,499 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2023", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-90", name: "Honor 90", brand: "Honor", priceNum: 159999, priceLabel: "Rs. 159,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2023", isLatest: false, isComingSoon: false, network: "5G", os: "Android" },
    { id: "honor-x5-plus", name: "Honor X5 Plus", brand: "Honor", priceNum: 25999, priceLabel: "Rs. 25,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2023", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-90-lite", name: "Honor 90 Lite", brand: "Honor", priceNum: 89999, priceLabel: "Rs. 89,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2023", isLatest: false, isComingSoon: false, network: "5G", os: "Android" },
    { id: "honor-x6-128gb", name: "Honor X6 128GB", brand: "Honor", priceNum: 46999, priceLabel: "Rs. 46,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2022", isLatest: false, isComingSoon: false, ramStorage: "128GB Storage", network: "4G", os: "Android" },
    { id: "honor-x6", name: "Honor X6", brand: "Honor", priceNum: 40999, priceLabel: "Rs. 40,999 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2022", isLatest: false, isComingSoon: false, network: "4G", os: "Android" },
    { id: "honor-x5", name: "Honor X5", brand: "Honor", priceNum: 16499, priceLabel: "Rs. 16,499 (Discontinued)", ptaStatus: "PTA Approved", status: "Old", updated: "2023", isLatest: false, isComingSoon: false, network: "4G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
