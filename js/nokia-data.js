window.MOBILESCOPE_PHONES = window.MOBILESCOPE_PHONES || [];

(function () {
  const items = [
    { id: "nokia-105-classic", name: "Nokia 105 Classic", brand: "Nokia", type: "Keypad", priceNum: 2999, priceLabel: "Rs. 2,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "Feature OS" },
    { id: "nokia-130-2023", name: "Nokia 130 2023", brand: "Nokia", type: "Keypad", priceNum: 6599, priceLabel: "Rs. 6,599", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-c21", name: "Nokia C21", brand: "Nokia", type: "Touch", priceNum: 15999, priceLabel: "Rs. 15,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "nokia-106-2023", name: "Nokia 106 2023", brand: "Nokia", type: "Keypad", priceNum: 3999, priceLabel: "Rs. 3,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-110-2023", name: "Nokia 110 2023", brand: "Nokia", type: "Keypad", priceNum: 4999, priceLabel: "Rs. 4,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-105-2023", name: "Nokia 105 2023", brand: "Nokia", type: "Keypad", priceNum: 4499, priceLabel: "Rs. 4,499", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-108-2024", name: "Nokia 108 2024", brand: "Nokia", type: "Keypad", priceNum: 4199, priceLabel: "Rs. 4,199", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-125-2024", name: "Nokia 125 2024", brand: "Nokia", type: "Keypad", priceNum: 5199, priceLabel: "Rs. 5,199", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-c31", name: "Nokia C31", brand: "Nokia", type: "Touch", priceNum: 41999, priceLabel: "Rs. 41,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "nokia-5710-xpress-audio", name: "Nokia 5710 Xpress Audio", brand: "Nokia", type: "Keypad", priceNum: 17999, priceLabel: "Rs. 17,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "S30+" },
    { id: "nokia-2660-flip", name: "Nokia 2660 Flip", brand: "Nokia", type: "Keypad", priceNum: 15999, priceLabel: "Rs. 15,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "S30+" },
    { id: "nokia-g21-6gb", name: "Nokia G21 6GB", brand: "Nokia", type: "Touch", priceNum: 32999, priceLabel: "Rs. 32,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "6GB RAM", network: "4G", os: "Android" },
    { id: "nokia-g21", name: "Nokia G21", brand: "Nokia", type: "Touch", priceNum: 29999, priceLabel: "Rs. 29,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "nokia-6310-2021", name: "Nokia 6310 2021", brand: "Nokia", type: "Keypad", priceNum: 11999, priceLabel: "Rs. 11,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-105-4g", name: "Nokia 105 4G", brand: "Nokia", type: "Keypad", priceNum: 4499, priceLabel: "Rs. 4,499", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "S30+" },
    { id: "nokia-110-4g", name: "Nokia 110 4G", brand: "Nokia", type: "Keypad", priceNum: 5449, priceLabel: "Rs. 5,449", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "S30+" },
    { id: "nokia-g20-128gb", name: "Nokia G20 128GB", brand: "Nokia", type: "Touch", priceNum: 28499, priceLabel: "Rs. 28,499", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "128GB Storage", network: "4G", os: "Android" },
    { id: "nokia-g20", name: "Nokia G20", brand: "Nokia", type: "Touch", priceNum: 23500, priceLabel: "Rs. 23,500", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "nokia-c20", name: "Nokia C20", brand: "Nokia", type: "Touch", priceNum: 13500, priceLabel: "Rs. 13,500", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "nokia-x20", name: "Nokia X20", brand: "Nokia", type: "Touch", priceNum: 54999, priceLabel: "Rs. 54,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "nokia-x10", name: "Nokia X10", brand: "Nokia", type: "Touch", priceNum: 49999, priceLabel: "Rs. 49,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "5G", os: "Android" },
    { id: "nokia-g10", name: "Nokia G10", brand: "Nokia", type: "Touch", priceNum: 20999, priceLabel: "Rs. 20,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "nokia-5-4", name: "Nokia 5.4", brand: "Nokia", type: "Touch", priceNum: 31999, priceLabel: "Rs. 31,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "nokia-3-4", name: "Nokia 3.4", brand: "Nokia", type: "Touch", priceNum: 23750, priceLabel: "Rs. 23,750", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "nokia-6300-4g", name: "Nokia 6300 4G", brand: "Nokia", type: "Keypad", priceNum: 9500, priceLabel: "Rs. 9,500", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "KaiOS" },
    { id: "nokia-225-4g", name: "Nokia 225 4G", brand: "Nokia", type: "Keypad", priceNum: 5899, priceLabel: "Rs. 5,899", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "S30+" },
    { id: "nokia-2-4", name: "Nokia 2.4", brand: "Nokia", type: "Touch", priceNum: 18900, priceLabel: "Rs. 18,900", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "nokia-125", name: "Nokia 125", brand: "Nokia", type: "Keypad", priceNum: 5999, priceLabel: "Rs. 5,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-150-2020", name: "Nokia 150 2020", brand: "Nokia", type: "Keypad", priceNum: 5999, priceLabel: "Rs. 5,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-5310-2020", name: "Nokia 5310 2020", brand: "Nokia", type: "Keypad", priceNum: 9999, priceLabel: "Rs. 9,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-5-3", name: "Nokia 5.3", brand: "Nokia", type: "Touch", priceNum: 28999, priceLabel: "Rs. 28,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "nokia-2-3", name: "Nokia 2.3", brand: "Nokia", type: "Touch", priceNum: 14900, priceLabel: "Rs. 14,900", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" },
    { id: "nokia-2720-flip", name: "Nokia 2720 Flip", brand: "Nokia", type: "Keypad", priceNum: 14499, priceLabel: "Rs. 14,499", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "KaiOS" },
    { id: "nokia-110", name: "Nokia 110", brand: "Nokia", type: "Keypad", priceNum: 5999, priceLabel: "Rs. 5,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-105-2019", name: "Nokia 105 2019", brand: "Nokia", type: "Keypad", priceNum: 4999, priceLabel: "Rs. 4,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "2G", os: "S30+" },
    { id: "nokia-6-2", name: "Nokia 6.2", brand: "Nokia", type: "Touch", priceNum: 29999, priceLabel: "Rs. 29,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, network: "4G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
