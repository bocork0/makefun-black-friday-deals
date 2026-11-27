// Filtering and sorting for the deal list. Pure functions over the deals
// in data.js: search text, category, store, minimum discount, and sort order.

export function discountPercent(deal) {
  return Math.round(((deal.was - deal.sale) / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return Math.round((deal.was - deal.sale) * 100) / 100;
}

// Verdict strength, strongest first, for the default sort.
const VERDICT_RANK = { low: 0, strong: 1, good: 2, routine: 3 };

export function sortDeals(deals, sort) {
  const list = [...deals];
  switch (sort) {
    case "discount":
      return list.sort(
        (a, b) =>
          discountPercent(b) - discountPercent(a) ||
          dollarsSaved(b) - dollarsSaved(a),
      );
    case "saved":
      return list.sort(
        (a, b) =>
          dollarsSaved(b) - dollarsSaved(a) ||
          discountPercent(b) - discountPercent(a),
      );
    case "price-low":
      return list.sort((a, b) => a.sale - b.sale);
    case "price-high":
      return list.sort((a, b) => b.sale - a.sale);
    case "verdict":
    default:
      return list.sort(
        (a, b) =>
          VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] ||
          discountPercent(b) - discountPercent(a),
      );
  }
}

export function filterDeals(deals, { query, category, store, minDiscount }) {
  const q = (query || "").trim().toLowerCase();
  return deals.filter((deal) => {
    if (category && category !== "All" && deal.category !== category) return false;
    if (store && store !== "All" && deal.store !== store) return false;
    if (minDiscount && discountPercent(deal) < Number(minDiscount)) return false;
    if (q) {
      const hay = `${deal.name} ${deal.category} ${deal.store} ${deal.evidence}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function dealStats(deals) {
  if (deals.length === 0) {
    return { count: 0, avgDiscount: 0, totalSaved: 0, lowCount: 0, best: null };
  }
  const totalDiscount = deals.reduce((sum, d) => sum + discountPercent(d), 0);
  const totalSaved = deals.reduce((sum, d) => sum + dollarsSaved(d), 0);
  const best = deals.reduce((top, d) =>
    dollarsSaved(d) > dollarsSaved(top) ? d : top,
  );
  return {
    count: deals.length,
    avgDiscount: Math.round(totalDiscount / deals.length),
    totalSaved: Math.round(totalSaved),
    lowCount: deals.filter((d) => d.verdict === "low").length,
    best,
  };
}
