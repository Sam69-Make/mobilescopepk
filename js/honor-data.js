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
    { id: "honor-x6c-256gb", name: "Honor X6C 256GB", brand: "Honor", priceNum: 54999, priceLabel: "Rs. 54,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "256GB Storage", network: "4G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
