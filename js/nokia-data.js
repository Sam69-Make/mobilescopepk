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
    { id: "nokia-g21-6gb", name: "Nokia G21 6GB", brand: "Nokia", type: "Touch", priceNum: 32999, priceLabel: "Rs. 32,999", ptaStatus: "PTA Approved", status: "New", updated: "Dec 2026", isLatest: true, isComingSoon: false, ramStorage: "6GB RAM", network: "4G", os: "Android" }
  ];

  const seen = new Set(window.MOBILESCOPE_PHONES.map((p) => p && p.id).filter(Boolean));
  for (const p of items) {
    if (!seen.has(p.id)) {
      window.MOBILESCOPE_PHONES.push(p);
      seen.add(p.id);
    }
  }
})();
